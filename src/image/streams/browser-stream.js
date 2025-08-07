export class BrowserStream {
  constructor(arrayBuffer, startOffset, length, bigEndian, global, parentOffset) {
    this.global = global;
    startOffset = startOffset || 0;
    length = length || arrayBuffer.byteLength - startOffset;
    this.arrayBuffer = arrayBuffer.slice(startOffset, startOffset + length);
    this.view = new global.DataView(this.arrayBuffer, 0, this.arrayBuffer.byteLength);
    this.setBigEndian(bigEndian);
    this.offset = 0;
    this.parentOffset = (parentOffset || 0) + startOffset;
  }

  setBigEndian(isBigEndian) {
    this.littleEndian = !isBigEndian;
  }

  nextUInt8() {
    const value = this.view.getUint8(this.offset);
    this.offset += 1;
    return value;
  }

  nextInt8() {
    const value = this.view.getInt8(this.offset);
    this.offset += 1;
    return value;
  }

  nextUInt16() {
    const value = this.view.getUint16(this.offset, this.littleEndian);
    this.offset += 2;
    return value;
  }

  nextUInt32() {
    const value = this.view.getUint32(this.offset, this.littleEndian);
    this.offset += 4;
    return value;
  }

  nextInt16() {
    const value = this.view.getInt16(this.offset, this.littleEndian);
    this.offset += 2;
    return value;
  }

  nextInt32() {
    const value = this.view.getInt32(this.offset, this.littleEndian);
    this.offset += 4;
    return value;
  }

  nextFloat() {
    const value = this.view.getFloat32(this.offset, this.littleEndian);
    this.offset += 4;
    return value;
  }

  nextDouble() {
    const value = this.view.getFloat64(this.offset, this.littleEndian);
    this.offset += 8;
    return value;
  }

  nextBuffer(length) {
    const buffer = this.arrayBuffer.slice(this.offset, this.offset + length);
    this.offset += length;
    return buffer;
  }

  remainingLength() {
    return this.arrayBuffer.byteLength - this.offset;
  }

  nextString(length) {
    let buffer = this.arrayBuffer.slice(this.offset, this.offset + length);
    buffer = String.fromCharCode.apply(null, new this.global.Uint8Array(buffer));
    this.offset += length;
    return buffer;
  }

  mark() {
    const self = this;
    return {
      openWithOffset: function (offset) {
        offset = (offset || 0) + this.offset;
        return new BrowserStream(self.arrayBuffer, offset, self.arrayBuffer.byteLength - offset, !self.littleEndian, self.global, self.parentOffset);
      },
      offset: this.offset,
      getParentOffset: function () {
        return self.parentOffset;
      }
    };
  }

  offsetFrom(marker) {
    return this.parentOffset + this.offset - (marker.offset + marker.getParentOffset());
  }

  skip(count) {
    this.offset += count;
  }

  branch(offset, length) {
    length = typeof length === "number" ? length : this.arrayBuffer.byteLength - (this.offset + offset);
    return new BrowserStream(this.arrayBuffer, this.offset + offset, length, !this.littleEndian, this.global, this.parentOffset);
  }
}
