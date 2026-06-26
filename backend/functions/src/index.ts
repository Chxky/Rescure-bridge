import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

admin.initializeApp();
const db = admin.firestore();

// 1. registerCitizen
export const registerCitizen = functions.https.onCall(async (data, context) => {
  const { phoneNumber, fullName, village, ward, district, gpsLocation, preferredLanguage, vulnerabilityStatus } = data;
  try {
    const docRef = await db.collection("citizens").add({
      phoneNumber,
      fullName,
      village,
      ward,
      district,
      gpsLocation: new admin.firestore.GeoPoint(gpsLocation.lat, gpsLocation.lng),
      preferredLanguage,
      registeredLocations: [],
      vulnerabilityStatus,
      fcmToken: data.fcmToken || null,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    return { success: true, citizenId: docRef.id };
  } catch (error: any) {
    throw new functions.https.HttpsError("internal", error.message);
  }
});

// 2. issueWarning
export const issueWarning = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError("unauthenticated", "Auth required.");
  const { type, severity, title, description, affectedDistricts, affectedWards } = data;
  try {
    const warningRef = await db.collection("warnings").add({
      type,
      severity,
      title,
      description,
      affectedDistricts,
      affectedWards,
      issuedBy: context.auth.uid,
      issuedAt: admin.firestore.FieldValue.serverTimestamp(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours default
      source: "RescueBridge Admin",
    });
    // Triggers could send FCM/SMS from here, handled in sendWarningBroadcast
    return { success: true, warningId: warningRef.id };
  } catch (error: any) {
    throw new functions.https.HttpsError("internal", error.message);
  }
});

// 3. getActiveWarnings
export const getActiveWarnings = functions.https.onCall(async (data, context) => {
  const { district } = data;
  try {
    const warningsSnapshot = await db.collection("warnings")
      .where("affectedDistricts", "array-contains", district)
      .where("expiresAt", ">", admin.firestore.Timestamp.now())
      .get();
    
    return warningsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error: any) {
    throw new functions.https.HttpsError("internal", error.message);
  }
});

// 4. triggerEvacuation
export const triggerEvacuation = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError("unauthenticated", "Auth required.");
  const { village, ward, district, safeZones } = data;
  try {
    const evacRef = await db.collection("evacuations").add({
      triggeredBy: context.auth.uid,
      village,
      ward,
      district,
      safeZones, // array of { name, lat, lng }
      totalEvacuated: 0,
      vulnerableEvacuated: 0,
      status: "active",
      triggeredAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    return { success: true, evacuationId: evacRef.id };
  } catch (error: any) {
    throw new functions.https.HttpsError("internal", error.message);
  }
});

// 5. checkinSafeZone
export const checkinSafeZone = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError("unauthenticated", "Auth required.");
  const { evacuationId, citizenId, householdCount, vulnerableCount, lat, lng } = data;
  try {
    await db.collection("safeZoneCheckins").add({
      evacuationId,
      citizenId: citizenId || null,
      householdCount,
      vulnerableCount,
      safeZoneLocation: new admin.firestore.GeoPoint(lat, lng),
      checkedInBy: context.auth.uid,
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
    });
    
    // Update evacuation totals
    await db.collection("evacuations").doc(evacuationId).update({
      totalEvacuated: admin.firestore.FieldValue.increment(householdCount),
      vulnerableEvacuated: admin.firestore.FieldValue.increment(vulnerableCount)
    });
    
    return { success: true };
  } catch (error: any) {
    throw new functions.https.HttpsError("internal", error.message);
  }
});

// 6. submitDamageReport
export const submitDamageReport = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError("unauthenticated", "Auth required.");
  const { type, severity, lat, lng, photoURLs, description } = data;
  try {
    const docRef = await db.collection("damageReports").add({
      reportedBy: context.auth.uid,
      type,
      severity,
      gpsLocation: new admin.firestore.GeoPoint(lat, lng),
      photoURLs: photoURLs || [],
      description,
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
      status: "pending",
    });
    return { success: true, reportId: docRef.id };
  } catch (error: any) {
    throw new functions.https.HttpsError("internal", error.message);
  }
});

// 7. getDamageMap
export const getDamageMap = functions.https.onCall(async (data, context) => {
  try {
    const snapshot = await db.collection("damageReports").get();
    const reports = snapshot.docs.map(doc => {
      const d = doc.data();
      return {
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [d.gpsLocation.longitude, d.gpsLocation.latitude]
        },
        properties: { id: doc.id, severity: d.severity, type: d.type }
      };
    });
    return { type: "FeatureCollection", features: reports };
  } catch (error: any) {
    throw new functions.https.HttpsError("internal", error.message);
  }
});

