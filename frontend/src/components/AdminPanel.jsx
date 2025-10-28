import { parseError } from '../utils/web3';
import { useState } from 'react';

function AdminPanel({ contract, electionState, candidates, onUpdate }) {
  const [candidateName, setCandidateName] = useState('');
  const [voterAddress, setVoterAddress] = useState('');
  const [bulkVoters, setBulkVoters] = useState('');
  const [loading, setLoading] = useState(false);
  const [txStatus, setTxStatus] = useState(null);

  const handleAddCandidate = async (e) => {
    e.preventDefault();
    if (!candidateName.trim()) return;

    try {
      setLoading(true);
      setTxStatus({ type: 'pending', message: 'Adding candidate...' });

      const tx = await contract.addCandidate(candidateName.trim());
      await tx.wait();

      setTxStatus({ type: 'success', message: `Candidate "${candidateName}" added successfully!` });
      setCandidateName('');
      onUpdate();

      setTimeout(() => setTxStatus(null), 3000);
    } catch (err) {
      console.error(err);
      setTxStatus({ type: 'error', message: parseError(err) });
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterVoter = async (e) => {
    e.preventDefault();
    if (!voterAddress.trim()) return;

    try {
      setLoading(true);
      setTxStatus({ type: 'pending', message: 'Registering voter...' });

      const tx = await contract.registerVoter(voterAddress.trim());
      await tx.wait();

      setTxStatus({ type: 'success', message: 'Voter registered successfully!' });
      setVoterAddress('');
      onUpdate();

      setTimeout(() => setTxStatus(null), 3000);
    } catch (err) {
      console.error(err);
      setTxStatus({ type: 'error', message: parseError(err) });
    } finally {
      setLoading(false);
    }
  };

  const handleBulkRegister = async (e) => {
    e.preventDefault();
    const addresses = bulkVoters
      .split('\n')
      .map(addr => addr.trim())
      .filter(addr => addr.length > 0);

    if (addresses.length === 0) return;

    try {
      setLoading(true);
      setTxStatus({ type: 'pending', message: `Registering ${addresses.length} voters...` });

      const tx = await contract.registerVoters(addresses);
      await tx.wait();

      setTxStatus({ type: 'success', message: `${addresses.length} voters registered successfully!` });
      setBulkVoters('');
      onUpdate();

      setTimeout(() => setTxStatus(null), 3000);
    } catch (err) {
      console.error(err);
      setTxStatus({ type: 'error', message: parseError(err) });
    } finally {
      setLoading(false);
    }
  };

  const handleStartVoting = async () => {
    try {
      setLoading(true);
      setTxStatus({ type: 'pending', message: 'Starting election...' });

      const tx = await contract.startVoting();
      await tx.wait();

      setTxStatus({ type: 'success', message: 'Election started! Voting is now open.' });
      onUpdate();

      setTimeout(() => setTxStatus(null), 3000);
    } catch (err) {
      console.error(err);
      setTxStatus({ type: 'error', message: parseError(err) });
    } finally {
      setLoading(false);
    }
  };

  const handleEndVoting = async () => {
    if (!window.confirm('Are you sure you want to end the voting? This action cannot be undone.')) {
      return;
    }

    try {
      setLoading(true);
      setTxStatus({ type: 'pending', message: 'Ending election...' });

      const tx = await contract.endVoting();
      await tx.wait();

      setTxStatus({ type: 'success', message: 'Election ended! Results are now final.' });
      onUpdate();

      setTimeout(() => setTxStatus(null), 3000);
    } catch (err) {
      console.error(err);
      setTxStatus({ type: 'error', message: parseError(err) });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {txStatus && (
        <div className={`tx-status ${txStatus.type}`}>
          {txStatus.type === 'pending' && '⏳ '}
          {txStatus.type === 'success' && '✅ '}
          {txStatus.type === 'error' && '❌ '}
          {txStatus.message}
        </div>
      )}

      {/* Election Control */}
      <div className="section">
        <h2>🎛️ Election Control</h2>
        <div className="form-actions">
          {electionState === 0 && (
            <button
              className="btn btn-success"
              onClick={handleStartVoting}
              disabled={loading || candidates.length === 0}
            >
              ▶️ Start Voting
            </button>
          )}
          {electionState === 1 && (
            <button
              className="btn btn-danger"
              onClick={handleEndVoting}
              disabled={loading}
            >
              ⏹️ End Voting
            </button>
          )}
          {electionState === 2 && (
            <div className="message message-info">
              Election has ended. Results are final.
            </div>
          )}
        </div>
      </div>

      {/* Add Candidates */}
      {electionState === 0 && (
        <div className="section">
          <h2>👤 Add Candidate</h2>
          <form onSubmit={handleAddCandidate}>
            <div className="form-group">
              <label htmlFor="candidateName">Candidate Name</label>
              <input
                type="text"
                id="candidateName"
                placeholder="Enter candidate name"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                disabled={loading}
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading || !candidateName.trim()}>
              Add Candidate
            </button>
          </form>
        </div>
      )}

      {/* Register Voters */}
      {electionState === 0 && (
        <>
          <div className="section">
            <h2>✅ Register Single Voter</h2>
            <form onSubmit={handleRegisterVoter}>
              <div className="form-group">
                <label htmlFor="voterAddress">Voter Address</label>
                <input
                  type="text"
                  id="voterAddress"
                  placeholder="0x..."
                  value={voterAddress}
                  onChange={(e) => setVoterAddress(e.target.value)}
                  disabled={loading}
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading || !voterAddress.trim()}>
                Register Voter
              </button>
            </form>
          </div>

          <div className="section">
            <h2>✅ Bulk Register Voters</h2>
            <form onSubmit={handleBulkRegister}>
              <div className="form-group">
                <label htmlFor="bulkVoters">Voter Addresses (one per line)</label>
                <textarea
                  id="bulkVoters"
                  rows="6"
                  placeholder="0x123...&#10;0x456...&#10;0x789..."
                  value={bulkVoters}
                  onChange={(e) => setBulkVoters(e.target.value)}
                  disabled={loading}
                  style={{ fontFamily: 'monospace' }}
                />
              </div>
              <button type="submit" className="btn btn-secondary" disabled={loading || !bulkVoters.trim()}>
                Register Multiple Voters
              </button>
            </form>
          </div>
        </>
      )}

      {/* Current Candidates */}
      {candidates.length > 0 && (
        <div className="section">
          <h2>📋 Current Candidates</h2>
          <div className="candidates-grid">
            {candidates.map((candidate) => (
              <div key={candidate.id} className="candidate-card">
                <div className="candidate-id">ID: {candidate.id}</div>
                <h3>{candidate.name}</h3>
                <div className="vote-count">{candidate.voteCount}</div>
                <div className="vote-label">votes</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;

