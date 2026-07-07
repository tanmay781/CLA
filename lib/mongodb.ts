import { MongoClient } from "mongodb";

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
  // eslint-disable-next-line no-var
  var _mongoClientUri: string | undefined;
}

let clientPromise: Promise<MongoClient> | undefined;
let clientUri: string | undefined;

// The connection is only opened the first time getDb() is actually called,
// not at module import time — that way a missing/invalid MONGODB_URI only
// breaks whichever request tries to read data, instead of crashing every
// page in the app (the root layout imports this module transitively).
//
// The cache is keyed on the URI itself (not just "does a promise exist"),
// because Next.js hot-reloads .env.local changes without restarting the
// process — without this check, fixing a bad password in .env.local would
// silently keep reusing the first, failed connection attempt forever.
function getClientPromise(): Promise<MongoClient> {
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
    // a new pool of connections to Atlas on every file save — but only while
    // the URI hasn't changed underneath us.
    if (!global._mongoClientPromise || global._mongoClientUri !== uri) {
      global._mongoClientUri = uri;
      global._mongoClientPromise = new MongoClient(uri).connect();
    }
    clientPromise = global._mongoClientPromise;
  } else if (!clientPromise || clientUri !== uri) {
    clientUri = uri;
    clientPromise = new MongoClient(uri).connect();
  }

  return clientPromise!;
}

export async function getDb() {
  const client = await getClientPromise();
  return client.db();
}
