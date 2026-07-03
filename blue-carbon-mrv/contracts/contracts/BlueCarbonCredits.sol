// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/AccessControl.sol";
import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

contract BlueCarbonCredits is ERC1155, AccessControl, Pausable {
    bytes32 public constant ISSUER_ROLE = keccak256("ISSUER_ROLE");
    bytes32 public constant VERIFIER_ROLE = keccak256("VERIFIER_ROLE");

    uint256 public nextTokenId = 1;
    mapping(uint256 => uint256) public tokenAmount;

    event AnchorCreated(uint256 indexed projectId, bytes32 hash, string cid, address submitter);
    event CreditsIssued(uint256 indexed tokenId, uint256 amount, uint256 indexed projectId, address to);

    constructor(string memory uri) ERC1155(uri){
        _setupRole(DEFAULT_ADMIN_ROLE, msg.sender);
    }

    function registerProjectAnchor(uint256 projectId, bytes32 evidenceHash, string calldata cid) external whenNotPaused {
        emit AnchorCreated(projectId, evidenceHash, cid, msg.sender);
    }

    function issueCredits(uint256 projectId, uint256 amount, address to, string calldata metadataUri) external onlyRole(ISSUER_ROLE) whenNotPaused returns (uint256) {
        uint256 tokenId = nextTokenId++;
        tokenAmount[tokenId] = amount;
        _mint(to, tokenId, amount, bytes(metadataUri));
        emit CreditsIssued(tokenId, amount, projectId, to);
        return tokenId;
    }

    function retireCredits(uint256 tokenId, uint256 amount) external whenNotPaused {
        _burn(msg.sender, tokenId, amount);
    }

    function pause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _pause();
    }
    function unpause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _unpause();
    }
}
