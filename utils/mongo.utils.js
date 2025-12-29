import { MongoClient } from "mongodb"
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
let mongoConnection;

export async function getMongoCollection(dbName = "test", collectionName = "users") {
    if (!mongoConnection) {
        await client.connect();
        console.log('Connected successfully to server');
        const db = client.db(dbName);
        mongoConnection = db.collection(collectionName)
    }
    return mongoConnection;
}

export async function findDoc(searchObj = {}) {
    try {
        const connection = await getMongoCollection()
        const res = await connection.find(searchObj).toArray()
        console.log(`found res`, res);
        return res

    } catch (error) {
        console.log(`error`, error);
        return false
    }
}

export async function storeUserCreds(connection, userObj) {
    try {
        const res = await connection.insertOne(userObj)
        console.log(
            `A document was inserted with the _id: ${res.insertedId}`,
        );
        return true

    } catch (error) {
        console.log(`error`, error);
        return false
    }
}