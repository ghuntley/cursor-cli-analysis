var fEe = he(rqe => {
  var aqe;
  Object.defineProperty(rqe, "__esModule", {
    value: true
  });
  rqe.LRUCache = rqe.LinkedMap = rqe.Touch = undefined;
  var Rs;
  (function (e) {
    e.None = 0;
    e.First = 1;
    e.AsOld = e.First;
    e.Last = 2;
    e.AsNew = e.Last;
  })(Rs || (rqe.Touch = Rs = {}));
  class bEe {
    constructor() {
      this[aqe] = "LinkedMap";
      this._map = new Map();
      this._head = undefined;
      this._tail = undefined;
      this._size = 0;
      this._state = 0;
    }
    clear() {
      this._map.clear();
      this._head = undefined;
      this._tail = undefined;
      this._size = 0;
      this._state++;
    }
    isEmpty() {
      return !this._head && !this._tail;
    }
    get size() {
      return this._size;
    }
    get first() {
      return this._head?.value;
    }
    get last() {
      return this._tail?.value;
    }
    has(e) {
      return this._map.has(e);
    }
    get(e, n = Rs.None) {
      let t = this._map.get(e);
      if (!t) {
        return;
      }
      if (n !== Rs.None) {
        this.touch(t, n);
      }
      return t.value;
    }
    set(e, n, t = Rs.None) {
      let a = this._map.get(e);
      if (a) {
        a.value = n;
        if (t !== Rs.None) {
          this.touch(a, t);
        }
      } else {
        a = {
          key: e,
          value: n,
          next: undefined,
          previous: undefined
        };
        switch (t) {
          case Rs.None:
            this.addItemLast(a);
            break;
          case Rs.First:
            this.addItemFirst(a);
            break;
          case Rs.Last:
            this.addItemLast(a);
            break;
          default:
            this.addItemLast(a);
            break;
        }
        this._map.set(e, a);
        this._size++;
      }
      return this;
    }
    delete(e) {
      return !!this.remove(e);
    }
    remove(e) {
      let n = this._map.get(e);
      if (!n) {
        return;
      }
      this._map.delete(e);
      this.removeItem(n);
      this._size--;
      return n.value;
    }
    shift() {
      if (!this._head && !this._tail) {
        return;
      }
      if (!this._head || !this._tail) {
        throw new Error("Invalid list");
      }
      let e = this._head;
      this._map.delete(e.key);
      this.removeItem(e);
      this._size--;
      return e.value;
    }
    forEach(e, n) {
      let t = this._state;
      let a = this._head;
      while (a) {
        if (n) {
          e.bind(n)(a.value, a.key, this);
        } else {
          e(a.value, a.key, this);
        }
        if (this._state !== t) {
          throw new Error("LinkedMap got modified during iteration.");
        }
        a = a.next;
      }
    }
    keys() {
      let e = this._state;
      let n = this._head;
      let t = {
        [Symbol.iterator]: () => {
          return t;
        },
        next: () => {
          if (this._state !== e) {
            throw new Error("LinkedMap got modified during iteration.");
          }
          if (n) {
            let a = {
              value: n.key,
              done: false
            };
            n = n.next;
            return a;
          } else {
            return {
              value: undefined,
              done: true
            };
          }
        }
      };
      return t;
    }
    values() {
      let e = this._state;
      let n = this._head;
      let t = {
        [Symbol.iterator]: () => {
          return t;
        },
        next: () => {
          if (this._state !== e) {
            throw new Error("LinkedMap got modified during iteration.");
          }
          if (n) {
            let a = {
              value: n.value,
              done: false
            };
            n = n.next;
            return a;
          } else {
            return {
              value: undefined,
              done: true
            };
          }
        }
      };
      return t;
    }
    entries() {
      let e = this._state;
      let n = this._head;
      let t = {
        [Symbol.iterator]: () => {
          return t;
        },
        next: () => {
          if (this._state !== e) {
            throw new Error("LinkedMap got modified during iteration.");
          }
          if (n) {
            let a = {
              value: [n.key, n.value],
              done: false
            };
            n = n.next;
            return a;
          } else {
            return {
              value: undefined,
              done: true
            };
          }
        }
      };
      return t;
    }
    [(aqe = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    trimOld(e) {
      if (e >= this.size) {
        return;
      }
      if (e === 0) {
        this.clear();
        return;
      }
      let n = this._head;
      let t = this.size;
      while (n && t > e) {
        this._map.delete(n.key);
        n = n.next;
        t--;
      }
      this._head = n;
      this._size = t;
      if (n) {
        n.previous = undefined;
      }
      this._state++;
    }
    addItemFirst(e) {
      if (!this._head && !this._tail) {
        this._tail = e;
      } else if (!this._head) {
        throw new Error("Invalid list");
      } else {
        e.next = this._head;
        this._head.previous = e;
      }
      this._head = e;
      this._state++;
    }
    addItemLast(e) {
      if (!this._head && !this._tail) {
        this._head = e;
      } else if (!this._tail) {
        throw new Error("Invalid list");
      } else {
        e.previous = this._tail;
        this._tail.next = e;
      }
      this._tail = e;
      this._state++;
    }
    removeItem(e) {
      if (e === this._head && e === this._tail) {
        this._head = undefined;
        this._tail = undefined;
      } else if (e === this._head) {
        if (!e.next) {
          throw new Error("Invalid list");
        }
        e.next.previous = undefined;
        this._head = e.next;
      } else if (e === this._tail) {
        if (!e.previous) {
          throw new Error("Invalid list");
        }
        e.previous.next = undefined;
        this._tail = e.previous;
      } else {
        let {
          next: n,
          previous: t
        } = e;
        if (!n || !t) {
          throw new Error("Invalid list");
        }
        n.previous = t;
        t.next = n;
      }
      e.next = undefined;
      e.previous = undefined;
      this._state++;
    }
    touch(e, n) {
      if (!this._head || !this._tail) {
        throw new Error("Invalid list");
      }
      if (n !== Rs.First && n !== Rs.Last) {
        return;
      }
      if (n === Rs.First) {
        if (e === this._head) {
          return;
        }
        let {
          next: t,
          previous: a
        } = e;
        if (e === this._tail) {
          a.next = undefined;
          this._tail = a;
        } else {
          t.previous = a;
          a.next = t;
        }
        e.previous = undefined;
        e.next = this._head;
        this._head.previous = e;
        this._head = e;
        this._state++;
      } else if (n === Rs.Last) {
        if (e === this._tail) {
          return;
        }
        let {
          next: t,
          previous: a
        } = e;
        if (e === this._head) {
          t.previous = undefined;
          this._head = t;
        } else {
          t.previous = a;
          a.next = t;
        }
        e.next = undefined;
        e.previous = this._tail;
        this._tail.next = e;
        this._tail = e;
        this._state++;
      }
    }
    toJSON() {
      let e = [];
      this.forEach((n, t) => {
        e.push([t, n]);
      });
      return e;
    }
    fromJSON(e) {
      this.clear();
      for (let [n, t] of e) {
        this.set(n, t);
      }
    }
  }
  rqe.LinkedMap = bEe;
  class iqe extends bEe {
    constructor(e, n = 1) {
      super();
      this._limit = e;
      this._ratio = Math.min(Math.max(0, n), 1);
    }
    get limit() {
      return this._limit;
    }
    set limit(e) {
      this._limit = e;
      this.checkTrim();
    }
    get ratio() {
      return this._ratio;
    }
    set ratio(e) {
      this._ratio = Math.min(Math.max(0, e), 1);
      this.checkTrim();
    }
    get(e, n = Rs.AsNew) {
      return super.get(e, n);
    }
    peek(e) {
      return super.get(e, Rs.None);
    }
    set(e, n) {
      super.set(e, n, Rs.Last);
      this.checkTrim();
      return this;
    }
    checkTrim() {
      if (this.size > this._limit) {
        this.trimOld(Math.round(this._limit * this._ratio));
      }
    }
  }
  rqe.LRUCache = iqe;
});
