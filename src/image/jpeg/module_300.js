/**
 * JPEG Codec Module
 * Provides JPEG image encoding and decoding functionality
 */

var jpegCodecProvider = he((moduleInput, exports) => {
  var jpegEncoder = apn();
  var jpegDecoder = rpn();
  
  exports.exports = {
    encode: jpegEncoder,
    decode: jpegDecoder
  };
});

/**
 * Creates a JPEG codec with encoding and decoding capabilities
 * @returns {Object} JPEG codec object with mime type and encode/decode functions
 */
function createJpegCodec() {
  return {
    mime: "image/jpeg",
    
    /**
     * Encode image data to JPEG format
     * @param {*} imageData - The image data to encode
     * @param {Object} options - Encoding options
     * @param {number} options.quality - JPEG quality (0-100, default: 100)
     * @returns {Buffer} Encoded JPEG data
     */
    encode: (imageData, { quality: jpegQuality = 100 } = {}) => {
      return jpegCodec.default.encode(imageData, jpegQuality).data;
    },
    
    /**
     * Decode JPEG data to image format
     * @param {Buffer} jpegData - The JPEG data to decode
     * @param {*} options - Decoding options
     * @returns {*} Decoded image data
     */
    decode: (jpegData, options) => {
      return jpegCodec.default.decode(jpegData, options);
    }
  };
}

var jpegCodec;

var jpegModuleInitializer = G(() => {
  jpegCodec = nt(jpegCodecProvider(), 1);
});
