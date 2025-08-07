var hy = he((BKt, cnn) => {
  var rnn = ["nodebuffer", "arraybuffer", "fragments"];
  var onn = typeof Blob !== "undefined";
  if (onn) {
    rnn.push("blob");
  }
  cnn.exports = {
    BINARY_TYPES: rnn,
    EMPTY_BUFFER: Buffer.alloc(0),
    GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
    hasBlob: onn,
    kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
    kListener: Symbol("kListener"),
    kStatusCode: Symbol("status-code"),
    kWebSocket: Symbol("websocket"),
    NOOP: () => {}
  };
});
