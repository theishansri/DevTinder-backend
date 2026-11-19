const dns = require('node:dns');

dns.setServers(['8.8.8.8']);

dns.promises.resolveSrv(
    '_mongodb._tcp.cluster0.dqytsse.mongodb.net'
)
.then((records) => {
    console.log('DNS resolved successfully');
    console.log(records);
})
.catch((error) => {
    console.error('DNS error:', error);
});