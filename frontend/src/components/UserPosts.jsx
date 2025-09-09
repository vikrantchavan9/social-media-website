import Post from "./Post";

export default function UserPosts() {
  const userPosts = [
    { user: "John Doe", content: "Excited about my new project!", image: "https://picsum.photos/105" },
    { user: "John Doe", content: "Beautiful day for a walk.", image: null },
  ];

  return (
    <div className="space-y-6">
      {userPosts.map((post, index) => (
        <Post key={index} {...post} />
      ))}
    </div>
  );
}