import { BrowserStream } from '../streams/browser-stream.js';
import { NodeStream } from '../streams/node-stream.js';
import { ExifParser } from '../exif/parser.js';

// Global evaluation helper
function getGlobalThis() {
  return (0, eval)("this");
}

// Base converter class for number systems
class BaseConverter {
  constructor(sourceAlphabet, destAlphabet) {
    if (!sourceAlphabet || !destAlphabet || !sourceAlphabet.length || !destAlphabet.length) {
      throw new Error("Bad alphabet");
    }
    this.srcAlphabet = sourceAlphabet;
    this.dstAlphabet = destAlphabet;
  }

  convert(input) {
    const digits = {};
    const srcLength = this.srcAlphabet.length;
    const dstLength = this.dstAlphabet.length;
    let inputLength = input.length;
    let result = typeof input === "string" ? "" : [];

    if (!this.isValid(input)) {
      throw new Error(`Number "${input}" contains of non-alphabetic digits (${this.srcAlphabet})`);
    }

    if (this.srcAlphabet === this.dstAlphabet) {
      return input;
    }

    for (let i = 0; i < inputLength; i++) {
      digits[i] = this.srcAlphabet.indexOf(input[i]);
    }

    let temp, remainder;
    do {
      temp = 0;
      remainder = 0;
      for (let i = 0; i < inputLength; i++) {
        temp = temp * srcLength + digits[i];
        if (temp >= dstLength) {
          digits[remainder++] = parseInt(temp / dstLength, 10);
          temp = temp % dstLength;
        } else if (remainder > 0) {
          digits[remainder++] = 0;
        }
      }
      inputLength = remainder;
      result = this.dstAlphabet.slice(temp, temp + 1).concat(result);
    } while (remainder !== 0);

    return result;
  }

  isValid(input) {
    for (let i = 0; i < input.length; ++i) {
      if (this.srcAlphabet.indexOf(input[i]) === -1) {
        return false;
      }
    }
    return true;
  }
}

// Base conversion utility
function createBaseConverter(sourceAlphabet, destAlphabet) {
  const converter = new BaseConverter(sourceAlphabet, destAlphabet);
  return function (input) {
    return converter.convert(input);
  };
}

createBaseConverter.BIN = "01";
createBaseConverter.OCT = "01234567";
createBaseConverter.DEC = "0123456789";
createBaseConverter.HEX = "0123456789abcdef";

// Perceptual hash implementation
class PerceptualHash {
  constructor(size, smallerSize) {
    this.size = size || 32;
    this.smallerSize = smallerSize || 8;
    this.initializeDCTCoefficients();
  }

  initializeDCTCoefficients() {
    this.dctCoefficients = [];
    for (let i = 1; i < this.size; i++) {
      this.dctCoefficients[i] = 1;
    }
    this.dctCoefficients[0] = 1 / Math.sqrt(2);
  }

  distance(hash1, hash2) {
    let distance = 0;
    for (let i = 0; i < hash1.length; i++) {
      if (hash1[i] !== hash2[i]) {
        distance++;
      }
    }
    return distance / hash1.length;
  }

  getHash(image) {
    // Resize image to size x size
    image = this.resizeImage(image, { w: this.size, h: this.size });
    image = this.convertToGreyscale(image);

    // Build 2D array of pixel intensities
    const pixels = [];
    for (let x = 0; x < image.bitmap.width; x++) {
      const column = [];
      for (let y = 0; y < image.bitmap.height; y++) {
        column[y] = this.extractBlueChannel(image.getPixelColor(x, y)).b;
      }
      pixels[x] = column;
    }

    // Apply DCT
    const dctMatrix = this.applyDCT(pixels, this.size);
    
    // Calculate average of top-left corner (excluding DC component)
    let total = 0;
    for (let x = 0; x < this.smallerSize; x++) {
      for (let y = 0; y < this.smallerSize; y++) {
        total += dctMatrix[x][y];
      }
    }
    const average = total / (this.smallerSize * this.smallerSize);

    // Generate hash bits
    let hash = "";
    for (let x = 0; x < this.smallerSize; x++) {
      for (let y = 0; y < this.smallerSize; y++) {
        hash += dctMatrix[x][y] > average ? "1" : "0";
      }
    }

    return hash;
  }

  applyDCT(pixels, size) {
    const result = [];
    for (let u = 0; u < size; u++) {
      const row = [];
      for (let v = 0; v < size; v++) {
        let sum = 0;
        for (let x = 0; x < size; x++) {
          for (let y = 0; y < size; y++) {
            sum += Math.cos((x * 2 + 1) / (size * 2) * u * Math.PI) * 
                   Math.cos((y * 2 + 1) / (size * 2) * v * Math.PI) * 
                   pixels[x][y];
          }
        }
        sum *= this.dctCoefficients[u] * this.dctCoefficients[v] / 4;
        row[v] = sum;
      }
      result[u] = row;
    }
    return result;
  }

