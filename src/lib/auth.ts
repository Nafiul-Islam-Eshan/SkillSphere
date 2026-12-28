import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
    throw new Error("Mongo URI is not defined.")
}

const client = new MongoClient(mongoUri);
const db = client.db("skillsphere");

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
    },
    database: mongodbAdapter(db, {
        client,
    }),
});