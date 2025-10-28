import { useEffect, useState } from 'react';

import { parseError } from '../utils/web3';

function VoterPanel({ contract, account, electionState, candidates, isRegistered, hasVoted, isOwner, onUpdate }) {
  const [loading, setLoading] = useState(false);
  const [txStatus, setTxStatus] = useState(null);
  const [winner, setWinner] = useState(null);

  useEffect(() => {
    if (electionState === 2) {
      loadWinner();
    }
  }, [electionState]);

  const loadWinner = async () => {
    try {
      const winnerData = await contract.getWinner();
      setWinner({
        id: Number(winnerData.id),
        name: winnerData.name,
        voteCount: Number(winnerData.voteCount)
      });
    } catch (err) {
      console.error("Error loading winner:", err);
    }
  };

  const handleVote = async (candidateId) => {
    try {
      setLoading(true);
      setTxStatus({ type: 'pending', message: 'Submitting your vote...' });

      const tx = await contract.vote(candidateId);
      await tx.wait();

      setTxStatus({ type: 'success', message: 'Vote cast successfully! Thank you for voting.' });
      onUpdate();

      setTimeout(() => setTxStatus(null), 5000);
    } catch (err) {
      console.error(err);
      setTxStatus({ type: 'error', message: parseError(err) });
    } finally {
      setLoading(false);
    }
  };

  // Show winner if election has ended
  if (electionState === 2 && winner) {
    return (
      <div>
        <div className="winner-card">
          <div className="trophy">🏆</div>
          <h2>Election Winner</h2>
          <div className="winner-name">{winner.name}</div>
          <div className="winner-votes">{winner.voteCount} votes</div>
        </div>

        <div className="section">
          <h2>📊 Final Results</h2>
          <div className="candidates-grid">
            {candidates.map((candidate) => (
              <div key={candidate.id} className="candidate-card">
                <div className="candidate-id">ID: {candidate.id}</div>
                <h3>{candidate.name}</h3>
                <div className="vote-count">{candidate.voteCount}</div>
                <div className="vote-label">votes</div>
                {candidate.id === winner.id && (
                  <div style={{ marginTop: '12px', fontSize: '32px' }}>🏆</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Election not started
  if (electionState === 0) {
    return (
      <div className="section">
        <div className="empty-state">
          <div className="empty-state-icon">⏳</div>
          <h3>Election Not Started Yet</h3>
          <p>The election is being set up. Please wait for the admin to start voting.</p>
          {isOwner && (
            <p style={{ marginTop: '10px', color: '#4f46e5', fontWeight: '600' }}>
              Switch to Admin Panel to start the election
            </p>
          )}
        </div>
      </div>
    );
  }

  // Election ended but no candidates
  if (electionState === 2) {
    return (
      <div className="section">
        <div className="message message-info">
          The election has ended.
        </div>
        {candidates.length > 0 && (
          <div>
            <h2>📊 Final Results</h2>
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

  // Voting in progress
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

      {!isRegistered && (
        <div className="message message-warning">
          <strong>You are not registered to vote</strong>
          <p>Please contact the election administrator to register your address: {account}</p>
        </div>
      )}

      {isRegistered && hasVoted && (
        <div className="message message-success">
          <strong>✅ You have already voted</strong>
          <p>Thank you for participating in the election!</p>
        </div>
      )}

      {candidates.length === 0 ? (
        <div className="section">
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <h3>No Candidates Yet</h3>
            <p>Candidates will appear here once they are added by the admin.</p>
          </div>
        </div>
      ) : (
        <div className="section">
          <h2>🗳️ Cast Your Vote</h2>
          {isRegistered && !hasVoted && (
            <div className="message message-info">
              Select a candidate below to cast your vote
            </div>
          )}
          <div className="candidates-grid">
            {candidates.map((candidate) => (
              <div key={candidate.id} className="candidate-card">
                <div className="candidate-id">ID: {candidate.id}</div>
                <h3>{candidate.name}</h3>
                <div className="vote-count">{candidate.voteCount}</div>
                <div className="vote-label">votes</div>
                {isRegistered && !hasVoted && electionState === 1 && (
                  <button
                    className="btn btn-success"
                    onClick={() => handleVote(candidate.id)}
                    disabled={loading}
                  >
                    {loading ? 'Voting...' : '🗳️ Vote'}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default VoterPanel;

