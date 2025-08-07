var yie = he((WSt, aOe) => {
  var TYe = ["GET", "HEAD", "POST"];
  var cSn = new Set(TYe);
  var sSn = [101, 204, 205, 304];
  var WYe = [301, 302, 303, 307, 308];
  var ASn = new Set(WYe);
  var XYe = ["1", "7", "9", "11", "13", "15", "17", "19", "20", "21", "22", "23", "25", "37", "42", "43", "53", "69", "77", "79", "87", "95", "101", "102", "103", "104", "109", "110", "111", "113", "115", "117", "119", "123", "135", "137", "139", "143", "161", "179", "389", "427", "465", "512", "513", "514", "515", "526", "530", "531", "532", "540", "548", "554", "556", "563", "587", "601", "636", "989", "990", "993", "995", "1719", "1720", "1723", "2049", "3659", "4045", "4190", "5060", "5061", "6000", "6566", "6665", "6666", "6667", "6668", "6669", "6679", "6697", "10080"];
  var lSn = new Set(XYe);
  var VYe = ["no-referrer", "no-referrer-when-downgrade", "same-origin", "origin", "strict-origin", "origin-when-cross-origin", "strict-origin-when-cross-origin", "unsafe-url"];
  var pSn = ["", ...VYe];
  var mSn = new Set(VYe);
  var uSn = ["follow", "manual", "error"];
  var eOe = ["GET", "HEAD", "OPTIONS", "TRACE"];
  var dSn = new Set(eOe);
  var gSn = ["navigate", "same-origin", "no-cors", "cors"];
  var bSn = ["omit", "same-origin", "include"];
  var fSn = ["default", "no-store", "reload", "no-cache", "force-cache", "only-if-cached"];
  var hSn = ["content-encoding", "content-language", "content-location", "content-type", "content-length"];
  var ySn = ["half"];
  var nOe = ["CONNECT", "TRACE", "TRACK"];
  var wSn = new Set(nOe);
  var tOe = ["audio", "audioworklet", "font", "image", "manifest", "paintworklet", "script", "style", "track", "video", "xslt", ""];
  var BSn = new Set(tOe);
  aOe.exports = {
    subresource: tOe,
    forbiddenMethods: nOe,
    requestBodyHeader: hSn,
    referrerPolicy: pSn,
    requestRedirect: uSn,
    requestMode: gSn,
    requestCredentials: bSn,
    requestCache: fSn,
    redirectStatus: WYe,
    corsSafeListedMethods: TYe,
    nullBodyStatus: sSn,
    safeMethods: eOe,
    badPorts: XYe,
    requestDuplex: ySn,
    subresourceSet: BSn,
    badPortsSet: lSn,
    redirectStatusSet: ASn,
    corsSafeListedMethodsSet: cSn,
    safeMethodsSet: dSn,
    forbiddenMethodsSet: wSn,
    referrerPolicyTokens: mSn
  };
});
