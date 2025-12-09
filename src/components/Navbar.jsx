import React, { useState } from "react";
import { Logo, nav, NavImag } from "./NavbarData";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full bg-white shadow-sm">
      <div className="flex justify-between items-center py-5 px-5 md:px-10">

        {/* LEFT LOGO */}
        <div>
          {Logo.map((i, idx) => (
            <img key={idx} className="w-32 md:w-40" src={i.imagg} alt="logo" />
          ))}
        </div>

        {/* DESKTOP NAV LINKS */}
        <ul className="hidden md:flex gap-7 font-semibold text-base">
          {NavImag.map((item, idx) => (
            <React.Fragment key={idx}>
              {[item.li1, item.li2, item.li3, item.li4, item.li5, item.li6].map(
                (li, index) =>
                  li && (
                    <li
                      key={index}
                      className="hover:text-blue-500 cursor-pointer hover:bg-gray-100 px-2 py-1 rounded-md transition"
                    >
                      {li}
                    </li>
                  )
              )}
            </React.Fragment>
          ))}
        </ul>

        {/* RIGHT BUTTON (DESKTOP) */}
        <div className="hidden md:block">
          {nav.map((i, idx) => (
            <img key={idx} className="w-24" src={i.imag} alt="btn" />
          ))}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden flex items-center"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <span className="text-3xl font-bold">✖</span>
          ) : (
            <span className="text-3xl">☰</span>
          )}
        </button>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {open && (
        <div className="md:hidden bg-white shadow-md px-6 py-4 animate-slideDown">
          {/* NAV LINKS MOBILE */}
          <ul className="flex flex-col gap-4 font-semibold text-base">
            {NavImag.map((item, idx) => (
              <React.Fragment key={idx}>
                {[item.li1, item.li2, item.li3, item.li4, item.li5, item.li6].map(
                  (li, index) =>
                    li && (
                      <li
                        key={index}
                        className="hover:text-blue-500 cursor-pointer hover:bg-gray-100 px-2 py-2 rounded-md transition"
                      >
                        {li}
                      </li>
                    )
                )}
              </React.Fragment>
            ))}
          </ul>

          {/* RIGHT BUTTON (MOBILE) */}
          <div className="mt-5">
            {nav.map((i, idx) => (
              <img key={idx} className="w-28" src={i.imag} alt="btn" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
