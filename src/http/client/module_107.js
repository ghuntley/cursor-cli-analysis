var z5e = he((qSt, S5e) => {
  var {
    wellknownHeaderNames: j5e,
    headerNameLowerCasedRecord: _jn
  } = gde();
  class w5 {
    value = null;
    left = null;
    middle = null;
    right = null;
    code;
    constructor(e, n, t) {
      if (t === undefined || t >= e.length) {
        throw new TypeError("Unreachable");
      }
      if ((this.code = e.charCodeAt(t)) > 127) {
        throw new TypeError("key must be ascii string");
      }
      if (e.length !== ++t) {
        this.middle = new w5(e, n, t);
      } else {
        this.value = n;
      }
    }
    add(e, n) {
      let t = e.length;
      if (t === 0) {
        throw new TypeError("Unreachable");
      }
      let a = 0;
      let r = this;
      while (true) {
        let o = e.charCodeAt(a);
        if (o > 127) {
          throw new TypeError("key must be ascii string");
        }
        if (r.code === o) {
          if (t === ++a) {
            r.value = n;
            break;
          } else if (r.middle !== null) {
            r = r.middle;
          } else {
            r.middle = new w5(e, n, a);
            break;
          }
        } else if (r.code < o) {
          if (r.left !== null) {
            r = r.left;
          } else {
            r.left = new w5(e, n, a);
            break;
          }
        } else if (r.right !== null) {
          r = r.right;
        } else {
          r.right = new w5(e, n, a);
          break;
        }
      }
    }
    search(e) {
      let n = e.length;
      let t = 0;
      let a = this;
      while (a !== null && t < n) {
        let r = e[t];
        if (r <= 90 && r >= 65) {
          r |= 32;
        }
        while (a !== null) {
          if (r === a.code) {
            if (n === ++t) {
              return a;
            }
            a = a.middle;
            break;
          }
          a = a.code < r ? a.left : a.right;
        }
      }
      return null;
    }
  }
  class z0e {
    node = null;
    insert(e, n) {
      if (this.node === null) {
        this.node = new w5(e, n, 0);
      } else {
        this.node.add(e, n);
      }
    }
    lookup(e) {
      return this.node?.search(e)?.value ?? null;
    }
  }
  var U5e = new z0e();
  for (let e = 0; e < j5e.length; ++e) {
    let n = _jn[j5e[e]];
    U5e.insert(n, n);
  }
  S5e.exports = {
    TernarySearchTree: z0e,
    tree: U5e
  };
});
