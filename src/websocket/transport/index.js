export class WebSocketTransport {
  constructor(options = {}) {
    this.maxRetries = options.maxRetries || 3;
    this.retryDelay = options.retryDelay || 1000;
    this.timeout = options.timeout || 30000;
    this.heartbeatInterval = options.heartbeatInterval || 30000;
    this.messageQueue = [];
    this.retryCount = 0;
    this.isConnected = false;
    this.heartbeatTimer = null;
  }

  connect(url, protocols) {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(url, protocols);
      const connectTimeout = setTimeout(() => {
        ws.close();
        reject(new Error('Connection timeout'));
      }, this.timeout);

      ws.onopen = () => {
        clearTimeout(connectTimeout);
        this.isConnected = true;
        this.retryCount = 0;
        this.startHeartbeat(ws);
        this.flushMessageQueue(ws);
        resolve(ws);
      };

      ws.onerror = (error) => {
        clearTimeout(connectTimeout);
        this.isConnected = false;
        reject(error);
      };

      ws.onclose = () => {
        this.isConnected = false;
        this.stopHeartbeat();
      };
    });
  }

  reconnect(url, protocols) {
    if (this.retryCount >= this.maxRetries) {
      throw new Error('Max reconnection attempts reached');
    }

    return new Promise((resolve, reject) => {
      setTimeout(async () => {
        try {
          this.retryCount++;
          const ws = await this.connect(url, protocols);
          resolve(ws);
        } catch (error) {
          reject(error);
        }
      }, this.retryDelay * Math.pow(2, this.retryCount));
    });
  }

  send(ws, data) {
    if (this.isConnected && ws.readyState === WebSocket.OPEN) {
      ws.send(data);
      return true;
    } else {
      this.queueMessage(data);
      return false;
    }
  }

  queueMessage(data) {
    this.messageQueue.push({
      data,
      timestamp: Date.now()
    });
  }

  flushMessageQueue(ws) {
    while (this.messageQueue.length > 0) {
      const message = this.messageQueue.shift();
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(message.data);
      }
    }
  }

  startHeartbeat(ws) {
    this.heartbeatTimer = setInterval(() => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.ping();
      }
    }, this.heartbeatInterval);
  }

  stopHeartbeat() {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  close(ws, code, reason) {
    this.stopHeartbeat();
    this.isConnected = false;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.close(code, reason);
    }
  }

  getConnectionState(ws) {
    const states = {
      [WebSocket.CONNECTING]: 'CONNECTING',
      [WebSocket.OPEN]: 'OPEN',
      [WebSocket.CLOSING]: 'CLOSING',
      [WebSocket.CLOSED]: 'CLOSED'
    };
    return states[ws.readyState] || 'UNKNOWN';
  }

  clearMessageQueue() {
    this.messageQueue = [];
  }

  getQueuedMessageCount() {
    return this.messageQueue.length;
  }
}

export default WebSocketTransport;
