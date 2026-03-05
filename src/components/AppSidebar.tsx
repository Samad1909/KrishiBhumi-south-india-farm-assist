import { MessageSquare, Bug, CloudSun, Store, List, Settings, User, Menu, X, Sprout } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { useState } from "react";

const navItems = [
  { title: "Chat Assistant", path: "/", icon: MessageSquare },
  { title: "Crop Disease Scan", path: "/disease-scan", icon: Bug },
  { title: "Weather Advisory", path: "/weather", icon: CloudSun },
  { title: "Land Listings", path: "/listings", icon: Store },
  { title: "My Listings", path: "/my-listings", icon: List },
  { title: "Profile", path: "/profile", icon: User },
  { title: "Settings", path: "/settings", icon: Settings },
];

export function AppSidebar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-3 left-3 z-50 p-2 rounded-lg bg-sidebar text-sidebar-foreground md:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Overlay */}
      {open && (
        <div className="fixed inset-0 z-40 bg-foreground/30 md:hidden" onClick={() => setOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static z-50 top-0 left-0 h-full w-64 bg-sidebar text-sidebar-foreground flex flex-col transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-sidebar-border">
          <Sprout className="h-7 w-7 text-primary" />
          <span className="text-lg font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            FarmAI
          </span>
          <button onClick={() => setOpen(false)} className="ml-auto md:hidden p-1">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin py-3 px-2 space-y-1">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-sidebar-active text-sidebar-active-foreground"
                    : "hover:bg-sidebar-hover"
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.title}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-sidebar-border text-xs text-sidebar-foreground/50">
          FarmAI Assistant v1.0
        </div>
      </aside>
    </>
  );
}
