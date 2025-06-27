var _ = require('underscore');


// import level steps 
// 1. Core modules
// 2. File or folder
// 3. node_modules


var result = _.contains([1, 2, 3], 2); // check if the array contains the value 2
console.log(result); // true

// Semantic versioning in Javascript
// Major.Minor.Patch
// Major: breaking changes
// Minor: new features
// Patch: bug fixes
// Example: "mongoose": "^8.16.1"
// The caret (^) symbol means that the package manager will install the latest minor or patch version, but not the next major version.
// If you want to install a specific version, you can use the exact version number, e.g. "mongoose": "8.16.1"


/*
------------------------ UPDATING PACKAGES ------------------------
*/ 

// updating local packages 
// check outdated packages

// > npm outdated

// update a specific package

// > npm update mongoose


/* 
------------------------ DEV DEPENDENCIES ------------------------
*/

// Dev dependencies are packages that are only needed during development, not in production.

// For example, you might use a linter like JSHint to check your code for errors, but you don't need it in production.
// To install a dev dependency, you can use the --save-dev flag:
// > npm install jshint --save-dev
