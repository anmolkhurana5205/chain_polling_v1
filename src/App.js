import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { contractAbi, contractAddress } from "./Constant/constant";
import Login from "./Components/Login";
import Connected from "./Components/Connected";
import "./App.css";

function App() {
  const [provider, setProvider] = useState(null);
  const [account, setAccount] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [votingStatus, setVotingStatus] = useState(true);
  const [remainingTime, setRemainingTime] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [number, setNumber] = useState("");
  const [votingDone, setVotingDone] = useState(false);

  useEffect(() => {
    getCandidates();
    getCurrentStatus();
    getRemainingTime();
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", handleAccountsChanged);
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener(
          "accountsChanged",
          handleAccountsChanged
        );
      }
    };
  }, []);

  async function canVote() {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = provider.getSigner();
    const contractInstance = new ethers.Contract(
      contractAddress,
      contractAbi,
      signer
    );
    const voteStatus = await contractInstance.voters(await signer.getAddress());
    setVotingDone(voteStatus);
  }

  async function vote() {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = provider.getSigner();
    const contractInstance = new ethers.Contract(
      contractAddress,
      contractAbi,
      signer
    );
    const tx = await contractInstance.vote(number);
    await tx.wait();
    canVote();
  }

  function handleAccountsChanged(accounts) {
    // MetaMask passes an array called accounts, which contains all the accounts currently accessible in MetaMask (usually just one).
    if (accounts.length > 0 && account !== accounts[0]) {
      setAccount(accounts[0]);
      canVote();
    } else {
      setIsConnected(false);
      setAccount(null);
    }
  }

  async function getCurrentStatus() {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = provider.getSigner();
    const contractInstance = new ethers.Contract(
      contractAddress,
      contractAbi,
      signer
    );
    const status = await contractInstance.getVotingStatus();
    console.log("the voting status is : ", status);
    setVotingStatus(status);
  }

  async function getRemainingTime() {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = provider.getSigner();
    const contractInstance = new ethers.Contract(
      contractAddress,
      contractAbi,
      signer
    );
    const time = await contractInstance.getRemainingTime();
    console.log("remaining time is : ", parseInt(time, 16));
    setRemainingTime(parseInt(time, 16));
  }

  async function getCandidates() {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = provider.getSigner();
    const contractInstance = new ethers.Contract(
      contractAddress,
      contractAbi,
      signer
    );
    const candidatesList = await contractInstance.getAllVotesOfCandidates();
    const formattedCandidates = candidatesList.map((candidate, index) => {
      return {
        index: index,
        name: candidate.name,
        voteCount: Number(candidate.voteCount),
      };
    });
    setCandidates(formattedCandidates);
  }

  async function connectWallet() {
    if (window.ethereum) {
      try {
        const provider = new ethers.providers.Web3Provider(window.ethereum);
        // above line just creates a bridge for easy connection metamask.
        // currently it is not asking metamask for any permission and do not connect to wallet yet.
        // think of like: 1. window.ethereum is a telephone line and 2. Web3Provider(window.ethereum) is your smartphone that uses the line.
        // But you hasn't dialed any number yet.
        // After the above line we can do only read-only operations like provider.getBlockNumber(); or provider.getNetwork();

        setProvider(provider);
        await provider.send("eth_requestAccounts", []);
        // so the above line actually ask metamask to connect website to the wallet.
        // user can accept or reject the connection request.

        const signer = provider.getSigner();
        // signer is the part of the wallet that can sign the transactions.

        const address = await signer.getAddress();
        setAccount(address);

        console.log("Metamask Connected : " + address);
        setIsConnected(true);

        const accountsList = await window.ethereum.request({
          method: "eth_accounts",
        });

        console.log(accountsList);
        canVote();
      } catch (err) {
        console.error(err);
      }
    } else {
      console.error("Metamask is not connected to the browser");
    }
  }

  async function handleNumberChange(e) {
    setNumber(Number(e.target.value));
  }

  return (
    <div className="App">
      {isConnected ? (
        <Connected
          account={account}
          candidates={candidates}
          remainingTime={remainingTime}
          number={number}
          handleNumberChange={handleNumberChange}
          vote={vote}
          votingDone={votingDone}
        />
      ) : (
        <Login connectWallet={connectWallet} />
      )}
    </div>
  );
}

export default App;
