import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  AiOutlineHome,
  AiOutlineFundProjectionScreen,
  AiOutlineUser,
} from 'react-icons/ai';
import { CgFileDocument } from 'react-icons/cg';
import { LuContactRound } from 'react-icons/lu';
import { Squash as Hamburger } from 'hamburger-react';
import amanLogo from '../assets/amanlogo.png';

const navItems = [
  { icon: <AiOutlineHome />, label: 'Home', href: '/' },
  { icon: <AiOutlineUser />, label: 'About', href: '/about' },
  { icon: <AiOutlineFundProjectionScreen />, label: 'Projects', href: '/projects' },
  { icon: <CgFileDocument />, label: 'Resume', href: '/resume' },
  { icon: <LuContactRound />, label: 'Contact', href: '/contact' }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50   text-white shadow-lg">
      <div className="flex justify-between items-center py-3 px-4 md:px-6 lg:px-8 backdrop-blur-lg border-b border-neutral-700/80">
        {/* Logo */}
        <div className="flex items-center gap-2 font-bold">
          <img src={amanLogo} alt="AmanKhan Logo" className="w-10 md:w-12" />
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-10 text-sm md:text-lg text-neutral-300">
          {navItems.map((item, index) => (
            <li key={index}>
              <NavLink
                to={item.href}
                className="relative group text-white font-semibold cursor-pointer"
              >
                <span className="flex items-center gap-1">
                  {item.icon}
                  {item.label}
                </span>
                {/* Underline animation */}
                <span className="absolute left-1/2 bottom-0 w-0 h-1 bg-purple-500 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Hamburger Icon (mobile only) */}
        <div className="md:hidden">
          <Hamburger toggled={isOpen} toggle={setIsOpen} color="#c54dff" />
        </div>
      </div>

      {/* Mobile Sidebar Menu */}
      {isOpen && (
        <div className="md:hidden fixed top-[60px] left-0 w-full  backdrop-blur-sm border-b border-neutral-700/80 shadow-lg z-40">
          <ul className="flex flex-col py-4 px-6 gap-4 text-white">
            {navItems.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.href}
                   
                  className="flex items-center gap-2 py-2 px-2 font-medium"
                  onClick={() => setIsOpen(false)} // close menu on click
                >
                  {item.icon}
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
