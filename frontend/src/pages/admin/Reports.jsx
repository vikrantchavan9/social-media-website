export default function Reports() {
  const reports = [
    { id: 1, user: "Alice", issue: "Inappropriate content" },
    { id: 2, user: "Bob", issue: "Spam" },
  ];

  return (
    <div className="p-6 ml-64">
      <h2 className="text-2xl font-bold mb-6">Reports</h2>
      {reports.map((r) => (
        <div key={r.id} className="bg-white shadow rounded-xl p-4 mb-4">
          <p><span className="font-semibold">{r.user}</span>: {r.issue}</p>
          <div className="space-x-2 mt-2">
            <button className="px-3 py-1 bg-yellow-500 text-white rounded-lg">Warn</button>
            <button className="px-3 py-1 bg-red-500 text-white rounded-lg">Ban</button>
            <button className="px-3 py-1 bg-gray-500 text-white rounded-lg">Dismiss</button>
          </div>
        </div>
      ))}
    </div>
  );
}