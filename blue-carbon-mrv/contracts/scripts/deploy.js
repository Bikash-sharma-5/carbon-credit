async function main(){
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with", deployer.address);
  const Factory = await ethers.getContractFactory("BlueCarbonCredits");
  const inst = await Factory.deploy("https://example.com/api/token/{id}.json");
  await inst.deployed();
  console.log("BlueCarbonCredits at", inst.address);
}
main().catch(e => { console.error(e); process.exit(1); });
