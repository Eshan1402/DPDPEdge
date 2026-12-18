import mongoose from "mongoose";

export async function connectDb(uri) {
  if (!uri) {
    console.warn("MONGODB_URI is not set: the site runs, but enquiries return 503 until a database is configured.");
    return;
  }
  mongoose.connection.on("error", err => console.error("MongoDB error:", err.message));
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
  }
}
