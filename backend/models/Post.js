import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
     user: {
          id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
          name: String,
          profilePic: String
     },
     content: String,
     likes: { type: Number, default: 0 },
     comments: [
          {
               user: { id: mongoose.Schema.Types.ObjectId, name: String },
               text: String
          }
     ]
}, { timestamps: true });

export default mongoose.model("Post", postSchema);
