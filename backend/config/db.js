import { connect } from "mongoose";

const connectDB = async () => {
  try {
    await connect(process.env.MONGO_URI);
    console.log("MongoDB connected >>>>>");
  } catch (err) {
    console.error("MongoDB Error:", err.message);
    console.log("MongoDB not connected");
    process.exit(1); // server stop if DB fails
  }
};

export default connectDB;