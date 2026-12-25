const accountId = 144553
let accountEmail = "dhruv@google.com"
var accountPassword = "12345"
accountCity = "Delhi"

// accountId = 2 // not allowed because accountId is a constant
accountEmail = "da@da.com"
accountPassword = "21212121"
accountCity = "Bengluru"
let accountState;


/*
Prefer not to use var
because of issue in block scope and functional scope.
*/

console.log(accountId)
console.table([accountEmail, accountPassword, accountCity.accountState]);
