// module 
const EventEmitter = require('events'); // casing signals that this is a class

var url = "https://example.com/api/data";

class Logger extends EventEmitter { // Logger class extends the EventEmitter class

    // log function to log messages
    log(message){
    // send an HTTP request to a logging service
    console.log(message);

    // raise an event
    this.emit('messageLogged', { id: 1, url: "http://" });
}
}


// export the log function and the URL
module.exports = Logger; // export the Logger class


