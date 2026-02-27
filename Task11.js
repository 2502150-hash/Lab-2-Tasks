const buffer = new ArrayBuffer(16);       
const uint8 = new Uint8Array(buffer);     
for (let i = 0; i < uint8.length; i++) {
  uint8[i] = i * 10;  
}
console.log("Uint8Array contents:", uint8);
const decoder = new TextDecoder("utf-8");
const text = decoder.decode(uint8);
console.log("Decoded text:", text);