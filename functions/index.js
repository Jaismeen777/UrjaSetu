const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();
const db = admin.firestore();

const LOWER_THRESHOLD = 1000; // Wh
const NEARBY_KM = 5; // demo radius - replace with real geospatial logic if needed

// helper: simple distance calc between lat/lng (Haversine)
function haversineKm(lat1, lon1, lat2, lon2){
  function toRad(x){ return x * Math.PI / 180; }
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2)*Math.sin(dLat/2) + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)*Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

exports.notifyNearbySurplus = functions.firestore
  .document('nodes/{nodeId}')
  .onUpdate(async (change, context) => {
    const before = change.before.data();
    const after = change.after.data();
    const nodeId = context.params.nodeId;

    // only trigger when a hospital's storage falls below threshold and it was above before
    if (after.type !== 'hospital') return null;
    if (after.storage >= LOWER_THRESHOLD) return null;
    if (before && before.storage !== undefined && before.storage < LOWER_THRESHOLD) return null; // already low

    // find nodes with surplus and within NEARBY_KM
    const all = await db.collection('nodes').where('status', '==', 'surplus').get();
    const candidates = [];
    all.forEach(doc => {
      const data = doc.data();
      if (data.location && after.location) {
        const d = haversineKm(after.location.lat, after.location.lng, data.location.lat, data.location.lng);
        if (d <= NEARBY_KM) candidates.push({ id: doc.id, ...data, distanceKm: d });
      }
    });

    if (candidates.length === 0) {
      console.log('No nearby surplus nodes found for', nodeId);
      return null;
    }

    // create alert doc with responders list
    const respondersSummary = candidates.map(c => ({ id: c.id, name: c.name || c.id, distanceKm: Math.round(c.distanceKm*10)/10 }));
    await db.collection('alerts').add({
      nodeId,
      level: 'critical',
      status: 'open',
      responders: respondersSummary,
      requestedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    console.log('Alert created for hospital', nodeId, 'responders:', respondersSummary.length);
    return null;
  });
