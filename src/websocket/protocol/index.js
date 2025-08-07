export class WebSocketProtocol {
  static OPCODES = {
    CONTINUATION: 0x0,
    TEXT: 0x1,
    BINARY: 0x2,
    CLOSE: 0x8,
    PING: 0x9,
    PONG: 0xa
  };

  static CLOSE_CODES = {
    NORMAL: 1000,
    GOING_AWAY: 1001,
    PROTOCOL_ERROR: 1002,
    UNSUPPORTED_DATA: 1003,
    NO_STATUS: 1005,
    ABNORMAL: 1006,
    INVALID_FRAME_PAYLOAD_DATA: 1007,
    POLICY_VIOLATION: 1008,
    MESSAGE_TOO_BIG: 1009,
    MANDATORY_EXTENSION: 1010,
    INTERNAL_SERVER_ERROR: 1011,
    SERVICE_RESTART: 1012,
    TRY_AGAIN_LATER: 1013,
    TLS_HANDSHAKE: 1015
  };

  static createMessage(type, data) {
    return {
      type,
      data,
      timestamp: Date.now(),
      id: this.generateId()
    };
  }

  static createTextMessage(text) {
    return this.createMessage('text', text);
  }

  static createBinaryMessage(buffer) {
    return this.createMessage('binary', buffer);
  }

  static createPingMessage(data = '') {
    return this.createMessage('ping', data);
  }

  static createPongMessage(data = '') {
    return this.createMessage('pong', data);
  }

  static parseMessage(rawData) {
    try {
      if (typeof rawData === 'string') {
        return JSON.parse(rawData);
      }
      return rawData;
    } catch (error) {
      return { type: 'error', error: 'Invalid message format' };
    }
  }

  static serializeMessage(message) {
    if (typeof message === 'object' && message !== null) {
      return JSON.stringify(message);
    }
    return message;
  }

  static validateMessage(message) {
    return message && typeof message === 'object' && message.type;
  }

  static generateId() {
    return Math.random().toString(36).substr(2, 9);
  }

  static isCloseFrame(code) {
    return Object.values(this.CLOSE_CODES).includes(code);
  }

  static getCloseCodeName(code) {
    const entry = Object.entries(this.CLOSE_CODES).find(([, value]) => value === code);
    return entry ? entry[0] : 'UNKNOWN';
  }
}

export default WebSocketProtocol;
