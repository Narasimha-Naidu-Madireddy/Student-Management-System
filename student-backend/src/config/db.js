require("dotenv").config();

const { MongoClient } = require("mongodb");

let db;
let client;

async function connectDB() {
    if (db) return db;

    try {
        const url = process.env.DB_URL;
        const dbName = process.env.DB_NAME || "Student";

        if (!url) {
            throw new Error("DB_URL is missing in .env");
        }

        client = new MongoClient(url);
        await client.connect();

        db = client.db(dbName);

        console.log(`MongoDB Atlas connected: ${dbName}`);

        return db;

    } catch (err) {
        console.error("MongoDB connection error:", err.message);
        process.exit(1);
    }
}

module.exports = { connectDB };