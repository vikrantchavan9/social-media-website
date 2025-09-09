export default function PostManagement() {
  const posts = [
    { id: 1, author: "Alice", content: "Hello World!" },
    { id: 2, author: "Bob", content: "Nice day today." },
  ];

  return (
    <div className="p-6 ml-64">
      <h2 className="text-2xl font-bold mb-6">Post Management</h2>
      {posts.map((post) => (
        <div key={post.id} className="bg-white shadow rounded-xl p-4 mb-4">
          <h3 className="font-semibold">{post.author}</h3>
          <p>{post.content}</p>
          <div className="space-x-2 mt-2">
            <button className="px-3 py-1 bg-yellow-500 text-white rounded-lg">Edit</button>
            <button className="px-3 py-1 bg-red-500 text-white rounded-lg">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}