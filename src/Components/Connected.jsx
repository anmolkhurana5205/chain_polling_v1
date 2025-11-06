function Connected({
  account,
  candidates,
  remainingTime,
  number,
  handleNumberChange,
  voteFunction,
  vote,
  votingDone,
}) {
  return (
    <div className="connected-container">
      <h1 className="connected-header">You are connected to Metamask</h1>
      <p className="connected-account">Metamask account: {account}</p>
      <p className="connected-account">Remaining Time: {remainingTime}</p>

      {!votingDone ? (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <input
            type="number"
            value={number}
            placeholder="Enter Candidate Index"
            onChange={(e) => handleNumberChange(e)}
          />
          <br />
          <button className="login-button" onClick={vote}>
            Vote
          </button>
        </div>
      ) : (
        <p className="connected-account">You have already voted</p>
      )}

      <table id="myTable" className="candidates-table">
        <thead>
          <tr>
            <th>Index</th>
            <th>Candidate Name</th>
            <th>Candidate Votes</th>
          </tr>
        </thead>
        <tbody>
          {candidates.length > 0 ? (
            candidates.map((candidate, index) => (
              <tr key={index}>
                <td>{candidate.index}</td>
                <td>{candidate.name}</td>
                <td>{candidate.voteCount}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">Loading...</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Connected;
