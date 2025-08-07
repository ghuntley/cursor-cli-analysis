export class NodeStream {
  constructor(buffer, offset, length, bigEndian) {
    this.buffer = buffer;
    this.offset = offset || 0;
    length = typeof length === "number" ? length : buffer.length;
    this.endPosition = this.offset + length;
    this.setBigEndian(bigEndian);
  }

  setBigEndian(isBigEndian) {
    this.bigEndian = !!isBigEndian;
  }

  nextUInt8() {
    const value = this.buffer.readUInt8(this.offset);
    this.offset += 1;
    return value;
  }

  nextInt8() {
    const value = this.buffer.readInt8(this.offset);
    this.offset += 1;
    return value;
  }

  nextUInt16() {
    const value = this.bigEndian ? this.buffer.readUInt16BE(this.offset) : this.buffer.readUInt16LE(this.offset);
    this.offset += 2;
    return value;
  }

  nextUInt32() {
    const value = this.bigEndian ? this.buffer.readUInt32BE(this.offset) : this.buffer.readUInt32LE(this.offset);
    this.offset += 4;
    return value;
  }

  nextInt16() {
    const value = this.bigEndian ? this.buffer.readInt16BE(this.offset) : this.buffer.readInt16LE(this.offset);
    this.offset += 2;
    return value;
  }

  nextInt32() {
    const value = this.bigEndian ? this.buffer.readInt32BE(this.offset) : this.buffer.readInt32LE(this.offset);
    this.offset += 4;
    return value;
  }

  nextFloat() {
    const value = this.bigEndian ? this.buffer.readFloatBE(this.offset) : this.buffer.readFloatLE(this.offset);
    this.offset += 4;
    return value;
  }

  nextDouble() {
    const value = this.bigEndian ? this.buffer.readDoubleBE(this.offset) : this.buffer.readDoubleLE(this.offset);
    this.offset += 8;
    return value;
  }

  nextBuffer(length) {
    const buffer = this.buffer.slice(this.offset, this.offset + length);
    this.offset += length;
    return buffer;
  }

  remainingLength() {
    return this.endPosition - this.offset;
  }

  nextString(length) {
    const string = this.buffer.toString("utf8", this.offset, this.offset + length);
    this.offset += length;
    return string;
  }

  mark() {
    const self = this;
    return {
      openWithOffset: function (offset) {
        offset = (offset || 0) + this.offset;
        return new NodeStream(self.buffer, offset, self.endPosition - offset, self.bigEndian);
      },
      offset: this.offset
    };
  }

  offsetFrom(marker) {
    return this.offset - marker.offset;
  }

  skip(count) {
    this.offset += count;
  }

  branch(offset, length) {
    length = typeof length === "number" ? length : this.endPosition - (this.offset + offset);
    return new NodeStream(this.buffer, this.offset + offset, length, this.bigEndian);
  }
}
