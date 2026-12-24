// إعدادات Firebase للجروب. لو databaseURL فضي، الجروب بيختفي من الموقع.
// القيم دي بتبقى ظاهرة للكل عادي، والحماية في database.rules.json
export default {
  group: 'rafshelf',   // كل اللي بيفتح الموقع في نفس اللوحة. 8 حروف وأرقام إنجليزي
  apiKey: 'AIzaSyC2glA0kFu42rp_baS7fB_D8Q5Ya9U59fU',
  authDomain: 'study-shelf-a1ccd.firebaseapp.com',
  databaseURL: 'https://study-shelf-a1ccd-default-rtdb.firebaseio.com',
  projectId: 'study-shelf-a1ccd',
  appId: '1:8703439460:web:2dc75064f088d774dd2571'
};
