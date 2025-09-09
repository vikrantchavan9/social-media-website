import BannerSlider from "../components/BannerSlider";
import CreatePost from "../components/CreatePost";
import Feed from "../components/Feed";
import TrendingTopics from "../components/TrendingTopics";

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
      <div className="md:col-span-2 space-y-6">
        <BannerSlider />
        <CreatePost />
        <Feed />
      </div>

      <div className="hidden md:block">
        <TrendingTopics />
      </div>
    </div>
  );
}