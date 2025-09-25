import { ethers } from "ethers";

async function main() {
  let provider = new ethers.JsonRpcProvider("http://127.0.0.1:7545");
  let signer = await provider.getSigner(
    "0xFA4E27FE37c510FA4D89A87a7856dAE3D4f20dbF"
  );

  // let number = await provider.getBlockNumber(); // get block  number
  // let balance = await provider.getBalance(
  //   "0xA82808d0Ca988A1344Ef1B19AbE41AE4a801Ec54"
  // ); // get addressbalance
  // balance = ethers.formatEther(balance);  // format wei to eth
  let tx = await signer.sendTransaction({
    to: "0xA82808d0Ca988A1344Ef1B19AbE41AE4a801Ec54",
    value: ethers.parseEther("1.0"),
  });
  let reciept = await tx.wait();
  console.log(reciept);
}

main()
  .then(() => {
    process.exit(0);
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

// const contract = await contractFactory.deploy();

// // wait until mined and available on-chain
// await contract.waitForDeployment();

// // get the deployment transaction
// const deploymentTx = contract.deploymentTransaction();
// console.log("Deployment Transaction:", deploymentTx);

// // now fetch the transaction receipt
// const receipt = await provider.waitForTransaction(deploymentTx.hash);
// console.log("Deployment Receipt:", receipt);

// // optional: log deployed contract address
// console.log("Contract Address:", await contract.getAddress());
