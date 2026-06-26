# RescueBridge Pilot Brief: Chimanimani District

## Overview
Chimanimani District (Manicaland Province, Zimbabwe) is highly susceptible to cyclones and flash flooding (e.g., Cyclone Idai in 2019). The RescueBridge MVP will be piloted here to test offline-first reporting, evacuation coordination, and aid distribution under real-world conditions.

## Objectives
1. **Stress-Test Offline Sync**: Validate the sqflite caching and Firestore sync capabilities when field officers transition between 2G, 3G, and zero-connectivity zones.
2. **User Adoption**: Onboard at least 500 households via USSD (*123#) and the Citizen App.
3. **Evacuation Drill**: Conduct a simulated Red Alert evacuation for Ward 12, coordinating safe zone check-ins for vulnerable individuals.
4. **Aid Verification**: Distribute 200 simulated relief packages, scanning QR codes and verifying identities using the IDBridge stub.

## Stakeholders
- **Department of Civil Protection (DCP)**: Using the Admin React Dashboard to monitor the simulated damage heatmap and evacuation numbers.
- **Local Chiefs & Ward Councillors**: Issuing local warnings and directing constituents to St. Mary's School and the Community Hall.
- **Red Cross/NGO Partners**: Monitoring the Donor Dashboard to track the delivery of the 200 simulated aid packages.

## Timeline (Weeks 11-14)
- **Week 11**: Train 10 Field Officers on the Flutter Field Officer App.
- **Week 12**: Community sensitization and USSD registration drive.
- **Week 13**: Conduct the mock evacuation and damage reporting drill.
- **Week 14**: Review dashboard metrics, hash-chain audit logs, and gather feedback for MVP V2.
