var j_ = he((o7t, wWe) => {
  var OKn = {
    enumerable: true,
    writable: false,
    configurable: false
  };
  var ZKn = {
    CONNECTING: 0,
    OPEN: 1,
    CLOSING: 2,
    CLOSED: 3
  };
  var JKn = {
    SENT: 1,
    RECEIVED: 2
  };
  var KKn = {
    CONTINUATION: 0,
    TEXT: 1,
    BINARY: 2,
    CLOSE: 8,
    PING: 9,
    PONG: 10
  };
  var PKn = {
    INFO: 0,
    PAYLOADLENGTH_16: 2,
    PAYLOADLENGTH_64: 3,
    READ_DATA: 4
  };
  var TKn = Buffer.allocUnsafe(0);
  var WKn = {
    text: 1,
    typedArray: 2,
    arrayBuffer: 3,
    blob: 4
  };
  wWe.exports = {
    uid: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
    sentCloseFrameState: JKn,
    staticPropertyDescriptors: OKn,
    states: ZKn,
    opcodes: KKn,
    maxUnsigned16Bit: 65535,
    parserStates: PKn,
    emptyBuffer: TKn,
    sendHints: WKn
  };
});
