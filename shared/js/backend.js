// الاتصال بـ Firebase: دخول مجهول، وكل واحد له سطر فيه اسمه بس. السطر بيتمسح لوحده لما يقفل الموقع
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import { getAuth, signInAnonymously } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import { getDatabase, ref, set, onValue, onDisconnect, serverTimestamp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js';

export async function connect(config) {
  const app = initializeApp(config), db = getDatabase(app);
  const { user } = await signInAnonymously(getAuth(app));
  const mine = ref(db, `groups/${config.group}/${user.uid}`);
  let skew = 0;
  onValue(ref(db, '.info/serverTimeOffset'), s => { skew = s.val() || 0; });
  return {
    uid: user.uid,
    now: () => Date.now() + skew,
    save: name => set(mine, { name, at: serverTimestamp() }),
    watch(people, online, fail) {
      onValue(ref(db, `groups/${config.group}`), s => people(s.val() || {}), fail);
      onValue(ref(db, '.info/connected'), s => { if (s.val()) onDisconnect(mine).remove().then(online, fail); });
    }
  };
}
