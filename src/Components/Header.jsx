import { useState } from "react";
import Logo from "../assets/business-website-logo-1.png";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    {
      name: "Home",
      href: "#home",
    },
    {
      name: "Services",
      href: "#services",
    },
    {
      name: "About",
      href: "#about",
    },
    {
      name: "Contact",
      href: "#contact",
    },
  ];

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <div className="w-full h-18.75 sticky top-0 z-50">
        <div className="w-full h-full flex justify-center items-center bg-[#26253F]">
          <div className="container h-full items-center max-w-81.75 md:max-w-172.25 lg:max-w-285 flex justify-between">
            <img
              src={Logo}
              alt="Business Website Logo"
              className="w-[170px] h-12 hover:opacity-50 transition duration-200"
            />

            <div className="h-full md:w-[325px] hidden md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="w-1/4 text-center flex items-center justify-center hover:bg-black transition duration-200 text-white font-opensans"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <button
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              className="block md:hidden text-white cursor-pointer"
            >
              <AiOutlineMenu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Overlay */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 md:hidden ${
          isMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      ></div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-70 bg-[#26253F] z-50 md:hidden transform transition-transform duration-300 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="h-18.75 px-6 flex items-center justify-between border-b border-white/20">
          <span className="text-white font-opensans text-lg">Menu</span>

          <button
            aria-label="Close navigation menu"
            onClick={closeMenu}
            className="text-white cursor-pointer"
          >
            <AiOutlineClose size={24} />
          </button>
        </div>

        <nav className="flex flex-col mt-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="px-6 py-5 text-white font-opensans border-b border-white/10 hover:bg-black/30 transition duration-300"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}
