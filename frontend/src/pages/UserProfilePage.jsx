import ProfileHeader from "../components/ProfileHeader";
import FriendsList from "../components/FriendsList";
import UserPosts from "../components/UserPosts";

export default function UserProfilePage() {
  return (
    <div className="max-w-7xl mx-auto mt-20 p-4 space-y-6">
      <ProfileHeader />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <FriendsList />
        </div>

        <div className="md:col-span-2">
          <UserPosts />
        </div>
      </div>
    </div>
  );
}