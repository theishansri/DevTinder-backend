const dns = require('node:dns');

// Fix DNS SRV resolution issue
dns.setServers(['8.8.8.8', '1.1.1.1']);

const mongoose = require('mongoose');

const connectDB = async () => {
    const url = process.env.MONGO_URI;

    if (!url) {
        throw new Error('MONGO_URI is missing from environment variables');
    }

    await mongoose.connect(url, {
        dbName: 'devTinder'
    });   
    console.log('Connected database:', mongoose.connection.name);
    console.log('Connected host:', mongoose.connection.host);

    console.log('Database connected successfully');
};

module.exports = connectDB;