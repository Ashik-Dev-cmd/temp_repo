const os = require('os');
//info about current user
let user = os.userInfo();
console.log(user);

//check system uptime
console.log(`System uptime is ${os.uptime()} seconds`);

const currentOs={
name: os.type(),
release :  os.release(),
totalMem : os.totalmem(),
freemem : os.totalmem(),
}
console.log(currentOs);