import { Link } from "react-router-dom";

export default function AdminNavbar() {
  const links = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Users", path: "/admin/users" },
    { name: "Posts", path: "/admin/posts" },
    { name: "Friendships", path: "/admin/friendships" },
    { name: "Reports", path: "/admin/reports" },
    { name: "Analytics", path: "/admin/analytics" },
  ];

  return (
    <div className="w-64 bg-white shadow h-screen fixed left-0 top-0 p-6 space-y-6">
      <h2 className="text-xl font-bold text-indigo-600">Admin Panel</h2>
      <nav className="flex flex-col space-y-3">
        {links.map((link, i) => (
          <Link key={i} to={link.path} className="text-gray-700 hover:text-indigo-600">
            {link.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}
