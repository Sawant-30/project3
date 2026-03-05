const {EventEmitter}= require('events');
const eventBroker = new EventEmitter();
eventBroker.setMaxListeners(20);
module.exports=eventBroker;