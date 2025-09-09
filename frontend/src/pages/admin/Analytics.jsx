export default function Analytics() {
  return (
    <div className="p-6 ml-64">
      <h2 className="text-2xl font-bold mb-6">Analytics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-lg font-semibold">Daily Active Users</h3>
          <p className="text-2xl font-bold">342</p>
        </div>
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-lg font-semibold">Total Posts</h3>
          <p className="text-2xl font-bold">3,582</p>
        </div>
      </div>
    </div>
  );
}
