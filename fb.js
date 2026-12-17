/* Umumiy baza: Firebase Firestore.
   Quyidagi qiymatlar Firebase konsolidagi "firebaseConfig" dan olinadi.
   Ular maxfiy emas: kirishni Firestore qoidalaridagi jamoa kodi himoya qiladi. */
const firebaseConfig = {
  apiKey: "AIzaSyCyyPxMfbWD0hPVCibEMWeHVEC1yR8cPPo",
  authDomain: "maktab-lidlar-xorazm.firebaseapp.com",
  projectId: "maktab-lidlar-xorazm",
  storageBucket: "maktab-lidlar-xorazm.firebasestorage.app",
  messagingSenderId: "432537539916",
  appId: "1:432537539916:web:0df2b7cbf6dfc5857f2be9"
};

const V = '13.5.1';
let F = null, fs = null;

export const ready = () => !!(firebaseConfig.apiKey && firebaseConfig.projectId);

async function init() {
  if (fs) return;
  const [A, S] = await Promise.all([
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`)
  ]);
  F = S;
  const app = A.initializeApp(firebaseConfig);
  try {
    fs = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) });
  } catch (e) {
    fs = F.getFirestore(app);
  }
}

/* Sahifa kutadigan ko'rinishdagi kichik ulagich: collection(...).onSnapshot, doc(...).set/update/delete/onSnapshot */
export async function connect(code) {
  await init();
  const base = 'teams/' + code + '/';
  const opt = { includeMetadataChanges: true };
  return {
    collection: p => ({
      onSnapshot: (next, err) => F.onSnapshot(F.collection(fs, base + p), opt, next, err)
    }),
    doc: p => {
      const r = F.doc(fs, base + p);
      return {
        set: d => F.setDoc(r, d),
        update: f => F.updateDoc(r, f),
        delete: () => F.deleteDoc(r),
        onSnapshot: (next, err) => F.onSnapshot(r, opt, s => next({ exists: s.exists(), data: () => s.data(), metadata: s.metadata }), err)
      };
    }
  };
}
