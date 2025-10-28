function Connected({
  account,
  candidates,
  remainingTime,
  number,
  handleNumberChange,
  voteFunction,
}) {
  return (
    <div className="connected-container">
      <h1 className="connected-header">You are connected to Metamask</h1>
      <p className="connected-account">Metamask account: {account}</p>
      <p className="connected-account">Remaining Time: {remainingTime}</p>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <input
          type="number"
          value={number}
          placeholder="Enter Candidate Index"
          onChange={(e) => handleNumberChange(e)}
        />
        <br />
        <button className="login-button" onClick={voteFunction}>
          Vote
        </button>
      </div>
    </div>
  );
}

export default Connected;
