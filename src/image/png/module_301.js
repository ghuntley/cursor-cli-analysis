var g8e = he((Vaa, lpn) => {
  var rpt = wn("util");
  var Apn = wn("stream");
  var gd = lpn.exports = function () {
    Apn.call(this);
    this._buffers = [];
    this._buffered = 0;
    this._reads = [];
    this._paused = false;
    this._encoding = "utf8";
    this.writable = true;
  };
  rpt.inherits(gd, Apn);
  gd.prototype.read = function (e, n) {
    this._reads.push({
      length: Math.abs(e),
      allowLess: e < 0,
      func: n
    });
    process.nextTick(function () {
      this._process();
      if (this._paused && this._reads && this._reads.length > 0) {
        this._paused = false;
        this.emit("drain");
      }
    }.bind(this));
  };
  gd.prototype.write = function (e, n) {
    if (!this.writable) {
      this.emit("error", new Error("Stream not writable"));
      return false;
    }
    let t;
    if (Buffer.isBuffer(e)) {
      t = e;
    } else {
      t = Buffer.from(e, n || this._encoding);
    }
    this._buffers.push(t);
    this._buffered += t.length;
    this._process();
    if (this._reads && this._reads.length === 0) {
      this._paused = true;
    }
    return this.writable && !this._paused;
  };
  gd.prototype.end = function (e, n) {
    if (e) {
      this.write(e, n);
    }
    this.writable = false;
    if (!this._buffers) {
      return;
    }
    if (this._buffers.length === 0) {
      this._end();
    } else {
      this._buffers.push(null);
      this._process();
    }
  };
  gd.prototype.destroySoon = gd.prototype.end;
  gd.prototype._end = function () {
    if (this._reads.length > 0) {
      this.emit("error", new Error("Unexpected end of input"));
    }
    this.destroy();
  };
  gd.prototype.destroy = function () {
    if (!this._buffers) {
      return;
    }
    this.writable = false;
    this._reads = null;
    this._buffers = null;
    this.emit("close");
  };
  gd.prototype._processReadAllowingLess = function (e) {
    this._reads.shift();
    let n = this._buffers[0];
    if (n.length > e.length) {
      this._buffered -= e.length;
      this._buffers[0] = n.slice(e.length);
      e.func.call(this, n.slice(0, e.length));
    } else {
      this._buffered -= n.length;
      this._buffers.shift();
      e.func.call(this, n);
    }
  };
  gd.prototype._processRead = function (e) {
    this._reads.shift();
    let n = 0;
    let t = 0;
    let a = Buffer.alloc(e.length);
    while (n < e.length) {
      let r = this._buffers[t++];
      let o = Math.min(r.length, e.length - n);
      r.copy(a, n, 0, o);
      n += o;
      if (o !== r.length) {
        this._buffers[--t] = r.slice(o);
      }
    }
    if (t > 0) {
      this._buffers.splice(0, t);
    }
    this._buffered -= e.length;
    e.func.call(this, a);
  };
  gd.prototype._process = function () {
    try {
      while (this._buffered > 0 && this._reads && this._reads.length > 0) {
        let e = this._reads[0];
        if (e.allowLess) {
          this._processReadAllowingLess(e);
        } else if (this._buffered >= e.length) {
          this._processRead(e);
        } else {
          break;
        }
      }
      if (this._buffers && !this.writable) {
        this._end();
      }
    } catch (e) {
      this.emit("error", e);
    }
  };
});
