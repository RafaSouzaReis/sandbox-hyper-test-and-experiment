function getBit(dec, pos) {
  let mask = 1 << pos;
  return dec & mask ? 1 : 0;
}

function setBit(dec, pos) {
  let mask = 1 << pos;
  return dec | mask;
}

function clearBit(dec, pos) {
  let mask = 1 << pos;
  return dec & ~mask;
}
function toggleBit(dec, pos) {
  let mask = 1 << pos;
  return dec ^ mask;
}

function countBits(dec) {
  let count = 0;
  if (getBit(dec, 0)) {
    count++;
  }
  if (dec != 0) {
    count += countBits(dec >>> 1);
  }
  return count;
}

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

console.log(bytesToNumber([1, 4, 0, 0]));
