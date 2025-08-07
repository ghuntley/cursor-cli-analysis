var ntn = he((MKt, etn) => {
  var {
    tokenChars: tnt
  } = mT();
  function ant(e) {
    let n = new Set();
    let t = -1;
    let a = -1;
    let r = 0;
    for (r; r < e.length; r++) {
      let c = e.charCodeAt(r);
      if (a === -1 && tnt[c] === 1) {
        if (t === -1) {
          t = r;
        }
      } else if (r !== 0 && (c === 32 || c === 9)) {
        if (a === -1 && t !== -1) {
          a = r;
        }
      } else if (c === 44) {
        if (t === -1) {
          throw new SyntaxError(`Unexpected character at index ${r}`);
        }
        if (a === -1) {
          a = r;
        }
        let s = e.slice(t, a);
        if (n.has(s)) {
          throw new SyntaxError(`The "${s}" subprotocol is duplicated`);
        }
        n.add(s);
        t = a = -1;
      } else {
        throw new SyntaxError(`Unexpected character at index ${r}`);
      }
    }
    if (t === -1 || a !== -1) {
      throw new SyntaxError("Unexpected end of input");
    }
    let o = e.slice(t, r);
    if (n.has(o)) {
      throw new SyntaxError(`The "${o}" subprotocol is duplicated`);
    }
    n.add(o);
    return n;
  }
  etn.exports = {
    parse: ant
  };
});
