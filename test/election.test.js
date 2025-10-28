const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Election Contract", function () {
  let Election, election, owner, addr1, addr2, addr3, addrs;

  beforeEach(async function () {
    // Get signers
    [owner, addr1, addr2, addr3, ...addrs] = await ethers.getSigners();
    
    // Deploy contract
    Election = await ethers.getContractFactory("Election");
    election = await Election.deploy("Test Election 2024");
    await election.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the right election name", async function () {
      expect(await election.electionName()).to.equal("Test Election 2024");
    });

    it("Should set the right owner", async function () {
      expect(await election.owner()).to.equal(owner.address);
    });

    it("Should start in Created state", async function () {
      expect(await election.state()).to.equal(0); // 0 = Created
    });

    it("Should have zero candidates initially", async function () {
      expect(await election.candidatesCount()).to.equal(0);
    });
  });

  describe("Candidate Management", function () {
    it("Should allow owner to add candidates", async function () {
      await election.addCandidate("Alice");
      await election.addCandidate("Bob");
      
      expect(await election.candidatesCount()).to.equal(2);
      
      const candidate1 = await election.getCandidate(1);
      expect(candidate1.name).to.equal("Alice");
      expect(candidate1.voteCount).to.equal(0);
    });

    it("Should not allow non-owner to add candidates", async function () {
      await expect(
        election.connect(addr1).addCandidate("Charlie")
      ).to.be.revertedWithCustomError(election, "OwnableUnauthorizedAccount");
    });

    it("Should not allow adding candidates after voting starts", async function () {
      await election.addCandidate("Alice");
      await election.registerVoter(addr1.address);
      await election.startVoting();
      
      await expect(
        election.addCandidate("Bob")
      ).to.be.revertedWith("Invalid state for this action");
    });

    it("Should not allow empty candidate names", async function () {
      await expect(
        election.addCandidate("")
      ).to.be.revertedWith("Candidate name cannot be empty");
    });

    it("Should get all candidates correctly", async function () {
      await election.addCandidate("Alice");
      await election.addCandidate("Bob");
      await election.addCandidate("Charlie");
      
      const candidates = await election.getAllCandidates();
      expect(candidates.length).to.equal(3);
      expect(candidates[0].name).to.equal("Alice");
      expect(candidates[1].name).to.equal("Bob");
      expect(candidates[2].name).to.equal("Charlie");
    });
  });

  describe("Voter Registration", function () {
    it("Should allow owner to register voters", async function () {
      await election.registerVoter(addr1.address);
      expect(await election.registeredVoter(addr1.address)).to.be.true;
      expect(await election.getVotersCount()).to.equal(1);
    });

    it("Should allow bulk voter registration", async function () {
      await election.registerVoters([addr1.address, addr2.address, addr3.address]);
      
      expect(await election.registeredVoter(addr1.address)).to.be.true;
      expect(await election.registeredVoter(addr2.address)).to.be.true;
      expect(await election.registeredVoter(addr3.address)).to.be.true;
      expect(await election.getVotersCount()).to.equal(3);
    });

    it("Should not allow duplicate registration", async function () {
      await election.registerVoter(addr1.address);
      
      await expect(
        election.registerVoter(addr1.address)
      ).to.be.revertedWith("Already registered");
    });

    it("Should not allow registration of zero address", async function () {
      await expect(
        election.registerVoter(ethers.ZeroAddress)
      ).to.be.revertedWith("Invalid address");
    });

    it("Should not allow non-owner to register voters", async function () {
      await expect(
        election.connect(addr1).registerVoter(addr2.address)
      ).to.be.revertedWithCustomError(election, "OwnableUnauthorizedAccount");
    });

    it("Should not allow registration after voting starts", async function () {
      await election.addCandidate("Alice");
      await election.registerVoter(addr1.address);
      await election.startVoting();
      
      await expect(
        election.registerVoter(addr2.address)
      ).to.be.revertedWith("Invalid state for this action");
    });
  });

  describe("Election State Management", function () {
    beforeEach(async function () {
      await election.addCandidate("Alice");
      await election.addCandidate("Bob");
      await election.registerVoter(addr1.address);
      await election.registerVoter(addr2.address);
    });

    it("Should allow owner to start voting", async function () {
      await expect(election.startVoting())
        .to.emit(election, "ElectionStateChanged")
        .withArgs(1); // 1 = Voting
      
      expect(await election.state()).to.equal(1);
    });

    it("Should not start voting without candidates", async function () {
      const election2 = await Election.deploy("Empty Election");
      await election2.waitForDeployment();
      await election2.registerVoter(addr1.address);
      
      await expect(
        election2.startVoting()
      ).to.be.revertedWith("Need at least one candidate");
    });

    it("Should not start voting without registered voters", async function () {
      const election2 = await Election.deploy("No Voters Election");
      await election2.waitForDeployment();
      await election2.addCandidate("Alice");
      
      await expect(
        election2.startVoting()
      ).to.be.revertedWith("Need at least one registered voter");
    });

    it("Should allow owner to end voting", async function () {
      await election.startVoting();
      
      await expect(election.endVoting())
        .to.emit(election, "ElectionStateChanged")
        .withArgs(2); // 2 = Ended
      
      expect(await election.state()).to.equal(2);
    });

    it("Should not allow non-owner to change state", async function () {
      await expect(
        election.connect(addr1).startVoting()
      ).to.be.revertedWithCustomError(election, "OwnableUnauthorizedAccount");
    });
  });

  describe("Voting", function () {
    beforeEach(async function () {
      await election.addCandidate("Alice");
      await election.addCandidate("Bob");
      await election.registerVoter(addr1.address);
      await election.registerVoter(addr2.address);
      await election.startVoting();
    });

    it("Should allow registered voter to vote", async function () {
      await expect(election.connect(addr1).vote(1))
        .to.emit(election, "VoteCast")
        .withArgs(addr1.address, 1);
      
      const candidate = await election.getCandidate(1);
      expect(candidate.voteCount).to.equal(1);
      expect(await election.hasVoted(addr1.address)).to.be.true;
    });

    it("Should not allow voting twice", async function () {
      await election.connect(addr1).vote(1);
      
      await expect(
        election.connect(addr1).vote(2)
      ).to.be.revertedWith("Already voted");
    });

    it("Should not allow unregistered voter to vote", async function () {
      await expect(
        election.connect(addr3).vote(1)
      ).to.be.revertedWith("Not registered to vote");
    });

    it("Should not allow voting for invalid candidate", async function () {
      await expect(
        election.connect(addr1).vote(999)
      ).to.be.revertedWith("Invalid candidate");
      
      await expect(
        election.connect(addr1).vote(0)
      ).to.be.revertedWith("Invalid candidate");
    });

    it("Should not allow voting before voting starts", async function () {
      const election2 = await Election.deploy("New Election");
      await election2.waitForDeployment();
      await election2.addCandidate("Alice");
      await election2.registerVoter(addr1.address);
      
      await expect(
        election2.connect(addr1).vote(1)
      ).to.be.revertedWith("Invalid state for this action");
    });

    it("Should not allow voting after election ends", async function () {
      await election.endVoting();
      
      await expect(
        election.connect(addr1).vote(1)
      ).to.be.revertedWith("Invalid state for this action");
    });

    it("Should correctly count multiple votes", async function () {
      await election.connect(addr1).vote(1);
      await election.connect(addr2).vote(1);
      
      const candidate = await election.getCandidate(1);
      expect(candidate.voteCount).to.equal(2);
      expect(await election.totalVotes()).to.equal(2);
    });
  });

  describe("Election Results", function () {
    beforeEach(async function () {
      await election.addCandidate("Alice");
      await election.addCandidate("Bob");
      await election.addCandidate("Charlie");
      await election.registerVoter(addr1.address);
      await election.registerVoter(addr2.address);
      await election.registerVoter(addr3.address);
      await election.startVoting();
    });

    it("Should get winner correctly", async function () {
      await election.connect(addr1).vote(2); // Bob
      await election.connect(addr2).vote(2); // Bob
      await election.connect(addr3).vote(1); // Alice
      
      await election.endVoting();
      
      const winner = await election.getWinner();
      expect(winner.name).to.equal("Bob");
      expect(winner.voteCount).to.equal(2);
    });

    it("Should not get winner before election ends", async function () {
      await election.connect(addr1).vote(1);
      
      await expect(
        election.getWinner()
      ).to.be.revertedWith("Invalid state for this action");
    });

    it("Should get election statistics", async function () {
      await election.connect(addr1).vote(1);
      await election.connect(addr2).vote(2);
      
      const stats = await election.getElectionStats();
      expect(stats.name).to.equal("Test Election 2024");
      expect(stats.currentState).to.equal(1); // Voting
      expect(stats.totalCandidates).to.equal(3);
      expect(stats.registeredVoters).to.equal(3);
      expect(stats.totalVotesCast).to.equal(2);
    });
  });

  describe("View Functions", function () {
    beforeEach(async function () {
      await election.addCandidate("Alice");
      await election.registerVoter(addr1.address);
    });

    it("Should check if address is registered", async function () {
      expect(await election.isRegistered(addr1.address)).to.be.true;
      expect(await election.isRegistered(addr2.address)).to.be.false;
    });

    it("Should check if voter has voted", async function () {
      await election.startVoting();
      
      expect(await election.hasVoterVoted(addr1.address)).to.be.false;
      
      await election.connect(addr1).vote(1);
      
      expect(await election.hasVoterVoted(addr1.address)).to.be.true;
    });

    it("Should allow owner to get voters list", async function () {
      await election.registerVoter(addr2.address);
      
      const voters = await election.getVoters();
      expect(voters.length).to.equal(2);
      expect(voters[0]).to.equal(addr1.address);
      expect(voters[1]).to.equal(addr2.address);
    });

    it("Should not allow non-owner to get voters list", async function () {
      await expect(
        election.connect(addr1).getVoters()
      ).to.be.revertedWithCustomError(election, "OwnableUnauthorizedAccount");
    });
  });
});

