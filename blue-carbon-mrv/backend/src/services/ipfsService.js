// Minimal IPFS pin via Pinata (or placeholder if no keys)
const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

const PINATA_KEY = process.env.PINATA_API_KEY;
const PINATA_SECRET = process.env.PINATA_API_SECRET;

async function pinFileToIPFS(pathOrBuffer, fileName = 'file') {
  if (!PINATA_KEY || !PINATA_SECRET) {
    // For dev: return placeholder string for stored file
    return `dev-placeholder-${Date.now()}`;
  }
  const url = 'https://api.pinata.cloud/pinning/pinFileToIPFS';
  const form = new FormData();
  if (Buffer.isBuffer(pathOrBuffer)) {
    form.append('file', pathOrBuffer, fileName);
  } else {
    form.append('file', fs.createReadStream(pathOrBuffer));
  }
  const res = await axios.post(url, form, {
    maxBodyLength: Infinity,
    headers: {
      ...form.getHeaders(),
      pinata_api_key: PINATA_KEY,
      pinata_secret_api_key: PINATA_SECRET
    }
  });
  return res.data.IpfsHash;
}

module.exports = { pinFileToIPFS };
