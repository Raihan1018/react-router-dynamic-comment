import React from "react";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <header>
      <div className="navbar bg-base-100 flex justify-center">
        <div className="navbar-start">
          <a className="btn btn-ghost text-3xl">NR8</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-xl">
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-xl text-blue-500 underline" : "text-xl "
                }
                to="/"
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-xl text-blue-500 underline" : "text-xl "
                }
                to="/about"
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-xl text-blue-500 underline" : "text-xl "
                }
                to="/posts"
              >
                Posts
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) =>
                  isActive ? "text-xl text-blue-500 underline" : "text-xl "
                }
                to="/contact"
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
