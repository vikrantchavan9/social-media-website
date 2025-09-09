export default function ProfileHeader() {
  return (
    <div className="bg-white shadow rounded-xl overflow-hidden">
      {/* Cover Photo */}
      <div className="h-40 bg-indigo-200 relative">
        <img
          src="https://picsum.photos/02"
          alt="cover"
          className="w-full h-full object-cover"
        />
        {/* Profile Picture */}
        <div className="absolute -bottom-12 left-6">
          <img
            src="https://picsum.photos/222"
            alt="profile"
            className="w-24 h-24 rounded-full border-4 border-white shadow"
          />
        </div>
      </div>

      {/* Username + Bio */}
      <div className="p-6 pt-16 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">John Doe</h2>
          <p className="text-gray-600">Loving life & building cool stuff 🚀</p>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
          Edit Profile
        </button>
      </div>
    </div>
  );
}