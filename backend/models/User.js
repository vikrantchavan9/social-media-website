import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
     name: String,
     email: String,
     profilePic: { type: String, default: "/images/default.png" }
});

export default mongoose.model("User", userSchema);
