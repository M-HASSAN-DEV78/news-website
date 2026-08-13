import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import SessionWatcher from "./SessionWatcher";

const TITLES = {
  "/": "Dashboard",
  "/articles": "Articles",
  "/articles/new": "New article",
  "/categories": "Categories",
  "/media": "Media library",
  "/users": "Users",
  "/settings": "Settings",
  "/profile": "My profile",
};

function resolveTitle(pathname) {
  if (TITLES[pathname]) return TITLES[pathname];
  if (pathname.startsWith("/articles/")) return "Edit article";
  const first = "/" + (pathname.split("/")[1] || "");
  return TITLES[first] || "Wire Desk";
}

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex bg-paper">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar onMenuClick={() => setSidebarOpen(true)} title={resolveTitle(location.pathname)} />
        <main className="flex-1 p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
      <SessionWatcher />
    </div>
  );
}
