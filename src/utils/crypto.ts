import CryptoJS from 'crypto-js';

// MUST match server's .env AES_KEY EXACTLY
const AES_KEY_HEX = '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';

// Encrypt message (matching Node.js crypto format)
export const encryptMessage = (text: string) => {
  // Parse hex key (same as server does with Buffer.from(key, 'hex'))
  const key = CryptoJS.enc.Hex.parse(AES_KEY_HEX);
  
  // Generate random 16-byte IV
  const iv = CryptoJS.lib.WordArray.random(16);
  
  // Encrypt
  const encrypted = CryptoJS.AES.encrypt(text, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  });
  
  // Use .ciphertext to get raw encrypted data (matches Node.js output)
  return {
    encrypted: encrypted.ciphertext.toString(CryptoJS.enc.Base64),
    iv: iv.toString(CryptoJS.enc.Base64),
  };
};

// Decrypt message
export const decryptMessage = (encryptedBase64: string, ivBase64: string) => {
  const key = CryptoJS.enc.Hex.parse(AES_KEY_HEX);
  const iv = CryptoJS.enc.Base64.parse(ivBase64);
  const ciphertext = CryptoJS.enc.Base64.parse(encryptedBase64);
  
  // Create CipherParams object
  const cipherParams = CryptoJS.lib.CipherParams.create({
    ciphertext: ciphertext
  });
  
  const decrypted = CryptoJS.AES.decrypt(cipherParams, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7
  });
  
  return decrypted.toString(CryptoJS.enc.Utf8);
};