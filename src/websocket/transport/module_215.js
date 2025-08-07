var Vnn = he((LKt, Xnn) => {
  var GKt = hfe();
  var {
    Duplex: Vet
  } = wn("stream");
  function Tnn(e) {
    e.emit("close");
  }
  function ent() {
    if (!this.destroyed && this._writableState.finished) {
      this.destroy();
    }
  }
  function Wnn(e) {
    this.removeListener("error", Wnn);
    this.destroy();
    if (this.listenerCount("error") === 0) {
      this.emit("error", e);
    }
  }
  function nnt(e, n) {
    let t = true;
    let a = new Vet({
      ...n,
      autoDestroy: false,
      emitClose: false,
      objectMode: false,
      writableObjectMode: false
    });
    e.on("message", function r(o, c) {
      let s = !c && a._readableState.objectMode ? o.toString() : o;
      if (!a.push(s)) {
        e.pause();
      }
    });
    e.once("error", function r(o) {
      if (a.destroyed) {
        return;
      }
      t = false;
      a.destroy(o);
    });
    e.once("close", function r() {
      if (a.destroyed) {
        return;
      }
      a.push(null);
    });
    a._destroy = function (r, o) {
      if (e.readyState === e.CLOSED) {
        o(r);
        process.nextTick(Tnn, a);
        return;
      }
      let c = false;
      e.once("error", function s(A) {
        c = true;
        o(A);
      });
      e.once("close", function s() {
        if (!c) {
          o(r);
        }
        process.nextTick(Tnn, a);
      });
      if (t) {
        e.terminate();
      }
    };
    a._final = function (r) {
      if (e.readyState === e.CONNECTING) {
        e.once("open", function o() {
          a._final(r);
        });
        return;
      }
      if (e._socket === null) {
        return;
      }
      if (e._socket._writableState.finished) {
        r();
        if (a._readableState.endEmitted) {
          a.destroy();
        }
      } else {
        e._socket.once("finish", function o() {
          r();
        });
        e.close();
      }
    };
    a._read = function () {
      if (e.isPaused) {
        e.resume();
      }
    };
    a._write = function (r, o, c) {
      if (e.readyState === e.CONNECTING) {
        e.once("open", function s() {
          a._write(r, o, c);
        });
        return;
      }
      e.send(r, c);
    };
    a.on("end", ent);
    a.on("error", Wnn);
    return a;
  }
  Xnn.exports = nnt;
});
