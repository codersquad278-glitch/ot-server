const mongodb = require('mongodb');

const getDBConn = async () => {
    try {
        const mongoClient = mongodb.MongoClient;
        const server = await mongoClient.connect(process.env.DB_URL);
        const db = server.db("onlinetest");
        return db;
    }catch(err) {
        console.log(err);
        return null;
    }
};

module.exports = getDBConn;