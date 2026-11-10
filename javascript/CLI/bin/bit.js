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
