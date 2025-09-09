export default function ConversationsList() {
  const conversations = ["Alice", "Bob", "Charlie", "Group Chat"];
  return (
    <ul className="space-y-3">
      {conversations.map((name, i) => (
        <li key={i} className="cursor-pointer p-2 rounded-lg hover:bg-gray-100">
          {name}
        </li>
      ))}
    </ul>
  );
}