function getByte(dec, pos) {
  return (dec >>> (pos * 8)) & 255;
}

function setByte(dec, pos, value) {
  let mask = 255 << (pos * 8);
  return (dec & ~mask) | ((value & 255) << (pos * 8));
}

function numberToBytes(dec, bytes = [], mask = 255) {
  bytes.push(dec & mask);
  if (bytes.length === 4) {
    return bytes;
  }
  return numberToBytes(dec >>> 8, bytes, mask);
}

function bytesToNumber(bytes) {
  return bytes.reduce((acc, byte, index) => acc | (byte << (index * 8)), 0);
}
