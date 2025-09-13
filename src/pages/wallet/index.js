import React, { useState, useEffect } from 'react';
import Web3 from 'web3';
import './index.css';

const Wallet = () => {
  const [web3, setWeb3] = useState(null);
  const [account, setAccount] = useState('');
  const [balance, setBalance] = useState('0');
  const [isConnected, setIsConnected] = useState(false);
  const [sendTo, setSendTo] = useState('');
  const [sendAmount, setSendAmount] = useState('');
  const [txHash, setTxHash] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Check if MetaMask is installed
  useEffect(() => {
    if (typeof window.ethereum !== 'undefined') {
      const web3Instance = new Web3(window.ethereum);
      setWeb3(web3Instance);
    } else {
      setError('MetaMask is not installed. Please install MetaMask to use this wallet.');
    }
  }, []);

  // Connect to MetaMask
  const connectWallet = async () => {
    try {
      setError('');
      setLoading(true);
      
      if (!window.ethereum) {
        throw new Error('MetaMask is not installed');
      }

      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (accounts.length > 0) {
        setAccount(accounts[0]);
        setIsConnected(true);
        await getBalance(accounts[0]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Get ETH balance
  const getBalance = async (address) => {
    try {
      if (web3) {
        const balance = await web3.eth.getBalance(address);
        const balanceInEth = web3.utils.fromWei(balance, 'ether');
        setBalance(parseFloat(balanceInEth).toFixed(4));
      }
    } catch (err) {
      setError('Failed to get balance: ' + err.message);
    }
  };

  // Send ETH
  const sendETH = async () => {
    try {
      setError('');
      setLoading(true);
      
      if (!web3 || !account) {
        throw new Error('Wallet not connected');
      }

      if (!sendTo || !sendAmount) {
        throw new Error('Please fill in all fields');
      }

      const amountInWei = web3.utils.toWei(sendAmount, 'ether');
      
      const tx = {
        from: account,
        to: sendTo,
        value: amountInWei,
      };

      const receipt = await web3.eth.sendTransaction(tx);
      setTxHash(receipt.transactionHash);
      
      // Refresh balance after sending
      await getBalance(account);
      
      // Clear form
      setSendTo('');
      setSendAmount('');
      
    } catch (err) {
      setError('Transaction failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Copy address to clipboard
  const copyAddress = () => {
    navigator.clipboard.writeText(account);
    alert('Address copied to clipboard!');
  };

  return (
    <div className="wallet-container">
      <div className="wallet-header">
        <h1>ETH Wallet</h1>
        <p>Send and receive Ethereum with ease</p>
      </div>

      {!isConnected ? (
        <div className="connect-section">
          <div className="connect-card">
            <h2>Connect Your Wallet</h2>
            <p>Connect your MetaMask wallet to get started</p>
            <button 
              className="connect-btn" 
              onClick={connectWallet}
              disabled={loading}
            >
              {loading ? 'Connecting...' : 'Connect MetaMask'}
            </button>
            {error && <div className="error-message">{error}</div>}
          </div>
        </div>
      ) : (
        <div className="wallet-content">
          {/* Account Info */}
          <div className="account-section">
            <h2>Account Information</h2>
            <div className="account-card">
              <div className="account-item">
                <label>Address:</label>
                <div className="address-container">
                  <span className="address">{account}</span>
                  <button className="copy-btn" onClick={copyAddress}>Copy</button>
                </div>
              </div>
              <div className="account-item">
                <label>Balance:</label>
                <span className="balance">{balance} ETH</span>
              </div>
            </div>
          </div>

          {/* Send ETH */}
          <div className="send-section">
            <h2>Send ETH</h2>
            <div className="send-card">
              <div className="form-group">
                <label>To Address:</label>
                <input
                  type="text"
                  value={sendTo}
                  onChange={(e) => setSendTo(e.target.value)}
                  placeholder="Enter recipient address"
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>Amount (ETH):</label>
                <input
                  type="number"
                  value={sendAmount}
                  onChange={(e) => setSendAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="form-input"
                  step="0.001"
                />
              </div>
              <button 
                className="send-btn" 
                onClick={sendETH}
                disabled={loading || !sendTo || !sendAmount}
              >
                {loading ? 'Sending...' : 'Send ETH'}
              </button>
              {txHash && (
                <div className="tx-success">
                  <p>Transaction successful!</p>
                  <p>Hash: {txHash}</p>
                </div>
              )}
            </div>
          </div>

          {/* Receive ETH */}
          <div className="receive-section">
            <h2>Receive ETH</h2>
            <div className="receive-card">
              <p>Share this address to receive ETH:</p>
              <div className="qr-placeholder">
                <div className="qr-code">QR Code</div>
                <p>Scan to send ETH</p>
              </div>
              <div className="address-display">
                <span className="receive-address">{account}</span>
                <button className="copy-btn" onClick={copyAddress}>Copy Address</button>
              </div>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}
        </div>
      )}
    </div>
  );
};

export default Wallet;
