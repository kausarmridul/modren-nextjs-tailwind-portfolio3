import { NavLinks } from "@/app/assets";
import { X } from "lucide-react";

const MobileNav = ({ closeMenu, showNav }) => {
  const sideBarToggle = showNav ? "translate-x-0 " : "-translate-x-full";
  return (
    <div>
      <div
        className={`fixed inset-0 lg:hidden transform transition-all duration-500 z-2002 bg-black opacity-70 w-full h-screen ${sideBarToggle}`}
        onClick={closeMenu}
      ></div>
      <div
        className={`text-white lg:hidden fixed justify-center flex flex-col h-full transform transition-all duration-500 delay-300 w-[80%] md:w-[40%] lg:[w-30%] xl:w-[25%] bg-purple-700 space-y-6 z-2003 ${sideBarToggle}`}
      >
        {NavLinks.map((link) => (
          <a
            href={link.href}
            onClick={closeMenu}
            key={link.id}
            className="text-white w-fit text-[20px] ml-12 border-b-[1.5px] pb-1 border-white sm:text-3xl"
          >
            {link.name}
          </a>
        ))}
        {/* Close Icon */}
        <X
          className="absolute top-4 right-5 sm:w-8 sm:h-8 w-6 h-6 cursor-pointer"
          onClick={closeMenu}
        />
      </div>
    </div>
  );
};

export default MobileNav;
