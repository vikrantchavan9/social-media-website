import { User, Users, MessageSquare, Bell, Home } from "lucide-react";

export default function NavLinks({ mobile }) {
  const links = [
    { name: "Home", href: "/" },
    { name: "Profile", href: "/profile"},
    { name: "Friends", href: "/friends"},
    { name: "Messages", href: "/messages"},
    { name: "Notifications", href: "/notifications" },
  ];

  return (
    <div className={`${mobile ? "flex flex-col space-y-4" : "flex space-x-6"}`}>
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 transition"
        >
          {link.icon}
          <span>{link.name}</span>
        </a>
      ))}
    </div>
  );
}