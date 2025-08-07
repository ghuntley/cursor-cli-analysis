var Hdn = he((Rdn, w9e) => {
  var My = pdn();
  var swe = Mdn();
  var {
    stringToBytes: $bt,
    tarHeaderChecksumMatches: Nbt,
    uint32SyncSafeToken: Gbt
  } = qdn();
  var Sdn = Udn();
  var yra = 4100;
  async function Lbt(e) {
    let n = await swe.fromStream(e);
    try {
      return await Awe(n);
    } finally {
      await n.close();
    }
  }
  async function zdn(e) {
    if (!(e instanceof Uint8Array) && !(e instanceof ArrayBuffer) && !Buffer.isBuffer(e)) {
      throw new TypeError(`Expected the \`input\` argument to be of type \`Uint8Array\` or \`Buffer\` or \`ArrayBuffer\`, got \`${typeof e}\``);
    }
    let n = e instanceof Buffer ? e : Buffer.from(e);
    if (!n || !(n.length > 1)) {
      return;
    }
    let t = swe.fromBuffer(n);
    return Awe(t);
  }
  function jb(e, n, t) {
    t = {
      offset: 0,
      ...t
    };
    for (let [a, r] of n.entries()) {
      if (t.mask) {
        if (r !== (t.mask[a] & e[a + t.offset])) {
          return false;
        }
      } else if (r !== e[a + t.offset]) {
        return false;
      }
    }
    return true;
  }
  async function Awe(e) {
    try {
      return Mbt(e);
    } catch (n) {
      if (!(n instanceof swe.EndOfStreamError)) {
        throw n;
      }
    }
  }
  async function Mbt(e) {
    let n = Buffer.alloc(4100);
    let t = 12;
    let a = (o, c) => jb(n, o, c);
    let r = (o, c) => a($bt(o), c);
    if (!e.fileInfo.size) {
      e.fileInfo.size = Number.MAX_SAFE_INTEGER;
    }
    await e.peekBuffer(n, {
      length: t,
      mayBeLess: true
    });
    if (a([66, 77])) {
      return {
        ext: "bmp",
        mime: "image/bmp"
      };
    }
    if (a([11, 119])) {
      return {
        ext: "ac3",
        mime: "audio/vnd.dolby.dd-raw"
      };
    }
    if (a([120, 1])) {
      return {
        ext: "dmg",
        mime: "application/x-apple-diskimage"
      };
    }
    if (a([77, 90])) {
      return {
        ext: "exe",
        mime: "application/x-msdownload"
      };
    }
    if (a([37, 33])) {
      await e.peekBuffer(n, {
        length: 24,
        mayBeLess: true
      });
      if (r("PS-Adobe-", {
        offset: 2
      }) && r(" EPSF-", {
        offset: 14
      })) {
        return {
          ext: "eps",
          mime: "application/eps"
        };
      }
      return {
        ext: "ps",
        mime: "application/postscript"
      };
    }
    if (a([31, 160]) || a([31, 157])) {
      return {
        ext: "Z",
        mime: "application/x-compress"
      };
    }
    if (a([255, 216, 255])) {
      return {
        ext: "jpg",
        mime: "image/jpeg"
      };
    }
    if (a([73, 73, 188])) {
      return {
        ext: "jxr",
        mime: "image/vnd.ms-photo"
      };
    }
    if (a([31, 139, 8])) {
      return {
        ext: "gz",
        mime: "application/gzip"
      };
    }
    if (a([66, 90, 104])) {
      return {
        ext: "bz2",
        mime: "application/x-bzip2"
      };
    }
    if (r("ID3")) {
      await e.ignore(6);
      let o = await e.readToken(Gbt);
      if (e.position + o > e.fileInfo.size) {
        return {
          ext: "mp3",
          mime: "audio/mpeg"
        };
      }
      await e.ignore(o);
      return Awe(e);
    }
    if (r("MP+")) {
      return {
        ext: "mpc",
        mime: "audio/x-musepack"
      };
    }
    if ((n[0] === 67 || n[0] === 70) && a([87, 83], {
      offset: 1
    })) {
      return {
        ext: "swf",
        mime: "application/x-shockwave-flash"
      };
    }
    if (a([71, 73, 70])) {
      return {
        ext: "gif",
        mime: "image/gif"
      };
    }
    if (r("FLIF")) {
      return {
        ext: "flif",
        mime: "image/flif"
      };
    }
    if (r("8BPS")) {
      return {
        ext: "psd",
        mime: "image/vnd.adobe.photoshop"
      };
    }
    if (r("WEBP", {
      offset: 8
    })) {
      return {
        ext: "webp",
        mime: "image/webp"
      };
    }
    if (r("MPCK")) {
      return {
        ext: "mpc",
        mime: "audio/x-musepack"
      };
    }
    if (r("FORM")) {
      return {
        ext: "aif",
        mime: "audio/aiff"
      };
    }
    if (r("icns", {
      offset: 0
    })) {
      return {
        ext: "icns",
        mime: "image/icns"
      };
    }
    if (a([80, 75, 3, 4])) {
      try {
        while (e.position + 30 < e.fileInfo.size) {
          await e.readBuffer(n, {
            length: 30
          });
          let o = {
            compressedSize: n.readUInt32LE(18),
            uncompressedSize: n.readUInt32LE(22),
            filenameLength: n.readUInt16LE(26),
            extraFieldLength: n.readUInt16LE(28)
          };
          o.filename = await e.readToken(new My.StringType(o.filenameLength, "utf-8"));
          await e.ignore(o.extraFieldLength);
          if (o.filename === "META-INF/mozilla.rsa") {
            return {
              ext: "xpi",
              mime: "application/x-xpinstall"
            };
          }
          if (o.filename.endsWith(".rels") || o.filename.endsWith(".xml")) {
            switch (o.filename.split("/")[0]) {
              case "_rels":
                break;
              case "word":
                return {
                  ext: "docx",
                  mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                };
              case "ppt":
                return {
                  ext: "pptx",
                  mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation"
                };
              case "xl":
                return {
                  ext: "xlsx",
                  mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                };
              default:
                break;
            }
          }
          if (o.filename.startsWith("xl/")) {
            return {
              ext: "xlsx",
              mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            };
          }
          if (o.filename.startsWith("3D/") && o.filename.endsWith(".model")) {
            return {
              ext: "3mf",
              mime: "model/3mf"
            };
          }
          if (o.filename === "mimetype" && o.compressedSize === o.uncompressedSize) {
            switch (await e.readToken(new My.StringType(o.compressedSize, "utf-8"))) {
              case "application/epub+zip":
                return {
                  ext: "epub",
                  mime: "application/epub+zip"
                };
              case "application/vnd.oasis.opendocument.text":
                return {
                  ext: "odt",
                  mime: "application/vnd.oasis.opendocument.text"
                };
              case "application/vnd.oasis.opendocument.spreadsheet":
                return {
                  ext: "ods",
                  mime: "application/vnd.oasis.opendocument.spreadsheet"
                };
              case "application/vnd.oasis.opendocument.presentation":
                return {
                  ext: "odp",
                  mime: "application/vnd.oasis.opendocument.presentation"
                };
              default:
            }
          }
          if (o.compressedSize === 0) {
            let c = -1;
            while (c < 0 && e.position < e.fileInfo.size) {
              await e.peekBuffer(n, {
                mayBeLess: true
              });
              c = n.indexOf("504B0304", 0, "hex");
              await e.ignore(c >= 0 ? c : n.length);
            }
          } else {
            await e.ignore(o.compressedSize);
          }
        }
      } catch (o) {
        if (!(o instanceof swe.EndOfStreamError)) {
          throw o;
        }
      }
      return {
        ext: "zip",
        mime: "application/zip"
      };
    }
    if (r("OggS")) {
      await e.ignore(28);
      let o = Buffer.alloc(8);
      await e.readBuffer(o);
      if (jb(o, [79, 112, 117, 115, 72, 101, 97, 100])) {
        return {
          ext: "opus",
          mime: "audio/opus"
        };
      }
      if (jb(o, [128, 116, 104, 101, 111, 114, 97])) {
        return {
          ext: "ogv",
          mime: "video/ogg"
        };
      }
      if (jb(o, [1, 118, 105, 100, 101, 111, 0])) {
        return {
          ext: "ogm",
          mime: "video/ogg"
        };
      }
      if (jb(o, [127, 70, 76, 65, 67])) {
        return {
          ext: "oga",
          mime: "audio/ogg"
        };
      }
      if (jb(o, [83, 112, 101, 101, 120, 32, 32])) {
        return {
          ext: "spx",
          mime: "audio/ogg"
        };
      }
      if (jb(o, [1, 118, 111, 114, 98, 105, 115])) {
        return {
          ext: "ogg",
          mime: "audio/ogg"
        };
      }
      return {
        ext: "ogx",
        mime: "application/ogg"
      };
    }
    if (a([80, 75]) && (n[2] === 3 || n[2] === 5 || n[2] === 7) && (n[3] === 4 || n[3] === 6 || n[3] === 8)) {
      return {
        ext: "zip",
        mime: "application/zip"
      };
    }
    if (r("ftyp", {
      offset: 4
    }) && (n[8] & 96) !== 0) {
      let o = n.toString("binary", 8, 12).replace("\0", " ").trim();
      switch (o) {
        case "avif":
          return {
            ext: "avif",
            mime: "image/avif"
          };
        case "mif1":
          return {
            ext: "heic",
            mime: "image/heif"
          };
        case "msf1":
          return {
            ext: "heic",
            mime: "image/heif-sequence"
          };
        case "heic":
        case "heix":
          return {
            ext: "heic",
            mime: "image/heic"
          };
        case "hevc":
        case "hevx":
          return {
            ext: "heic",
            mime: "image/heic-sequence"
          };
        case "qt":
          return {
            ext: "mov",
            mime: "video/quicktime"
          };
        case "M4V":
        case "M4VH":
        case "M4VP":
          return {
            ext: "m4v",
            mime: "video/x-m4v"
          };
        case "M4P":
          return {
            ext: "m4p",
            mime: "video/mp4"
          };
        case "M4B":
          return {
            ext: "m4b",
            mime: "audio/mp4"
          };
        case "M4A":
          return {
            ext: "m4a",
            mime: "audio/x-m4a"
          };
        case "F4V":
          return {
            ext: "f4v",
            mime: "video/mp4"
          };
        case "F4P":
          return {
            ext: "f4p",
            mime: "video/mp4"
          };
        case "F4A":
          return {
            ext: "f4a",
            mime: "audio/mp4"
          };
        case "F4B":
          return {
            ext: "f4b",
            mime: "audio/mp4"
          };
        case "crx":
          return {
            ext: "cr3",
            mime: "image/x-canon-cr3"
          };
        default:
          if (o.startsWith("3g")) {
            if (o.startsWith("3g2")) {
              return {
                ext: "3g2",
                mime: "video/3gpp2"
              };
            }
            return {
              ext: "3gp",
              mime: "video/3gpp"
            };
          }
          return {
            ext: "mp4",
            mime: "video/mp4"
          };
      }
    }
    if (r("MThd")) {
      return {
        ext: "mid",
        mime: "audio/midi"
      };
    }
    if (r("wOFF") && (a([0, 1, 0, 0], {
      offset: 4
    }) || r("OTTO", {
      offset: 4
    }))) {
      return {
        ext: "woff",
        mime: "font/woff"
      };
    }
    if (r("wOF2") && (a([0, 1, 0, 0], {
      offset: 4
    }) || r("OTTO", {
      offset: 4
    }))) {
      return {
        ext: "woff2",
        mime: "font/woff2"
      };
    }
    if (a([212, 195, 178, 161]) || a([161, 178, 195, 212])) {
      return {
        ext: "pcap",
        mime: "application/vnd.tcpdump.pcap"
      };
    }
    if (r("DSD ")) {
      return {
        ext: "dsf",
        mime: "audio/x-dsf"
      };
    }
    if (r("LZIP")) {
      return {
        ext: "lz",
        mime: "application/x-lzip"
      };
    }
    if (r("fLaC")) {
      return {
        ext: "flac",
        mime: "audio/x-flac"
      };
    }
    if (a([66, 80, 71, 251])) {
      return {
        ext: "bpg",
        mime: "image/bpg"
      };
    }
    if (r("wvpk")) {
      return {
        ext: "wv",
        mime: "audio/wavpack"
      };
    }
    if (r("%PDF")) {
      await e.ignore(1350);
      let o = 10485760;
      let c = Buffer.alloc(Math.min(o, e.fileInfo.size));
      await e.readBuffer(c, {
        mayBeLess: true
      });
      if (c.includes(Buffer.from("AIPrivateData"))) {
        return {
          ext: "ai",
          mime: "application/postscript"
        };
      }
      return {
        ext: "pdf",
        mime: "application/pdf"
      };
    }
    if (a([0, 97, 115, 109])) {
      return {
        ext: "wasm",
        mime: "application/wasm"
      };
    }
    if (a([73, 73, 42, 0])) {
      if (r("CR", {
        offset: 8
      })) {
        return {
          ext: "cr2",
          mime: "image/x-canon-cr2"
        };
      }
      if (a([28, 0, 254, 0], {
        offset: 8
      }) || a([31, 0, 11, 0], {
        offset: 8
      })) {
        return {
          ext: "nef",
          mime: "image/x-nikon-nef"
        };
      }
      if (a([8, 0, 0, 0], {
        offset: 4
      }) && (a([45, 0, 254, 0], {
        offset: 8
      }) || a([39, 0, 254, 0], {
        offset: 8
      }))) {
        return {
          ext: "dng",
          mime: "image/x-adobe-dng"
        };
      }
      n = Buffer.alloc(24);
      await e.peekBuffer(n);
      if ((a([16, 251, 134, 1], {
        offset: 4
      }) || a([8, 0, 0, 0], {
        offset: 4
      })) && a([0, 254, 0, 4, 0, 1, 0, 0, 0, 1, 0, 0, 0, 3, 1], {
        offset: 9
      })) {
        return {
          ext: "arw",
          mime: "image/x-sony-arw"
        };
      }
      return {
        ext: "tif",
        mime: "image/tiff"
      };
    }
    if (a([77, 77, 0, 42])) {
      return {
        ext: "tif",
        mime: "image/tiff"
      };
    }
    if (r("MAC ")) {
      return {
        ext: "ape",
        mime: "audio/ape"
      };
    }
    if (a([26, 69, 223, 163])) {
      async function o() {
        let p = await e.peekNumber(My.UINT8);
        let g = 128;
        let b = 0;
        while ((p & g) === 0 && g !== 0) {
          ++b;
          g >>= 1;
        }
        let f = Buffer.alloc(b + 1);
        await e.readBuffer(f);
        return f;
      }
      async function c() {
        let p = await o();
        let g = await o();
        g[0] ^= 128 >> g.length - 1;
        let b = Math.min(6, g.length);
        return {
          id: p.readUIntBE(0, p.length),
          len: g.readUIntBE(g.length - b, b)
        };
      }
      async function s(p, g) {
        while (g > 0) {
          let b = await c();
          if (b.id === 17026) {
            return e.readToken(new My.StringType(b.len, "utf-8"));
          }
          await e.ignore(b.len);
          --g;
        }
      }
      let A = await c();
      switch (await s(1, A.len)) {
        case "webm":
          return {
            ext: "webm",
            mime: "video/webm"
          };
        case "matroska":
          return {
            ext: "mkv",
            mime: "video/x-matroska"
          };
        default:
          return;
      }
    }
    if (a([82, 73, 70, 70])) {
      if (a([65, 86, 73], {
        offset: 8
      })) {
        return {
          ext: "avi",
          mime: "video/vnd.avi"
        };
      }
      if (a([87, 65, 86, 69], {
        offset: 8
      })) {
        return {
          ext: "wav",
          mime: "audio/vnd.wave"
        };
      }
      if (a([81, 76, 67, 77], {
        offset: 8
      })) {
        return {
          ext: "qcp",
          mime: "audio/qcelp"
        };
      }
    }
    if (r("SQLi")) {
      return {
        ext: "sqlite",
        mime: "application/x-sqlite3"
      };
    }
    if (a([78, 69, 83, 26])) {
      return {
        ext: "nes",
        mime: "application/x-nintendo-nes-rom"
      };
    }
    if (r("Cr24")) {
      return {
        ext: "crx",
        mime: "application/x-google-chrome-extension"
      };
    }
    if (r("MSCF") || r("ISc(")) {
      return {
        ext: "cab",
        mime: "application/vnd.ms-cab-compressed"
      };
    }
    if (a([237, 171, 238, 219])) {
      return {
        ext: "rpm",
        mime: "application/x-rpm"
      };
    }
    if (a([197, 208, 211, 198])) {
      return {
        ext: "eps",
        mime: "application/eps"
      };
    }
    if (a([40, 181, 47, 253])) {
      return {
        ext: "zst",
        mime: "application/zstd"
      };
    }
    if (a([79, 84, 84, 79, 0])) {
      return {
        ext: "otf",
        mime: "font/otf"
      };
    }
    if (r("#!AMR")) {
      return {
        ext: "amr",
        mime: "audio/amr"
      };
    }
    if (r("{\\rtf")) {
      return {
        ext: "rtf",
        mime: "application/rtf"
      };
    }
    if (a([70, 76, 86, 1])) {
      return {
        ext: "flv",
        mime: "video/x-flv"
      };
    }
    if (r("IMPM")) {
      return {
        ext: "it",
        mime: "audio/x-it"
      };
    }
    if (r("-lh0-", {
      offset: 2
    }) || r("-lh1-", {
      offset: 2
    }) || r("-lh2-", {
      offset: 2
    }) || r("-lh3-", {
      offset: 2
    }) || r("-lh4-", {
      offset: 2
    }) || r("-lh5-", {
      offset: 2
    }) || r("-lh6-", {
      offset: 2
    }) || r("-lh7-", {
      offset: 2
    }) || r("-lzs-", {
      offset: 2
    }) || r("-lz4-", {
      offset: 2
    }) || r("-lz5-", {
      offset: 2
    }) || r("-lhd-", {
      offset: 2
    })) {
      return {
        ext: "lzh",
        mime: "application/x-lzh-compressed"
      };
    }
    if (a([0, 0, 1, 186])) {
      if (a([33], {
        offset: 4,
        mask: [241]
      })) {
        return {
          ext: "mpg",
          mime: "video/MP1S"
        };
      }
      if (a([68], {
        offset: 4,
        mask: [196]
      })) {
        return {
          ext: "mpg",
          mime: "video/MP2P"
        };
      }
    }
    if (r("ITSF")) {
      return {
        ext: "chm",
        mime: "application/vnd.ms-htmlhelp"
      };
    }
    if (a([253, 55, 122, 88, 90, 0])) {
      return {
        ext: "xz",
        mime: "application/x-xz"
      };
    }
    if (r("<?xml ")) {
      return {
        ext: "xml",
        mime: "application/xml"
      };
    }
    if (a([55, 122, 188, 175, 39, 28])) {
      return {
        ext: "7z",
        mime: "application/x-7z-compressed"
      };
    }
    if (a([82, 97, 114, 33, 26, 7]) && (n[6] === 0 || n[6] === 1)) {
      return {
        ext: "rar",
        mime: "application/x-rar-compressed"
      };
    }
    if (r("solid ")) {
      return {
        ext: "stl",
        mime: "model/stl"
      };
    }
    if (r("BLENDER")) {
      return {
        ext: "blend",
        mime: "application/x-blender"
      };
    }
    if (r("!<arch>")) {
      await e.ignore(8);
      if ((await e.readToken(new My.StringType(13, "ascii"))) === "debian-binary") {
        return {
          ext: "deb",
          mime: "application/x-deb"
        };
      }
      return {
        ext: "ar",
        mime: "application/x-unix-archive"
      };
    }
    if (a([137, 80, 78, 71, 13, 10, 26, 10])) {
      await e.ignore(8);
      async function o() {
        return {
          length: await e.readToken(My.INT32_BE),
          type: await e.readToken(new My.StringType(4, "binary"))
        };
      }
      do {
        let c = await o();
        if (c.length < 0) {
          return;
        }
        switch (c.type) {
          case "IDAT":
            return {
              ext: "png",
              mime: "image/png"
            };
          case "acTL":
            return {
              ext: "apng",
              mime: "image/apng"
            };
          default:
            await e.ignore(c.length + 4);
        }
      } while (e.position + 8 < e.fileInfo.size);
      return {
        ext: "png",
        mime: "image/png"
      };
    }
    if (a([65, 82, 82, 79, 87, 49, 0, 0])) {
      return {
        ext: "arrow",
        mime: "application/x-apache-arrow"
      };
    }
    if (a([103, 108, 84, 70, 2, 0, 0, 0])) {
      return {
        ext: "glb",
        mime: "model/gltf-binary"
      };
    }
    if (a([102, 114, 101, 101], {
      offset: 4
    }) || a([109, 100, 97, 116], {
      offset: 4
    }) || a([109, 111, 111, 118], {
      offset: 4
    }) || a([119, 105, 100, 101], {
      offset: 4
    })) {
      return {
        ext: "mov",
        mime: "video/quicktime"
      };
    }
    if (a([73, 73, 82, 79, 8, 0, 0, 0, 24])) {
      return {
        ext: "orf",
        mime: "image/x-olympus-orf"
      };
    }
    if (r("gimp xcf ")) {
      return {
        ext: "xcf",
        mime: "image/x-xcf"
      };
    }
    if (a([73, 73, 85, 0, 24, 0, 0, 0, 136, 231, 116, 216])) {
      return {
        ext: "rw2",
        mime: "image/x-panasonic-rw2"
      };
    }
    if (a([48, 38, 178, 117, 142, 102, 207, 17, 166, 217])) {
      async function o() {
        let c = Buffer.alloc(16);
        await e.readBuffer(c);
        return {
          id: c,
          size: Number(await e.readToken(My.UINT64_LE))
        };
      }
      await e.ignore(30);
      while (e.position + 24 < e.fileInfo.size) {
        let c = await o();
        let s = c.size - 24;
        if (jb(c.id, [145, 7, 220, 183, 183, 169, 207, 17, 142, 230, 0, 192, 12, 32, 83, 101])) {
          let A = Buffer.alloc(16);
          s -= await e.readBuffer(A);
          if (jb(A, [64, 158, 105, 248, 77, 91, 207, 17, 168, 253, 0, 128, 95, 92, 68, 43])) {
            return {
              ext: "asf",
              mime: "audio/x-ms-asf"
            };
          }
          if (jb(A, [192, 239, 25, 188, 77, 91, 207, 17, 168, 253, 0, 128, 95, 92, 68, 43])) {
            return {
              ext: "asf",
              mime: "video/x-ms-asf"
            };
          }
          break;
        }
        await e.ignore(s);
      }
      return {
        ext: "asf",
        mime: "application/vnd.ms-asf"
      };
    }
    if (a([171, 75, 84, 88, 32, 49, 49, 187, 13, 10, 26, 10])) {
      return {
        ext: "ktx",
        mime: "image/ktx"
      };
    }
    if ((a([126, 16, 4]) || a([126, 24, 4])) && a([48, 77, 73, 69], {
      offset: 4
    })) {
      return {
        ext: "mie",
        mime: "application/x-mie"
      };
    }
    if (a([39, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], {
      offset: 2
    })) {
      return {
        ext: "shp",
        mime: "application/x-esri-shape"
      };
    }
    if (a([0, 0, 0, 12, 106, 80, 32, 32, 13, 10, 135, 10])) {
      await e.ignore(20);
      switch (await e.readToken(new My.StringType(4, "ascii"))) {
        case "jp2 ":
          return {
            ext: "jp2",
            mime: "image/jp2"
          };
        case "jpx ":
          return {
            ext: "jpx",
            mime: "image/jpx"
          };
        case "jpm ":
          return {
            ext: "jpm",
            mime: "image/jpm"
          };
        case "mjp2":
          return {
            ext: "mj2",
            mime: "image/mj2"
          };
        default:
          return;
      }
    }
    if (a([255, 10]) || a([0, 0, 0, 12, 74, 88, 76, 32, 13, 10, 135, 10])) {
      return {
        ext: "jxl",
        mime: "image/jxl"
      };
    }
    if (a([0, 0, 1, 186]) || a([0, 0, 1, 179])) {
      return {
        ext: "mpg",
        mime: "video/mpeg"
      };
    }
    if (a([0, 1, 0, 0, 0])) {
      return {
        ext: "ttf",
        mime: "font/ttf"
      };
    }
    if (a([0, 0, 1, 0])) {
      return {
        ext: "ico",
        mime: "image/x-icon"
      };
    }
    if (a([0, 0, 2, 0])) {
      return {
        ext: "cur",
        mime: "image/x-icon"
      };
    }
    if (a([208, 207, 17, 224, 161, 177, 26, 225])) {
      return {
        ext: "cfb",
        mime: "application/x-cfb"
      };
    }
    await e.peekBuffer(n, {
      length: Math.min(256, e.fileInfo.size),
      mayBeLess: true
    });
    if (r("BEGIN:")) {
      if (r("VCARD", {
        offset: 6
      })) {
        return {
          ext: "vcf",
          mime: "text/vcard"
        };
      }
      if (r("VCALENDAR", {
        offset: 6
      })) {
        return {
          ext: "ics",
          mime: "text/calendar"
        };
      }
    }
    if (r("FUJIFILMCCD-RAW")) {
      return {
        ext: "raf",
        mime: "image/x-fujifilm-raf"
      };
    }
    if (r("Extended Module:")) {
      return {
        ext: "xm",
        mime: "audio/x-xm"
      };
    }
    if (r("Creative Voice File")) {
      return {
        ext: "voc",
        mime: "audio/x-voc"
      };
    }
    if (a([4, 0, 0, 0]) && n.length >= 16) {
      let o = n.readUInt32LE(12);
      if (o > 12 && n.length >= o + 16) {
        try {
          let c = n.slice(16, o + 16).toString();
          if (JSON.parse(c).files) {
            return {
              ext: "asar",
              mime: "application/x-asar"
            };
          }
        } catch (c) {}
      }
    }
    if (a([6, 14, 43, 52, 2, 5, 1, 1, 13, 1, 2, 1, 1, 2])) {
      return {
        ext: "mxf",
        mime: "application/mxf"
      };
    }
    if (r("SCRM", {
      offset: 44
    })) {
      return {
        ext: "s3m",
        mime: "audio/x-s3m"
      };
    }
    if (a([71], {
      offset: 4
    }) && (a([71], {
      offset: 192
    }) || a([71], {
      offset: 196
    }))) {
      return {
        ext: "mts",
        mime: "video/mp2t"
      };
    }
    if (a([66, 79, 79, 75, 77, 79, 66, 73], {
      offset: 60
    })) {
      return {
        ext: "mobi",
        mime: "application/x-mobipocket-ebook"
      };
    }
    if (a([68, 73, 67, 77], {
      offset: 128
    })) {
      return {
        ext: "dcm",
        mime: "application/dicom"
      };
    }
    if (a([76, 0, 0, 0, 1, 20, 2, 0, 0, 0, 0, 0, 192, 0, 0, 0, 0, 0, 0, 70])) {
      return {
        ext: "lnk",
        mime: "application/x.ms.shortcut"
      };
    }
    if (a([98, 111, 111, 107, 0, 0, 0, 0, 109, 97, 114, 107, 0, 0, 0, 0])) {
      return {
        ext: "alias",
        mime: "application/x.apple.alias"
      };
    }
    if (a([76, 80], {
      offset: 34
    }) && (a([0, 0, 1], {
      offset: 8
    }) || a([1, 0, 2], {
      offset: 8
    }) || a([2, 0, 2], {
      offset: 8
    }))) {
      return {
        ext: "eot",
        mime: "application/vnd.ms-fontobject"
      };
    }
    if (a([6, 6, 237, 245, 216, 29, 70, 229, 189, 49, 239, 231, 254, 116, 183, 29])) {
      return {
        ext: "indd",
        mime: "application/x-indesign"
      };
    }
    await e.peekBuffer(n, {
      length: Math.min(512, e.fileInfo.size),
      mayBeLess: true
    });
    if (Nbt(n)) {
      return {
        ext: "tar",
        mime: "application/x-tar"
      };
    }
    if (a([255, 254, 255, 14, 83, 0, 107, 0, 101, 0, 116, 0, 99, 0, 104, 0, 85, 0, 112, 0, 32, 0, 77, 0, 111, 0, 100, 0, 101, 0, 108, 0])) {
      return {
        ext: "skp",
        mime: "application/vnd.sketchup.skp"
      };
    }
    if (r("-----BEGIN PGP MESSAGE-----")) {
      return {
        ext: "pgp",
        mime: "application/pgp-encrypted"
      };
    }
    if (n.length >= 2 && a([255, 224], {
      offset: 0,
      mask: [255, 224]
    })) {
      if (a([16], {
        offset: 1,
        mask: [22]
      })) {
        if (a([8], {
          offset: 1,
          mask: [8]
        })) {
          return {
            ext: "aac",
            mime: "audio/aac"
          };
        }
        return {
          ext: "aac",
          mime: "audio/aac"
        };
      }
      if (a([2], {
        offset: 1,
        mask: [6]
      })) {
        return {
          ext: "mp3",
          mime: "audio/mpeg"
        };
      }
      if (a([4], {
        offset: 1,
        mask: [6]
      })) {
        return {
          ext: "mp2",
          mime: "audio/mpeg"
        };
      }
      if (a([6], {
        offset: 1,
        mask: [6]
      })) {
        return {
          ext: "mp1",
          mime: "audio/mpeg"
        };
      }
    }
  }
  var qbt = readableStream => new Promise((resolve, reject) => {
    let stream = eval("require")("stream");
    readableStream.on("error", reject);
    readableStream.once("readable", async () => {
      let e = new stream.PassThrough();
      let n;
      if (stream.pipeline) {
        n = stream.pipeline(readableStream, e, () => {});
      } else {
        n = readableStream.pipe(e);
      }
      let t = readableStream.read(4100) || readableStream.read() || Buffer.alloc(0);
      try {
        let a = await zdn(t);
        e.fileType = a;
      } catch (a) {
        reject(a);
      }
      resolve(n);
    });
  });
  var y9e = {
    fromStream: Lbt,
    fromTokenizer: Awe,
    fromBuffer: zdn,
    stream: qbt
  };
  Object.defineProperty(y9e, "extensions", {
    get() {
      return new Set(Sdn.extensions);
    }
  });
  Object.defineProperty(y9e, "mimeTypes", {
    get() {
      return new Set(Sdn.mimeTypes);
    }
  });
  w9e.exports = y9e;
});
