export default function CreatePost() {
  return (
    <div className="bg-white shadow rounded-xl p-4">
      <textarea
        placeholder="What's on your mind?"
        className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <div className="flex justify-between items-center mt-2">
        <div className="space-x-2">
          <button className="px-3 py-1 text-sm bg-gray-100 rounded-lg">📷 Image</button>
          <button className="px-3 py-1 text-sm bg-gray-100 rounded-lg">🎥 Video</button>
        </div>
        <button className="px-4 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Post</button>
      </div>
    </div>
  );
}