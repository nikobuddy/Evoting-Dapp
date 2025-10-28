import { formatAddress, getContract, getProvider, isMetaMaskInstalled, parseError, requestAccounts } from './utils/web3.js';
import { useEffect, useState } from 'react';

import AdminPanel from './components/AdminPanel.jsx';
import ElectionStatus from './components/ElectionStatus.jsx';
import VoterPanel from './components/VoterPanel.jsx';

function App() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState(null);
  const [isOwner, setIsOwner] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [network, setNetwork] = useState(null);
  const [activeTab, setActiveTab] = useState('voter');

  // Election data
  const [electionName, setElectionName] = useState('');
  const [electionState, setElectionState] = useState(0);
  const [candidates, setCandidates] = useState([]);
  const [stats, setStats] = useState(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    if (!isMetaMaskInstalled()) {
      setError("Please install MetaMask to use this dApp");
    }
  }, []);

  useEffect(() => {
    if (account && contract) {
      loadElectionData();
      checkUserStatus();
    }
  }, [account, contract]);

  // Listen for account changes
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', () => window.location.reload());
    }
    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      }
    };
  }, []);

  const handleAccountsChanged = (accounts) => {
    if (accounts.length === 0) {
      setAccount(null);
      setSigner(null);
      setContract(null);
    } else {
      connectWallet();
    }
  };

  const connectWallet = async () => {
    try {
      setLoading(true);
      setError(null);

      const prov = getProvider();
      setProvider(prov);

      await requestAccounts();
      const sign = await prov.getSigner();
      setSigner(sign);

      const addr = await sign.getAddress();
      setAccount(addr);

      const net = await prov.getNetwork();
      setNetwork({ chainId: Number(net.chainId), name: net.name });

      try {
        const ctr = getContract(sign);
        setContract(ctr);

        const owner = await ctr.owner();
        setIsOwner(owner.toLowerCase() === addr.toLowerCase());
      } catch (err) {
        if (err.message.includes("CONTRACT_ADDRESS")) {
          setError("Please deploy the contract and update the CONTRACT_ADDRESS in config.js");
        } else {
          throw err;
        }
      }

      setLoading(false);
    } catch (err) {
      console.error(err);
      setError(parseError(err));
      setLoading(false);
    }
  };

  const loadElectionData = async () => {
    try {
      const name = await contract.electionName();
      setElectionName(name);

      const state = await contract.state();
      setElectionState(Number(state));

      const candidatesList = await contract.getAllCandidates();
      setCandidates(candidatesList.map(c => ({
        id: Number(c.id),
        name: c.name,
        voteCount: Number(c.voteCount)
      })));

      const electionStats = await contract.getElectionStats();
      setStats({
        name: electionStats.name,
        state: Number(electionStats.currentState),
        candidatesCount: Number(electionStats.totalCandidates),
        votersCount: Number(electionStats.registeredVoters),
        totalVotes: Number(electionStats.totalVotesCast)
      });
    } catch (err) {
      console.error("Error loading election data:", err);
    }
  };

  const checkUserStatus = async () => {
    try {
      const registered = await contract.isRegistered(account);
      setIsRegistered(registered);

      if (registered) {
        const voted = await contract.hasVoterVoted(account);
        setHasVoted(voted);
      }
    } catch (err) {
      console.error("Error checking user status:", err);
    }
  };

  const refreshData = () => {
    if (contract && account) {
      loadElectionData();
      checkUserStatus();
    }
  };

  if (!isMetaMaskInstalled()) {
    return (
      <div className="app">
        <div className="container">
          <div className="section">
            <div className="message message-error">
              <strong>MetaMask Not Found</strong>
              <p>Please install MetaMask browser extension to use this dApp.</p>
              <a href="https://metamask.io/download/" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ marginTop: '20px', display: 'inline-block' }}>
                Download MetaMask
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <div className="header">
          <div className="header-title">
            <span className="logo">🗳️</span>
            <div>
              <h1>E-Voting DApp</h1>
              {electionName && <p style={{ color: '#64748b', marginTop: '5px' }}>{electionName}</p>}
            </div>
          </div>
          <div className="wallet-section">
            {network && (
              <div className="network-badge">
                {network.name || `Chain ${network.chainId}`}
              </div>
            )}
            {account ? (
              <div className="wallet-info">
                {formatAddress(account)}
                {isOwner && <span style={{ marginLeft: '10px', background: '#fbbf24', color: '#fff', padding: '2px 8px', borderRadius: '4px', fontSize: '12px' }}>ADMIN</span>}
              </div>
            ) : (
              <button className="btn btn-primary" onClick={connectWallet} disabled={loading}>
                {loading ? 'Connecting...' : 'Connect Wallet'}
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="message message-error">
            {error}
          </div>
        )}

        {account && contract && (
          <>
            {/* Election Status */}
            <ElectionStatus
              stats={stats}
              electionState={electionState}
              isRegistered={isRegistered}
              hasVoted={hasVoted}
            />

            {/* Tabs */}
            {isOwner && (
              <div className="tabs">
                <button
                  className={`tab ${activeTab === 'voter' ? 'active' : ''}`}
                  onClick={() => setActiveTab('voter')}
                >
                  Voter View
                </button>
                <button
                  className={`tab ${activeTab === 'admin' ? 'active' : ''}`}
                  onClick={() => setActiveTab('admin')}
                >
                  Admin Panel
                </button>
              </div>
            )}

            {/* Content */}
            {activeTab === 'admin' && isOwner ? (
              <AdminPanel
                contract={contract}
                electionState={electionState}
                candidates={candidates}
                onUpdate={refreshData}
              />
            ) : (
              <VoterPanel
                contract={contract}
                account={account}
                electionState={electionState}
                candidates={candidates}
                isRegistered={isRegistered}
                hasVoted={hasVoted}
                isOwner={isOwner}
                onUpdate={refreshData}
              />
            )}
          </>
        )}

        {!account && !error && (
          <div className="section">
            <div className="empty-state">
              <div className="empty-state-icon">🔐</div>
              <h3>Connect Your Wallet</h3>
              <p>Please connect your MetaMask wallet to participate in the election</p>
              <button className="btn btn-primary" onClick={connectWallet} style={{ marginTop: '20px' }}>
                Connect Wallet
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