// 8. generateAidQR
export const generateAidQR = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError("unauthenticated", "Auth required.");
  const { contents, quantity, sourceWarehouse, destinationDistributionPoint } = data;
  try {
    const packageRef = await db.collection("aidPackages").add({
      qrCodeData: `RB-AID-${Date.now()}-${Math.floor(Math.random()*1000)}`,
      contents,
      quantity,
      sourceWarehouse,
      destinationDistributionPoint,
      donorId: context.auth.uid,
      status: "in_warehouse",
      dispatchedAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    return { success: true, packageId: packageRef.id, qrCodeData: (await packageRef.get()).data()?.qrCodeData };
  } catch (error: any) {
    throw new functions.https.HttpsError("internal", error.message);
  }
});

// 9. distributeAid
export const distributeAid = functions.https.onCall(async (data, context) => {
  if (!context.auth) throw new functions.https.HttpsError("unauthenticated", "Auth required.");
  const { packageId, recipientCitizenId, lat, lng, verificationMethod, previousHash } = data;
  try {
    // Generate simple hash-chain for MVP
    const crypto = require("crypto");
    const currentHash = crypto.createHash('sha256').update(`${previousHash}${packageId}${recipientCitizenId}${Date.now()}`).digest('hex');
    
    await db.collection("aidDistributions").add({
      packageId,
      recipientCitizenId,
      distributedBy: context.auth.uid,
      distributionPoint: new admin.firestore.GeoPoint(lat, lng),
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
      verificationMethod,
      hashChainPrevious: previousHash,
      hashChainCurrent: currentHash
    });
    
    await db.collection("aidPackages").doc(packageId).update({
      status: "delivered",
      deliveredAt: admin.firestore.FieldValue.serverTimestamp()
    });
    
    return { success: true, newHash: currentHash };
  } catch (error: any) {
    throw new functions.https.HttpsError("internal", error.message);
  }
});

// 10. getAidDistributionStatus
export const getAidDistributionStatus = functions.https.onCall(async (data, context) => {
  try {
    const packagesSnapshot = await db.collection("aidPackages").get();
    let total = 0, delivered = 0;
    packagesSnapshot.forEach(doc => {
      total++;
      if (doc.data().status === "delivered") delivered++;
    });
    return { total, delivered, pending: total - delivered };
  } catch (error: any) {
    throw new functions.https.HttpsError("internal", error.message);
  }
});

// 11. sendWarningBroadcast
export const sendWarningBroadcast = functions.firestore.document('warnings/{warningId}')
  .onCreate(async (snap, context) => {
    const warning = snap.data();
    console.log(`Sending broadcast for Warning: ${warning.title}`);
    // AT USSD/SMS Stub Integration goes here
    return true;
  });

// 12. registerSupplier
export const registerSupplier = functions.https.onCall(async (data, context) => {
  const { name, type, phone, email, serviceAreas } = data;
  try {
    const docRef = await db.collection("resilienceSuppliers").add({
      name,
      type,
      phone,
      email,
      serviceAreas,
      rating: 5.0,
      verified: false
    });
    return { success: true, supplierId: docRef.id };
  } catch (error: any) {
    throw new functions.https.HttpsError("internal", error.message);
  }
});

// 13. getSuppliers
export const getSuppliers = functions.https.onCall(async (data, context) => {
  const { district } = data;
  try {
    const snapshot = await db.collection("resilienceSuppliers")
      .where("serviceAreas", "array-contains", district)
      .where("verified", "==", true)
      .get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error: any) {
    throw new functions.https.HttpsError("internal", error.message);
  }
});

// 14. handleUSSD
export const handleUSSD = functions.https.onRequest((req, res) => {
  const { text } = req.body;
  let response = "";

  if (text === "") {
    // Initial request
    response = `CON RescueBridge
1. Active Warnings
2. Report Damage
3. Find Safe Zone
4. Aid Status`;
  } else if (text === "1") {
    response = `CON 1 active warning for your area: Cyclone approaching. Severity: RED. Evacuate to St Mary's School. Press 1 for directions.`;
  } else if (text === "1*1") {
    response = `END We have sent an SMS with coordinates to St Mary's School. Stay safe!`;
  } else if (text === "2") {
    response = `END Damage Reporting: Please reply with a short description of the damage via SMS.`;
  } else {
    response = `END Invalid choice.`;
  }

  res.set('Content-Type', 'text/plain');
  res.send(response);
});
