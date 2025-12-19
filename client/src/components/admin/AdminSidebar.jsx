import React from "react";
import { Link } from "react-router-dom";


export default function AdminSidebar() {
return (
<aside className="w-64 min-h-screen bg-gray-800 text-white p-4">
<h2 className="text-xl font-bold mb-6">Admin Panel</h2>
<nav className="flex flex-col gap-3">
<Link to="/admin" className="hover:text-yellow-400">Dashboard</Link>
<Link to="/admin/add" className="hover:text-yellow-400">Add Movie</Link>
</nav>
</aside>
);
}