import { MongoClient } from "mongodb";

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

let clientPromise: Promise<MongoClient> | undefined;

// The connection is only opened the first time getDb() is actually called,
// not at module import time — that way a missing/invalid MONGODB_URI only
// breaks whichever request tries to read data, instead of crashing every
// page in the app (the root layout imports this module transitively).
function getClientPromise(): Promise<MongoClient> {
  if (clientPromise) return clientPromise;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return Promise.reject(
      new Error(
        "MONGODB_URI is not set. Add your MongoDB Atlas connection string to .env.local and restart the server."
      )
    );
  }

  if (process.env.NODE_ENV === "development") {
    // Reuse the connection across Hot Module Reload in dev so we don't open
    // a new pool of connections to Atlas on every file save.
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = new MongoClient(uri).connect();
    }
    clientPromise = global._mongoClientPromise;
  } else {
    clientPromise = new MongoClient(uri).connect();
  }

  return clientPromise;
}

export async function getDb() {
  const client = await getClientPromise();
  return client.db();
}
