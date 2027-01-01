import { NavLink } from "react-router-dom";
import { useAuth } from "../useAuth";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "./ui/navigation-menu";

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();

  const linkClasses = ({ isActive }) =>
    isActive
      ? "text-white font-semibold"
      : "text-slate-300 hover:text-white transition-colors";

  return (
    <NavigationMenu className="w-fit mx-auto mt-4 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shadow-xl shadow-black/20">
      <NavigationMenuList className="flex justify-center gap-8 bg-transparent">
        <NavigationMenuItem>
          <NavLink to="/" end className={linkClasses}>
            Home
          </NavLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavLink to="/about" className={linkClasses}>
            About Me
          </NavLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavLink to="/projects" className={linkClasses}>
            Projects
          </NavLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavLink to="/contact" className={linkClasses}>
            Contact
          </NavLink>
        </NavigationMenuItem>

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
