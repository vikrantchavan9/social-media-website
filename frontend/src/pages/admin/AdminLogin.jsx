export default function AdminLogin() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>
        <form className="space-y-4">
          <input type="email" placeholder="Email" className="w-full border rounded-lg px-4 py-2" />
          <input type="password" placeholder="Password" className="w-full border rounded-lg px-4 py-2" />
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}