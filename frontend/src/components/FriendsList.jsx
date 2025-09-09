export default function FriendsList() {
  const friends = [
    { name: "Alice", image: "https://picsum.photos/101" },
    { name: "Bob", image: "https://picsum.photos/102" },
    { name: "Charlie", image: "https://picsum.photos/103" },
    { name: "Diana", image: "https://picsum.photos/104" },
  ];

  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h3 className="font-semibold mb-4">Friends</h3>
      <div className="grid grid-cols-2 gap-4">
        {friends.map((friend, index) => (
          <div key={index} className="flex flex-col items-center">
            <img
              src={friend.image}
              alt={friend.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <p className="text-sm mt-2">{friend.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}