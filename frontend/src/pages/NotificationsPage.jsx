export default function NotificationsPage() {
const notifications = [
{ type: "like", text: "Alice liked your post." },
{ type: "comment", text: "Bob commented on your photo." },
{ type: "friend", text: "Charlie sent you a friend request." },
{ type: "message", text: "You have a new message from Diana." },
];


return (
<div className="max-w-3xl mx-auto mt-20 p-4 space-y-4">
<h2 className="text-xl font-semibold">Notifications</h2>
{notifications.map((n, i) => (
<div key={i} className="bg-white shadow rounded-xl p-3 hover:bg-gray-50">
{n.text}
</div>
))}
</div>
);
}