  resizeImage(image, options) {
    // Placeholder for resize functionality
    return image;
  }

  convertToGreyscale(image) {
    // Placeholder for greyscale conversion
    return image;
  }

  extractBlueChannel(color) {
    const blue = color & 255;
    color >>>= 8;
    const green = color & 255;
    color >>>= 8;
    const red = color & 255;
    color >>>= 8;
    return {
      r: color & 255,
      g: red,
      b: green,
      a: blue
    };
  }
}

// Stream factory
export const StreamFactory = {
  create: function (input, global) {
    global = global || getGlobalThis();
    
    if (input instanceof global.ArrayBuffer) {
      return new ExifParser(new BrowserStream(input, 0, input.byteLength, true, global));
    } else {
      return new ExifParser(new NodeStream(input, 0, input.length, true));
    }
  }
};

// Image orientation processing
function getImageOrientation(image) {
  const exif = image._exif;
  return exif && exif.tags && exif.tags.Orientation || 1;
}

function getOrientationTransform(image) {
  const width = image.bitmap.width;
  const height = image.bitmap.height;
  
  switch (getImageOrientation(image)) {
    case 1:
      return null;
    case 2:
      return function (x, y) {
        return [width - x - 1, y];
      };
    case 3:
      return function (x, y) {
        return [width - x - 1, height - y - 1];
      };
    case 4:
      return function (x, y) {
        return [x, height - y - 1];
      };
    case 5:
      return function (x, y) {
        return [y, x];
      };
    case 6:
      return function (x, y) {
        return [y, height - x - 1];
      };
    case 7:
      return function (x, y) {
        return [width - y - 1, height - x - 1];
      };
    case 8:
      return function (x, y) {
        return [width - y - 1, x];
      };
    default:
      return null;
  }
}

function applyOrientationTransform(image, newWidth, newHeight, transform) {
  const source = image.bitmap.data;
  const originalWidth = image.bitmap.width;
  const dest = Buffer.alloc(source.length);
  
  for (let x = 0; x < newWidth; x++) {
    for (let y = 0; y < newHeight; y++) {
      const [srcX, srcY] = transform(x, y);
      const destIdx = newWidth * y + x << 2;
      const srcIdx = originalWidth * srcY + srcX << 2;
      const pixel = source.readUInt32BE(srcIdx);
      dest.writeUInt32BE(pixel, destIdx);
    }
  }
  
  image.bitmap.data = dest;
  image.bitmap.width = newWidth;
  image.bitmap.height = newHeight;
  image._exif.tags.Orientation = 1;
}

function fixOrientation(image) {
  if (getImageOrientation(image) < 2) {
    return;
  }
  
  const transform = getOrientationTransform(image);
  const swapDimensions = getImageOrientation(image) > 4;
  const newWidth = swapDimensions ? image.bitmap.height : image.bitmap.width;
  const newHeight = swapDimensions ? image.bitmap.width : image.bitmap.height;
  
  if (transform) {
    applyOrientationTransform(image, newWidth, newHeight, transform);
  }
}

// Async EXIF processing
export async function processExifData(image, buffer) {
  try {
    image._exif = StreamFactory.create(buffer).parse();
    fixOrientation(image);
  } catch (error) {
    // Silently fail
  }
}

// Hash utilities
const BASE_62_ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ$_";

export const HashUtilities = {
  pHash(image) {
    return new PerceptualHash().getHash(image);
  },

  hash(image, base = 64) {
    if (base < 2 || base > 64) {
      throw new Error("base must be a number between 2 and 64");
    }
    
    const alphabet = BASE_62_ALPHABET.slice(0, base);
    const binaryHash = this.pHash(image);
    const maxLength = this.getMaxLength(base);
    
    return createBaseConverter(createBaseConverter.BIN, alphabet)(binaryHash).padStart(maxLength, "0");
  },

  distanceFromHash(image, hash) {
    const perceptualHash = new PerceptualHash();
    const imageHash = perceptualHash.getHash(image);
    return perceptualHash.distance(imageHash, hash);
  },

  getMaxLength(base) {
    // Precomputed max lengths for different bases
    const maxLengths = [NaN, NaN];
    for (let i = 2; i < 65; i++) {
      const maxBinary = new Array(65).join("1");
      const converted = createBaseConverter(createBaseConverter.BIN, BASE_62_ALPHABET.slice(0, i))(maxBinary);
      maxLengths.push(converted.length);
    }
    return maxLengths[base];
  }
};

export { BaseConverter, PerceptualHash };
