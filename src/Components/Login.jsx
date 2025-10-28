function Login({ connectWallet }) {
  return (
    <div className="login-container">
      <h1 className="welcome-message">
        Welcome to decentralized Voting Application
      </h1>
      <button className="login-button" onClick={connectWallet}>
        Login Metamask
      </button>
    </div>
  );
}

export default Login;
