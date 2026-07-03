// example script to mint credits (run with npx hardhat run ... --network localhost)
async function main() {
  const [deployer] = await ethers.getSigners();
  const address = process.env.CONTRACT_ADDRESS;
  if(!address) throw new Error("Set CONTRACT_ADDRESS in env");
  const contract = await ethers.getContractAt("BlueCarbonCredits", address);
  const tx = await contract.issueCredits(1, 100, deployer.address, "");
  console.log("Tx:", tx.hash);
}
main().catch(e => { console.error(e); process.exit(1); });
