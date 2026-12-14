// 동네 테스트용 설정 (make_github.py가 만듦). 실제 축제 좌표·비밀번호 아님
window.TREASURE_CONFIG = {
  "festivalId": "horseshoe-test",
  "art": "chatgpt",
  "title": "말편자를 찾아라 (테스트)",
  "subtitle": "동네 GPS 시험판",
  "radius": 5,
  "maxAccuracy": 30,
  "confirmFixes": 2,
  "goal": 0,
  "theme": "day",
  "server": {
    "url": ""
  },
  "booth": {
    "name": "운영부스",
    "where": "테스트라 운영부스는 없어요",
    "map": ""
  },
  "postcard": {
    "enabled": true,
    "text": "테스트라 실제 엽서는 없어요."
  },
  "showDistance": true,
  "hours": null,
  "dates": [],
  "testerName": "hsk9797",
  "staffPin": "1234",
  "adminPin": "1234",
  "treasures": []
};
// 코스가 아직 없는 휴대폰은 위치 등록(관리자) 화면부터 열기
(function () {
  var has = false;
  try { has = (JSON.parse(localStorage.getItem("th_horseshoe-test_override")) || []).length > 0; } catch (e) {}
  if (!window.TREASURE_CONFIG.treasures.length && !has && !/[?&](admin|staff)/.test(location.search)) location.replace(location.pathname + "?admin");
})();
