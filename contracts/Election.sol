// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title Election
 * @dev Decentralized voting contract with registration and state management
 * @notice This contract manages a single election with candidates and registered voters
 */
contract Election is Ownable {
    struct Candidate {
        uint id;
        string name;
        uint voteCount;
    }

    enum State { Created, Voting, Ended }

    // Election details
    string public electionName;
    State public state;
    uint public candidatesCount;
    uint public totalVotes;
    
    // Mappings
    mapping(uint => Candidate) public candidates;
    mapping(address => bool) public registeredVoter;
    mapping(address => bool) public hasVoted;
    mapping(address => uint) public voterChoice; // Track which candidate voter chose
    
    address[] public votersList;

    // Events
    event VoterRegistered(address indexed voter);
    event CandidateAdded(uint indexed id, string name);
    event VoteCast(address indexed voter, uint indexed candidateId);
    event ElectionStateChanged(State newState);

    /**
     * @dev Constructor sets the election name and initial state
     * @param _name Name of the election
     */
    constructor(string memory _name) Ownable(msg.sender) {
        electionName = _name;
        state = State.Created;
    }

    modifier inState(State s) {
        require(state == s, "Invalid state for this action");
        _;
    }

    /**
     * @dev Register a single voter (admin only, before voting starts)
     * @param _voter Address of the voter to register
     */
    function registerVoter(address _voter) external onlyOwner inState(State.Created) {
        require(_voter != address(0), "Invalid address");
        require(!registeredVoter[_voter], "Already registered");
        registeredVoter[_voter] = true;
        votersList.push(_voter);
        emit VoterRegistered(_voter);
    }

    /**
     * @dev Bulk register multiple voters (gas efficient)
     * @param _voters Array of voter addresses to register
     */
    function registerVoters(address[] calldata _voters) external onlyOwner inState(State.Created) {
        for (uint i = 0; i < _voters.length; i++) {
            address v = _voters[i];
            if (v != address(0) && !registeredVoter[v]) {
                registeredVoter[v] = true;
                votersList.push(v);
                emit VoterRegistered(v);
            }
        }
    }

    /**
     * @dev Add a candidate to the election (admin only, before voting starts)
     * @param _name Name of the candidate
     */
    function addCandidate(string calldata _name) external onlyOwner inState(State.Created) {
        require(bytes(_name).length > 0, "Candidate name cannot be empty");
        candidatesCount++;
        candidates[candidatesCount] = Candidate(candidatesCount, _name, 0);
        emit CandidateAdded(candidatesCount, _name);
    }

    /**
     * @dev Start the voting period (admin only)
     */
    function startVoting() external onlyOwner inState(State.Created) {
        require(candidatesCount > 0, "Need at least one candidate");
        require(votersList.length > 0, "Need at least one registered voter");
        state = State.Voting;
        emit ElectionStateChanged(state);
    }

    /**
     * @dev End the voting period (admin only)
     */
    function endVoting() external onlyOwner inState(State.Voting) {
        state = State.Ended;
        emit ElectionStateChanged(state);
    }

    /**
     * @dev Cast a vote for a candidate
     * @param _candidateId ID of the candidate to vote for
     */
    function vote(uint _candidateId) external inState(State.Voting) {
        require(registeredVoter[msg.sender], "Not registered to vote");
        require(!hasVoted[msg.sender], "Already voted");
        require(_candidateId > 0 && _candidateId <= candidatesCount, "Invalid candidate");
        
        hasVoted[msg.sender] = true;
        voterChoice[msg.sender] = _candidateId;
        candidates[_candidateId].voteCount += 1;
        totalVotes += 1;
        
        emit VoteCast(msg.sender, _candidateId);
    }

    /**
     * @dev Get details of a specific candidate
     * @param _id Candidate ID
     * @return Candidate struct
     */
    function getCandidate(uint _id) external view returns (Candidate memory) {
        require(_id > 0 && _id <= candidatesCount, "Invalid candidate ID");
        return candidates[_id];
    }

    /**
     * @dev Get all candidates (useful for frontend)
     * @return Array of all candidates
     */
    function getAllCandidates() external view returns (Candidate[] memory) {
        Candidate[] memory list = new Candidate[](candidatesCount);
        for (uint i = 0; i < candidatesCount; i++) {
            list[i] = candidates[i + 1];
        }
        return list;
    }

    /**
     * @dev Get list of all registered voters (admin only)
     * @return Array of voter addresses
     */
    function getVoters() external view onlyOwner returns (address[] memory) {
        return votersList;
    }

    /**
     * @dev Get total number of registered voters
     * @return Number of registered voters
     */
    function getVotersCount() external view returns (uint) {
        return votersList.length;
    }

    /**
     * @dev Check if an address is registered to vote
     * @param _voter Address to check
     * @return Boolean indicating registration status
     */
    function isRegistered(address _voter) external view returns (bool) {
        return registeredVoter[_voter];
    }

    /**
     * @dev Check if an address has already voted
     * @param _voter Address to check
     * @return Boolean indicating voting status
     */
    function hasVoterVoted(address _voter) external view returns (bool) {
        return hasVoted[_voter];
    }

    /**
     * @dev Get the winning candidate (only when election has ended)
     * @return Winner candidate struct
     */
    function getWinner() external view inState(State.Ended) returns (Candidate memory) {
        require(candidatesCount > 0, "No candidates");
        
        uint winningVoteCount = 0;
        uint winningCandidateId = 0;
        
        for (uint i = 1; i <= candidatesCount; i++) {
            if (candidates[i].voteCount > winningVoteCount) {
                winningVoteCount = candidates[i].voteCount;
                winningCandidateId = i;
            }
        }
        
        require(winningCandidateId > 0, "No winner found");
        return candidates[winningCandidateId];
    }

    /**
     * @dev Get election statistics
     * @return name Election name
     * @return currentState Current state
     * @return totalCandidates Total number of candidates
     * @return registeredVoters Total registered voters
     * @return totalVotesCast Total votes cast
     */
    function getElectionStats() external view returns (
        string memory name,
        State currentState,
        uint totalCandidates,
        uint registeredVoters,
        uint totalVotesCast
    ) {
        return (
            electionName,
            state,
            candidatesCount,
            votersList.length,
            totalVotes
        );
    }
}

