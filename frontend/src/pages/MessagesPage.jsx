import ConversationsList from "../components/ConversationsList";
import ChatWindow from "../components/ChatWindow";

export default function MessagesPage() {
  return (
    <div className="max-w-7xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 p-4 h-[80vh]">
      <div className="bg-white shadow rounded-xl p-4 overflow-y-auto">
        <ConversationsList />
      </div>
      <div className="md:col-span-2 bg-white shadow rounded-xl p-4 flex flex-col">
        <ChatWindow />
      </div>
    </div>
  );
}