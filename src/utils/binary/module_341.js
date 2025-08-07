var pdn = he(cdn => {
  Object.defineProperty(cdn, "__esModule", {
    value: true
  });
  cdn.AnsiStringType = cdn.StringType = cdn.BufferType = cdn.Uint8ArrayType = cdn.IgnoreType = cdn.Float80_LE = cdn.Float80_BE = cdn.Float64_LE = cdn.Float64_BE = cdn.Float32_LE = cdn.Float32_BE = cdn.Float16_LE = cdn.Float16_BE = cdn.INT64_BE = cdn.UINT64_BE = cdn.INT64_LE = cdn.UINT64_LE = cdn.INT32_LE = cdn.INT32_BE = cdn.INT24_BE = cdn.INT24_LE = cdn.INT16_LE = cdn.INT16_BE = cdn.INT8 = cdn.UINT32_BE = cdn.UINT32_LE = cdn.UINT24_BE = cdn.UINT24_LE = cdn.UINT16_BE = cdn.UINT16_LE = cdn.UINT8 = undefined;
  var YC = tdn();
  function Ta(e) {
    return new DataView(e.buffer, e.byteOffset);
  }
  cdn.UINT8 = {
    len: 1,
    get(e, n) {
      return Ta(e).getUint8(n);
    },
    put(e, n, t) {
      Ta(e).setUint8(n, t);
      return n + 1;
    }
  };
  cdn.UINT16_LE = {
    len: 2,
    get(e, n) {
      return Ta(e).getUint16(n, true);
    },
    put(e, n, t) {
      Ta(e).setUint16(n, t, true);
      return n + 2;
    }
  };
  cdn.UINT16_BE = {
    len: 2,
    get(e, n) {
      return Ta(e).getUint16(n);
    },
    put(e, n, t) {
      Ta(e).setUint16(n, t);
      return n + 2;
    }
  };
  cdn.UINT24_LE = {
    len: 3,
    get(e, n) {
      let t = Ta(e);
      return t.getUint8(n) + (t.getUint16(n + 1, true) << 8);
    },
    put(e, n, t) {
      let a = Ta(e);
      a.setUint8(n, t & 255);
      a.setUint16(n + 1, t >> 8, true);
      return n + 3;
    }
  };
  cdn.UINT24_BE = {
    len: 3,
    get(e, n) {
      let t = Ta(e);
      return (t.getUint16(n) << 8) + t.getUint8(n + 2);
    },
    put(e, n, t) {
      let a = Ta(e);
      a.setUint16(n, t >> 8);
      a.setUint8(n + 2, t & 255);
      return n + 3;
    }
  };
  cdn.UINT32_LE = {
    len: 4,
    get(e, n) {
      return Ta(e).getUint32(n, true);
    },
    put(e, n, t) {
      Ta(e).setUint32(n, t, true);
      return n + 4;
    }
  };
  cdn.UINT32_BE = {
    len: 4,
    get(e, n) {
      return Ta(e).getUint32(n);
    },
    put(e, n, t) {
      Ta(e).setUint32(n, t);
      return n + 4;
    }
  };
  cdn.INT8 = {
    len: 1,
    get(e, n) {
      return Ta(e).getInt8(n);
    },
    put(e, n, t) {
      Ta(e).setInt8(n, t);
      return n + 1;
    }
  };
  cdn.INT16_BE = {
    len: 2,
    get(e, n) {
      return Ta(e).getInt16(n);
    },
    put(e, n, t) {
      Ta(e).setInt16(n, t);
      return n + 2;
    }
  };
  cdn.INT16_LE = {
    len: 2,
    get(e, n) {
      return Ta(e).getInt16(n, true);
    },
    put(e, n, t) {
      Ta(e).setInt16(n, t, true);
      return n + 2;
    }
  };
  cdn.INT24_LE = {
    len: 3,
    get(e, n) {
      let t = cdn.UINT24_LE.get(e, n);
      if (t > 8388607) {
        return t - 16777216;
      } else {
        return t;
      }
    },
    put(e, n, t) {
      let a = Ta(e);
      a.setUint8(n, t & 255);
      a.setUint16(n + 1, t >> 8, true);
      return n + 3;
    }
  };
  cdn.INT24_BE = {
    len: 3,
    get(e, n) {
      let t = cdn.UINT24_BE.get(e, n);
      if (t > 8388607) {
        return t - 16777216;
      } else {
        return t;
      }
    },
    put(e, n, t) {
      let a = Ta(e);
      a.setUint16(n, t >> 8);
      a.setUint8(n + 2, t & 255);
      return n + 3;
    }
  };
  cdn.INT32_BE = {
    len: 4,
    get(e, n) {
      return Ta(e).getInt32(n);
    },
    put(e, n, t) {
      Ta(e).setInt32(n, t);
      return n + 4;
    }
  };
  cdn.INT32_LE = {
    len: 4,
    get(e, n) {
      return Ta(e).getInt32(n, true);
    },
    put(e, n, t) {
      Ta(e).setInt32(n, t, true);
      return n + 4;
    }
  };
  cdn.UINT64_LE = {
    len: 8,
    get(e, n) {
      return Ta(e).getBigUint64(n, true);
    },
    put(e, n, t) {
      Ta(e).setBigUint64(n, t, true);
      return n + 8;
    }
  };
  cdn.INT64_LE = {
    len: 8,
    get(e, n) {
      return Ta(e).getBigInt64(n, true);
    },
    put(e, n, t) {
      Ta(e).setBigInt64(n, t, true);
      return n + 8;
    }
  };
  cdn.UINT64_BE = {
    len: 8,
    get(e, n) {
      return Ta(e).getBigUint64(n);
    },
    put(e, n, t) {
      Ta(e).setBigUint64(n, t);
      return n + 8;
    }
  };
  cdn.INT64_BE = {
    len: 8,
    get(e, n) {
      return Ta(e).getBigInt64(n);
    },
    put(e, n, t) {
      Ta(e).setBigInt64(n, t);
      return n + 8;
    }
  };
  cdn.Float16_BE = {
    len: 2,
    get(e, n) {
      return YC.read(e, n, false, 10, this.len);
    },
    put(e, n, t) {
      YC.write(e, t, n, false, 10, this.len);
      return n + this.len;
    }
  };
  cdn.Float16_LE = {
    len: 2,
    get(e, n) {
      return YC.read(e, n, true, 10, this.len);
    },
    put(e, n, t) {
      YC.write(e, t, n, true, 10, this.len);
      return n + this.len;
    }
  };
  cdn.Float32_BE = {
    len: 4,
    get(e, n) {
      return Ta(e).getFloat32(n);
    },
    put(e, n, t) {
      Ta(e).setFloat32(n, t);
      return n + 4;
    }
  };
  cdn.Float32_LE = {
    len: 4,
    get(e, n) {
      return Ta(e).getFloat32(n, true);
    },
    put(e, n, t) {
      Ta(e).setFloat32(n, t, true);
      return n + 4;
    }
  };
  cdn.Float64_BE = {
    len: 8,
    get(e, n) {
      return Ta(e).getFloat64(n);
    },
    put(e, n, t) {
      Ta(e).setFloat64(n, t);
      return n + 8;
    }
  };
  cdn.Float64_LE = {
    len: 8,
    get(e, n) {
      return Ta(e).getFloat64(n, true);
    },
    put(e, n, t) {
      Ta(e).setFloat64(n, t, true);
      return n + 8;
    }
  };
  cdn.Float80_BE = {
    len: 10,
    get(e, n) {
      return YC.read(e, n, false, 63, this.len);
    },
    put(e, n, t) {
      YC.write(e, t, n, false, 63, this.len);
      return n + this.len;
    }
  };
  cdn.Float80_LE = {
    len: 10,
    get(e, n) {
      return YC.read(e, n, true, 63, this.len);
    },
    put(e, n, t) {
      YC.write(e, t, n, true, 63, this.len);
      return n + this.len;
    }
  };
  class adn {
    constructor(e) {
      this.len = e;
    }
    get(e, n) {}
  }
  cdn.IgnoreType = adn;
  class idn {
    constructor(e) {
      this.len = e;
    }
    get(e, n) {
      return e.subarray(n, n + this.len);
    }
  }
  cdn.Uint8ArrayType = idn;
  class rdn {
    constructor(e) {
      this.len = e;
    }
    get(e, n) {
      return Buffer.from(e.subarray(n, n + this.len));
    }
  }
  cdn.BufferType = rdn;
  class odn {
    constructor(e, n) {
      this.len = e;
      this.encoding = n;
    }
    get(e, n) {
      return Buffer.from(e).toString(this.encoding, n, n + this.len);
    }
  }
  cdn.StringType = odn;
  class HC {
    constructor(e) {
      this.len = e;
    }
    static decode(e, n, t) {
      let a = "";
      for (let r = n; r < t; ++r) {
        a += HC.codePointToString(HC.singleByteDecoder(e[r]));
      }
      return a;
    }
    static inRange(e, n, t) {
      return n <= e && e <= t;
    }
    static codePointToString(e) {
      if (e <= 65535) {
        return String.fromCharCode(e);
      } else {
        e -= 65536;
        return String.fromCharCode((e >> 10) + 55296, (e & 1023) + 56320);
      }
    }
    static singleByteDecoder(e) {
      if (HC.inRange(e, 0, 127)) {
        return e;
      }
      let n = HC.windows1252[e - 128];
      if (n === null) {
        throw Error("invaliding encoding");
      }
      return n;
    }
    get(e, n = 0) {
      return HC.decode(e, n, n + this.len);
    }
  }
  cdn.AnsiStringType = HC;
  HC.windows1252 = [8364, 129, 8218, 402, 8222, 8230, 8224, 8225, 710, 8240, 352, 8249, 338, 141, 381, 143, 144, 8216, 8217, 8220, 8221, 8226, 8211, 8212, 732, 8482, 353, 8250, 339, 157, 382, 376, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255];
});
