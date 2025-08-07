var gXe = he((f7t, dXe) => {
  var {
    Transform: BTn
  } = wn("node:stream");
  var {
    isASCIINumber: pXe,
    isValidLastEventId: mXe
  } = lve();
  var ey = [239, 187, 191];
  class uXe extends BTn {
    state;
    checkBOM = true;
    crlfCheck = false;
    eventEndCheck = false;
    buffer = null;
    pos = 0;
    event = {
      data: undefined,
      event: undefined,
      id: undefined,
      retry: undefined
    };
    constructor(e = {}) {
      e.readableObjectMode = true;
      super(e);
      this.state = e.eventSourceSettings || {};
      if (e.push) {
        this.push = e.push;
      }
    }
    _transform(e, n, t) {
      if (e.length === 0) {
        t();
        return;
      }
      if (this.buffer) {
        this.buffer = Buffer.concat([this.buffer, e]);
      } else {
        this.buffer = e;
      }
      if (this.checkBOM) {
        switch (this.buffer.length) {
          case 1:
            if (this.buffer[0] === ey[0]) {
              t();
              return;
            }
            this.checkBOM = false;
            t();
            return;
          case 2:
            if (this.buffer[0] === ey[0] && this.buffer[1] === ey[1]) {
              t();
              return;
            }
            this.checkBOM = false;
            break;
          case 3:
            if (this.buffer[0] === ey[0] && this.buffer[1] === ey[1] && this.buffer[2] === ey[2]) {
              this.buffer = Buffer.alloc(0);
              this.checkBOM = false;
              t();
              return;
            }
            this.checkBOM = false;
            break;
          default:
            if (this.buffer[0] === ey[0] && this.buffer[1] === ey[1] && this.buffer[2] === ey[2]) {
              this.buffer = this.buffer.subarray(3);
            }
            this.checkBOM = false;
            break;
        }
      }
      while (this.pos < this.buffer.length) {
        if (this.eventEndCheck) {
          if (this.crlfCheck) {
            if (this.buffer[this.pos] === 10) {
              this.buffer = this.buffer.subarray(this.pos + 1);
              this.pos = 0;
              this.crlfCheck = false;
              continue;
            }
            this.crlfCheck = false;
          }
          if (this.buffer[this.pos] === 10 || this.buffer[this.pos] === 13) {
            if (this.buffer[this.pos] === 13) {
              this.crlfCheck = true;
            }
            this.buffer = this.buffer.subarray(this.pos + 1);
            this.pos = 0;
            if (this.event.data !== undefined || this.event.event || this.event.id || this.event.retry) {
              this.processEvent(this.event);
            }
            this.clearEvent();
            continue;
          }
          this.eventEndCheck = false;
          continue;
        }
        if (this.buffer[this.pos] === 10 || this.buffer[this.pos] === 13) {
          if (this.buffer[this.pos] === 13) {
            this.crlfCheck = true;
          }
          this.parseLine(this.buffer.subarray(0, this.pos), this.event);
          this.buffer = this.buffer.subarray(this.pos + 1);
          this.pos = 0;
          this.eventEndCheck = true;
          continue;
        }
        this.pos++;
      }
      t();
    }
    parseLine(e, n) {
      if (e.length === 0) {
        return;
      }
      let t = e.indexOf(58);
      if (t === 0) {
        return;
      }
      let a = "";
      let r = "";
      if (t !== -1) {
        a = e.subarray(0, t).toString("utf8");
        let o = t + 1;
        if (e[o] === 32) {
          ++o;
        }
        r = e.subarray(o).toString("utf8");
      } else {
        a = e.toString("utf8");
        r = "";
      }
      switch (a) {
        case "data":
          if (n[a] === undefined) {
            n[a] = r;
          } else {
            n[a] += `
${r}`;
          }
          break;
        case "retry":
          if (pXe(r)) {
            n[a] = r;
          }
          break;
        case "id":
          if (mXe(r)) {
            n[a] = r;
          }
          break;
        case "event":
          if (r.length > 0) {
            n[a] = r;
          }
          break;
      }
    }
    processEvent(e) {
      if (e.retry && pXe(e.retry)) {
        this.state.reconnectionTime = parseInt(e.retry, 10);
      }
      if (e.id && mXe(e.id)) {
        this.state.lastEventId = e.id;
      }
      if (e.data !== undefined) {
        this.push({
          type: e.event || "message",
          options: {
            data: e.data,
            lastEventId: this.state.lastEventId,
            origin: this.state.origin
          }
        });
      }
    }
    clearEvent() {
      this.event = {
        data: undefined,
        event: undefined,
        id: undefined,
        retry: undefined
      };
    }
  }
  dXe.exports = {
    EventSourceStream: uXe
  };
});
