export class WebSocketServer {
  constructor(options = {}) {
    this.port = options.port || 8080;
    this.host = options.host || 'localhost';
    this.server = null;
    this.clients = new Set();
    this.eventHandlers = new Map();
  }

  start() {
    return new Promise((resolve, reject) => {
      try {
        if (typeof window !== 'undefined') {
          reject(new Error('WebSocketServer is not supported in browser environment'));
          return;
        }

        const WebSocket = require('ws');
        this.server = new WebSocket.Server({
          port: this.port,
          host: this.host
        });

        this.server.on('connection', (ws, request) => {
          this.clients.add(ws);
          this.emit('connection', { ws, request });

          ws.on('message', (data) => {
            this.emit('message', { ws, data });
          });

          ws.on('close', () => {
            this.clients.delete(ws);
            this.emit('close', { ws });
          });

          ws.on('error', (error) => {
            this.emit('error', { ws, error });
          });
        });

        this.server.on('listening', () => {
          this.emit('listening');
          resolve(this);
        });

        this.server.on('error', reject);
      } catch (error) {
        reject(error);
      }
    });
  }

  broadcast(data, exclude = null) {
    this.clients.forEach(client => {
      if (client !== exclude && client.readyState === 1) {
        client.send(data);
      }
    });
  }

  close() {
    if (this.server) {
      this.clients.forEach(client => client.close());
      this.server.close();
    }
  }

  on(event, handler) {
    if (!this.eventHandlers.has(event)) {
      this.eventHandlers.set(event, []);
    }
    this.eventHandlers.get(event).push(handler);
  }

  emit(event, data) {
    const handlers = this.eventHandlers.get(event);
    if (handlers) {
      handlers.forEach(handler => handler(data));
    }
  }

  get clientCount() {
    return this.clients.size;
  }
}

export default WebSocketServer;
