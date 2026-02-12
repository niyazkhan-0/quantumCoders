import mongoose from "mongoose";

console.log("DEBUG: MONGODB_URI value is:", process.env.MONGODB_URI);

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
   // This is where your error is triggering
   throw new Error("Please define MONGODB_URI in .env.local");
}


let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (cached.conn) {
    console.log("LOG: Using existing MongoDB connection cache."); //
    return cached.conn;
  }

  if (!cached.promise) {
    console.log("LOG: Establishing new MongoDB connection..."); //
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    }).then((mongoose) => {
      console.log("LOG: MongoDB Connected successfully.");
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    console.error("LOG: MongoDB Connection Error:", e);
    throw e;
  }

  return cached.conn;
}

export default dbConnect; 