import { NavLink } from "react-router-dom";
import { useAuth } from "../useAuth";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "./ui/navigation-menu";

const navLinks = [
  { name: "Home", path: "/"},
  { name: "About Me", path: "/about"},
  { name: "Projects", path: "/projects"},
  { name: "Contact", path: "/contact"},
];

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();

  const linkClasses = ({ isActive }) =>
    isActive
      ? "text-white font-semibold"
      : "text-slate-300 hover:text-white transition-colors";

  return (
    <NavigationMenu className="w-fit mx-auto mt-4 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shadow-xl shadow-black/20">
      <NavigationMenuList className="flex justify-center gap-8 bg-transparent">
        {navLinks.map((link) => (
          <NavigationMenuItem key={link.path}>
            <NavLink 
            to={link.path}
            end={link.path === "/"}
            className={linkClasses}>
            {link.name}
          </NavLink>
        </NavigationMenuItem>

        ))}

        {/* Admin-only links */}
        {isAdmin && (
          <NavigationMenuItem>
            <NavLink to="/admin" className={linkClasses}>
              Admin
            </NavLink>
          </NavigationMenuItem>
        )}
        {user && (
          <NavigationMenuItem>
            <button
              onClick={logout}
              className="text-slate-300 hover:text-white transition-colors"
              type="button"
            >
              Logout
            </button>
          </NavigationMenuItem>
        )}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
