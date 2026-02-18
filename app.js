const contractAddress = "YOUR_CONTRACT_ADDRESS";

const abi = [
    "function submitProject(string memory _title, string memory _projectHash)",
    "function getProject(uint256 _projectId) view returns (uint256,string,string,address,uint256)"
];

let provider;
let signer;
let contract;

async function connectWallet() {
    if (window.ethereum) {
        provider = new ethers.providers.Web3Provider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        signer = provider.getSigner();
        contract = new ethers.Contract(contractAddress, abi, signer);
    } else {
        alert("Please install MetaMask");
    }
}

async function submitProject() {
    await connectWallet();

    const title = document.getElementById("title").value;
    const hash = document.getElementById("hash").value;

    const tx = await contract.submitProject(title, hash);
    await tx.wait();

    alert("Project Submitted Successfully!");
}

async function getProject() {
    await connectWallet();

    const id = document.getElementById("projectId").value;

    const project = await contract.getProject(id);

    const output = `
        ID: ${project[0]} <br>
        Title: ${project[1]} <br>
        Hash: ${project[2]} <br>
        Submitter: ${project[3]} <br>
        Timestamp: ${new Date(project[4] * 1000)}
    `;

    document.getElementById("output").innerHTML = output;
}
