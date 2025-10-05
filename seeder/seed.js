/**
 * Firestore seeder.
 *
 * BEFORE RUNNING:
 * 1. Download service account JSON from Firebase Console (Project Settings → Service Accounts).
 * 2. Save it as "microgrid-serviceAccount.json" inside the seeder folder.
 * 3. Run: npm install firebase-admin
 * 4. Run: node seed.js
 */

const admin = require("firebase-admin");
const serviceAccount = require("./microgrid-serviceAccount.json");

// Initialize the Admin SDK
try {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
  console.log("✅ Firebase Admin initialized");
} catch (e) {
  console.error("❌ Failed to initialize Admin SDK:", e);
  process.exit(1);
}

const db = admin.firestore();

const seed = async () => {
  const nodes = [
    {
      id: "house1",
      name: "House A",
      type: "house",
      location: { lat: 28.7, lng: 77.1 },
      generation: 1200,
      storage: 4000,
      consumption: 300,
      status: "surplus"
    },
    {
      id: "house2",
      name: "House B",
      type: "house",
      location: { lat: 28.701, lng: 77.101 },
      generation: 200,
      storage: 800,
      consumption: 500,
      status: "low"
    },
    {
      id: "college1",
      name: "Local College",
      type: "college",
      location: { lat: 28.702, lng: 77.102 },
      generation: 900,
      storage: 2000,
      consumption: 600,
      status: "normal"
    },
    {
      id: "hospital1",
      name: "Community Hospital",
      type: "hospital",
      location: { lat: 28.703, lng: 77.103 },
      generation: 100,
      storage: 600,
      consumption: 900,
      status: "low"
    },
    {
      id: "vehicle1",
      name: "EV Rickshaw 1",
      type: "vehicle",
      location: { lat: 28.704, lng: 77.104 },
      generation: 150,
      storage: 1200,
      consumption: 100,
      status: "surplus"
    }
  ];

  const users = [
    { id: "vehicle1_user", name: "Rickshaw Driver", role: "vehicle", points: 40 },
    { id: "house1_user", name: "House A Owner", role: "house", points: 10 },
    { id: "admin", name: "Admin", role: "admin", points: 0 }
  ];

  // Write nodes
  for (const n of nodes) {
    await db.collection("nodes").doc(n.id).set(n);
    console.log("✅ Seeded node:", n.id);
  }

  // Write users
  for (const u of users) {
    await db.collection("users").doc(u.id).set(u);
    console.log("✅ Seeded user:", u.id);
  }

  // Add an initial alert
  await db.collection("alerts").add({
    nodeId: "hospital1",
    level: "low",
    status: "open",
    locationShared: true,
    requestedAt: admin.firestore.FieldValue.serverTimestamp()
  });

  console.log("🎉 Seeding finished.");
  process.exit(0);
};

seed().catch((err) => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
