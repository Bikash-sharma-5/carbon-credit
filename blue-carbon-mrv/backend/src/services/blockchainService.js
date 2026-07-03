const { ethers } = require('ethers');
const fs = require('fs');
const path = require('path');

const RPC = process.env.RPC_URL || 'http://127.0.0.1:8545';
const PRIVATE_KEY = process.env.PRIVATE_KEY || '';
const CONTRACT_ADDRESS = process.env.CARBON_CONTRACT_ADDRESS || '';

let contract = null;

function initContract() {
  if (contract) return contract;
  const provider = new ethers.JsonRpcProvider(RPC);
  const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
  const abiPath = path.join(__dirname, '../../contracts/artifacts/BlueCarbonCredits.json');
  let abi = null;
  try {
    const raw = fs.readFileSync(abiPath);
    const parsed = JSON.parse(raw);
    // support full hardhat artifact or plain ABI
    abi = parsed.abi || parsed;
  } catch (e) {
    console.warn('ABI not found at', abiPath);
    abi = [];
  }
  contract = new ethers.Contract(CONTRACT_ADDRESS, abi, wallet);
  return contract;
}

async function anchorEventOnChain(projectId, evidenceHash, cid) {
  const c = initContract();
  // We assume contract has registerProjectAnchor(uint256,bytes32,string)
  try {
    const tx = await c.registerProjectAnchor(projectId, '0x' + evidenceHash, cid);
    await tx.wait();
    return tx.hash;
  } catch (e) {
    console.error('anchoring failed', e);
    throw e;
  }
}

async function issueCreditsOnChain(projectId, amount, recipientAddress, metadataUri='') {
  const c = initContract();
  try {
    const tx = await c.issueCredits(projectId, amount, recipientAddress, metadataUri);
    const receipt = await tx.wait();
    // parse event CreditsIssued if emitted
    const ev = receipt.logs && receipt.logs.length ? receipt.logs[0].transactionHash : tx.hash;
    return { txHash: tx.hash, receipt };
  } catch (e) {
    console.error('issue credits failed', e);
    throw e;
  }
}

module.exports = { anchorEventOnChain, issueCreditsOnChain };
