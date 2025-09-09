import React, { useEffect, useState } from "react";

const Feed = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/posts") // or just "/api/posts" if you set proxy
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.error("Error fetching posts:", err));
  }, []);


  return (
    <div className="p-4">
      {posts.map(post => (
        <div key={post.id} className="bg-white shadow rounded-2xl p-4 mb-4">
          <div className="flex items-center gap-2">
            <img src={post.user.profilePic} className="w-10 h-10 rounded-full" alt="" />
            <span className="font-semibold">{post.user.name}</span>
          </div>
          <p className="mt-2">{post.content}</p>
          <div className="flex gap-4 text-sm text-gray-500 mt-2">
            <span>👍 {post.likes}</span>
            <span>💬 {post.comments.length}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Feed;
