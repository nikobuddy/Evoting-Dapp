import { ElectionState } from '../config';

function ElectionStatus({ stats, electionState, isRegistered, hasVoted }) {
  if (!stats) return null;

  const getStateClass = (state) => {
    if (state === 0) return 'state-created';
    if (state === 1) return 'state-voting';
    return 'state-ended';
  };

  return (
    <div className="status-section">
      <h2>Election Status</h2>
      <div className="status-grid">
        <div className="status-card">
          <h3>Current State</h3>
          <p>
            <span className={`state-badge ${getStateClass(electionState)}`}>
              {ElectionState[electionState]}
            </span>
          </p>
        </div>
        <div className="status-card">
          <h3>Candidates</h3>
          <p>{stats.candidatesCount}</p>
        </div>
        <div className="status-card">
          <h3>Registered Voters</h3>
          <p>{stats.votersCount}</p>
        </div>
        <div className="status-card">
          <h3>Total Votes Cast</h3>
          <p>{stats.totalVotes}</p>
        </div>
        <div className="status-card">
          <h3>Your Status</h3>
          <p style={{ fontSize: '16px' }}>
            {isRegistered ? (
              <>
                ✅ Registered
                {hasVoted && <><br />✅ Voted</>}
              </>
            ) : (
              '❌ Not Registered'
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ElectionStatus;

