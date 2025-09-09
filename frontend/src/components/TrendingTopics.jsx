export default function TrendingTopics() {
  const topics = ["#ReactJS", "#TailwindCSS", "#OpenAI", "#WebDev"];

  return (
    <div className="bg-white shadow rounded-xl p-4">
      <h2 className="font-semibold mb-3">Trending Topics</h2>
      <ul className="space-y-2">
        {topics.map((topic, index) => (
          <li key={index} className="text-indigo-600 hover:underline cursor-pointer">
            {topic}
          </li>
        ))}
      </ul>
    </div>
  );
}