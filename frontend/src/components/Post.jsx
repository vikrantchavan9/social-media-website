export default function Post({ user, content, image }) {
  return (
    <div className="bg-white shadow rounded-xl p-4 space-y-3">
      <div className="font-semibold">{user}</div>
      <div>{content}</div>
      {image && <img src={image} alt="post" className="rounded-lg" />}
      <div className="flex space-x-4 text-gray-600 text-sm">
        <button className="hover:text-indigo-600">👍 Like</button>
        <button className="hover:text-indigo-600">💬 Comment</button>
        <button className="hover:text-indigo-600">↗️ Share</button>
      </div>
    </div>
  );
}