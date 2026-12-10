// SPDX-License-Identifier: MIT

pragma solidity ^0.8.24;

contract TipJar {
    struct Tip {
        address from;
        string message;
        uint256 amount;
        uint256 timestamp;
    }
    address public owner;

    Tip[] public tips;

    event NewTip(address indexed from ,string message , uint256 amount , uint256 timestamp);

    constructor() {
        owner = msg.sender;
    }


    function tip (string calldata _message) external payable {

        require(msg.value > 0 , "Tip must be greater than 0");


        tips.push(Tip({from : msg.sender, message : _message, amount : msg.value, timestamp : block.timestamp }));



        emit NewTip(msg.sender, _message, msg.value, block.timestamp);

    }

    function getTips() external view returns(Tip[] memory) {
        return  tips;
    }

    function withdraw(address payable _to) external  {

        require(msg.sender == owner , "Only owner can withdraw");
        (bool success,) = _to.call{value : address(this).balance}("");

        require(success, "withdraw failed");
    }
}