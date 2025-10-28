import { CONTRACT_ADDRESS } from '../config.js';
import ElectionArtifact from './ElectionABI.json';
import { ethers } from 'ethers';

/**
 * Get a contract instance with provider or signer
 */
export function getContract(providerOrSigner) {
  if (!CONTRACT_ADDRESS || CONTRACT_ADDRESS === "YOUR_CONTRACT_ADDRESS_HERE") {
    throw new Error("Please update CONTRACT_ADDRESS in config.js with your deployed contract address");
  }
  // Extract ABI from artifact if it's the full artifact
  const abi = ElectionArtifact.abi || ElectionArtifact;
  return new ethers.Contract(CONTRACT_ADDRESS, abi, providerOrSigner);
}

/**
 * Check if MetaMask is installed
 */
export function isMetaMaskInstalled() {
  return typeof window !== 'undefined' && typeof window.ethereum !== 'undefined';
}

/**
 * Get the provider from MetaMask
 */
export function getProvider() {
  if (!isMetaMaskInstalled()) {
    throw new Error("MetaMask is not installed");
  }
  return new ethers.BrowserProvider(window.ethereum);
}

/**
 * Request account access from MetaMask
 */
export async function requestAccounts() {
  if (!isMetaMaskInstalled()) {
    throw new Error("MetaMask is not installed");
  }
  return await window.ethereum.request({ method: 'eth_requestAccounts' });
}

/**
 * Get the current network info
 */
export async function getNetworkInfo(provider) {
  const network = await provider.getNetwork();
  return {
    chainId: network.chainId.toString(),
    name: network.name
  };
}

/**
 * Switch network in MetaMask
 */
export async function switchNetwork(chainId) {
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId }],
    });
    return true;
  } catch (error) {
    // This error code indicates that the chain has not been added to MetaMask
    if (error.code === 4902) {
      return false;
    }
    throw error;
  }
}

/**
 * Format address for display (0x1234...5678)
 */
export function formatAddress(address) {
  if (!address) return '';
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
}

/**
 * Parse error message from contract
 */
export function parseError(error) {
  if (error.reason) return error.reason;
  if (error.message) {
    // Try to extract revert reason
    const match = error.message.match(/reason="([^"]*)"/);
    if (match) return match[1];
    return error.message;
  }
  return "Transaction failed";
}

/**
 * Wait for transaction with loading indicator
 */
export async function waitForTransaction(tx, onPending, onSuccess, onError) {
  try {
    if (onPending) onPending();
    const receipt = await tx.wait();
    if (onSuccess) onSuccess(receipt);
    return receipt;
  } catch (error) {
    if (onError) onError(error);
    throw error;
  }
}

