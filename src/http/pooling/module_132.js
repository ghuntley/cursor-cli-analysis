var $Ie = he((szt, _Ze) => {
  class FIe {
    constructor() {
      this.bottom = 0;
      this.top = 0;
      this.list = new Array(2048).fill(undefined);
      this.next = null;
    }
    isEmpty() {
      return this.top === this.bottom;
    }
    isFull() {
      return (this.top + 1 & 2047) === this.bottom;
    }
    push(e) {
      this.list[this.top] = e;
      this.top = this.top + 1 & 2047;
    }
    shift() {
      let e = this.list[this.bottom];
      if (e === undefined) {
        return null;
      }
      this.list[this.bottom] = undefined;
      this.bottom = this.bottom + 1 & 2047;
      return e;
    }
  }
  _Ze.exports = class e {
    constructor() {
      this.head = this.tail = new FIe();
    }
    isEmpty() {
      return this.head.isEmpty();
    }
    push(n) {
      if (this.head.isFull()) {
        this.head = this.head.next = new FIe();
      }
      this.head.push(n);
    }
    shift() {
      let n = this.tail;
      let t = n.shift();
      if (n.isEmpty() && n.next !== null) {
        this.tail = n.next;
        n.next = null;
      }
      return t;
    }
  };
});
