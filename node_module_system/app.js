function sayHello(name) {
    console.log("Hello, " + name + "!");
}


// sayHello("World");


// Node has Global objects

// console.log("Hhehehe"); 

// avoid defining variables in the global scope
// use modules instead

// modules are files that export functions, objects, or variables
// variables defined in a module are not available in the global scope
// to use a module, you need to import it using require() or import
// require() is used in CommonJS modules, which is the default module system in Node.js


// console.log(module);
// module is not a global object, it is a local variable in each module
// it contains information about the current module, such as its filename, exports, and parent module


// TO LOAD A MODULE, USE require()
// const logger = require('./logger.js');

// logger.log("This is a log message.");


// filename and file path 
// console.log(__filename); // prints the full path of the current file
// console.log(__dirname); // prints the directory name of the current file


// -------------------------- -// Path module

const path = require('path');

var pathObj = path.parse(__filename);
/*
console.log(pathObj);
{
  root: '/',
  dir: '/Users/username/projects/nodejs',
  base: 'app.js',
  ext: '.js',
  name: 'app'
}
*/


// ----------------------------- // OS module
const os = require('os');

var totalMemory = os.totalmem;
var freeMemory = os.freemem;

// console.log("Total Memory: " + totalMemory());
// console.log("Free Memory: " + freeMemory());

// template literals  - ECMAScript 6 feature
// console.log(`Total Memory: ${totalMemory()}`);


// ----------------------------- // File System module
const fs = require('fs');

// each method in the fs module is asynchronous by default
// to use synchronous methods, you need to add 'Sync' to the method name
// use asynchronous methods to avoid blocking the event loop

// synchronous method to read a file
const files = fs.readdirSync('./'); 

// console.log(files);

// asynchronous method to read a file
// pass a callback function to handle the result 
// the callback function takes two arguments: error and result
// if there is an error, the error argument will be an Error object
// if there is no error, the result argument will be an array of file names

// fs.readdir('./', function(err, files) {
//     if (err) {
//         console.log("Error: ", err);
//     } else {
//         console.log(files);
//     }
// });


// ----------------------------- // Events module
const EventEmitter = require('events');

// create an instance of the EventEmitter class
const emitter = new EventEmitter();

// register an event listener for the 'messageLogged' event
emitter.on('messageLogged', function() {
    console.log("Listener called");
});

// emit the 'messageLogged' event
// emitter.emit('messageLogged');

// const log = require('./logger'); // import the log function from the logger module
// log("Message logged from logger.js");


// using Logger class from logger.js 
const Logger = require('./logger');
const logger = new Logger(); 

logger.log("Message logged from logger.js");

logger.on('messageLogged', function() {
    console.log("Listener called");
});


// ----------------------------- // HTTP module
const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.write('Hello World');
        res.end();
    } else if (req.url === '/api/courses') {
        res.write(JSON.stringify([1, 2, 3]));
        res.end();
    } else {
        res.write('Not Found');
        res.end();
    }
}); // create an HTTP server an eventEmitter 

// setup an event listener for the 'connection' event
// listener is called when a client connects to the server
server.on('connection', function(socket) {
    console.log("New connection......");
});

server.listen(3000); // listen on port 3000

console.log("Listening on port 3000...");

