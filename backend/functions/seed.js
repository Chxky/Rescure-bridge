const admin = require('firebase-admin');

// IMPORTANT: Before running this script, ensure you have set the GOOGLE_APPLICATION_CREDENTIALS 
// environment variable pointing to your Firebase service account key JSON file.
// Example: set GOOGLE_APPLICATION_CREDENTIALS="C:\path\to\serviceAccountKey.json"

admin.initializeApp();
const db = admin.firestore();

async function seedDatabase() {
  console.log('🌱 Starting database seeding for RescueBridge MVP...');

  try {
    // 1. Seed Citizens
    const citizenRef = db.collection('citizens').doc('citizen-mock-1');
    await citizenRef.set({
      phoneNumber: '+263772123456',
      fullName: 'Tafadzwa Moyo',
      village: 'Ngangu',
      ward: 'Ward 12',
      district: 'Chimanimani',
      gpsLocation: new admin.firestore.GeoPoint(-19.7990, 32.8633),
      preferredLanguage: 'Shona',
      registeredLocations: [],
      vulnerabilityStatus: 'None',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    console.log('✅ Seeded Citizens');

    // 2. Seed Warnings
    const warningRef = db.collection('warnings').doc('warning-mock-1');
    await warningRef.set({
      type: 'cyclone',
      severity: 'red',
      title: 'Cyclone Approaching Manicaland',
      description: 'Severe winds and flash floods expected. Evacuate to higher ground immediately.',
      affectedDistricts: ['Chimanimani', 'Chipinge'],
      affectedWards: ['Ward 12', 'Ward 15'],
      issuedBy: 'admin-1',
      issuedAt: admin.firestore.FieldValue.serverTimestamp(),
      expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000), // 48 hours
      source: 'Meteorological Services Department',
    });
    console.log('✅ Seeded Warnings');

    // 3. Seed Evacuations
    const evacRef = db.collection('evacuations').doc('evac-mock-1');
    await evacRef.set({
      triggeredBy: 'chief-1',
      village: 'Ngangu',
      ward: 'Ward 12',
      district: 'Chimanimani',
      safeZones: [
        { name: 'St Marys Primary School', lat: -19.8010, lng: 32.8650 }
      ],
      totalEvacuated: 150,
      vulnerableEvacuated: 45,
      status: 'active',
      triggeredAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    console.log('✅ Seeded Evacuations');

    // 4. Seed Damage Reports
    const damageRef = db.collection('damageReports').doc('damage-mock-1');
    await damageRef.set({
      reportedBy: 'officer-1',
      type: 'bridge',
      severity: 'destroyed',
      gpsLocation: new admin.firestore.GeoPoint(-19.8055, 32.8600),
      photoURLs: [],
      description: 'Main bridge connecting Ward 12 washed away. No vehicular access.',
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
      status: 'pending',
    });
    console.log('✅ Seeded Damage Reports');

    // 5. Seed Aid Packages
    const aidRef = db.collection('aidPackages').doc('aid-mock-1');
    await aidRef.set({
      qrCodeData: 'RB-AID-168902',
      contents: ['Maize Meal 10kg', 'Water Purification Tablets', 'Blankets x2'],
      quantity: 1,
      sourceWarehouse: 'Mutare Central Hub',
      destinationDistributionPoint: 'Chimanimani Ward 12 Center',
      donorId: 'donor-1',
      status: 'delivered',
      dispatchedAt: admin.firestore.FieldValue.serverTimestamp(),
      deliveredAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    console.log('✅ Seeded Aid Packages');

    console.log('🎉 Seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
}

seedDatabase();
