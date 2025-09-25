// SPDX-License-Identifier: MIT
pragma solidity 0.8.7; // saying it must use only this verion

contract SimpleStorage {
    uint256 public favoriteNumber;

    People[] public people;
    mapping(string => uint256) public nameToFavouriteNumber;

    struct People {
        uint256 favoriteNumber;
        string name;
    }

    function store(uint256 _num) public virtual {
        favoriteNumber = _num;
    }

    function retrieve() public view returns (uint256) {
        return favoriteNumber;
    }

    function addPeople(uint256 _favouriteNumber, string memory _name) public {
        People memory newPeople = People({
            favoriteNumber: _favouriteNumber,
            name: _name
        });
        people.push(newPeople);
        // mapping testing
        // nameTOFavouriteNumber[_name].push(_favouriteNumber);
        nameToFavouriteNumber[_name] = _favouriteNumber;
    }
}
