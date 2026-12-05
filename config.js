// 차곡차곡 설정 파일
// 1) firebase: Firebase 콘솔 > 프로젝트 설정 > 내 앱 > "SDK 설정 및 구성"의 firebaseConfig 값을 그대로 붙여 넣어 주세요.
//    (이 값은 비밀번호가 아니에요. 공개돼도 괜찮고, 보안은 Firestore 보안 규칙이 지켜 줘요.)
// 2) accounts: Firebase Authentication에 만든 세 사용자의 이메일. firestore.rules의 이메일과 같아야 해요.
// 3) names: 로그인 화면과 앱에 보이는 이름. 이 파일은 인터넷에 공개되니, 원하시면 '첫째'·'둘째'처럼 바꿔도 돼요.
window.CHAGOK = {
  firebase: {
    apiKey: "AIzaSyBVv4Dyfi3lPyvr-gZaJGOmqgoW-Gbt458",
    authDomain: "chagok-96833.firebaseapp.com",
    projectId: "chagok-96833",
    storageBucket: "chagok-96833.firebasestorage.app",
    messagingSenderId: "995425923264",
    appId: "1:995425923264:web:a24e61d88417e0e7abbd25"
  },
  accounts: {
    mom: "mom@chagok.family",
    jg: "jg@chagok.family",
    js: "js@chagok.family"
  },
  names: {
    mom: "엄마",
    jg: "재강",
    js: "재승"
  }
};
