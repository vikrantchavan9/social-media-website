
import { Facebook, Twitter, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white shadow-inner mt-10 p-6 text-center">
      <div className="flex justify-center space-x-6 mb-4">
        <a href="/about" className="text-gray-600 hover:text-indigo-600">About Us</a>
        <a href="/privacy" className="text-gray-600 hover:text-indigo-600">Privacy Policy</a>
        <a href="/terms" className="text-gray-600 hover:text-indigo-600">Terms of Service</a>
        <a href="/contact" className="text-gray-600 hover:text-indigo-600">Contact Us</a>
      </div>
      <div className="flex justify-center space-x-4 text-gray-500">
        <a href="https://facebook.com" target="_blank" rel="noreferrer"><Facebook size={20} /></a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer"><Twitter size={20} /></a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={20} /></a>
      </div>
      <p className="text-gray-400 mt-4 text-sm">© {new Date().getFullYear()} MyBrand. All rights reserved.</p>
    </footer>
  );
}
