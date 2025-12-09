import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0B1120] text-gray-300 pt-16 pb-10 px-6 md:px-12 lg:px-24">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-semibold text-white mb-5">Shopper</h2>

          <div className="space-y-3 text-sm">
            <p className="text-white font-medium">Our Store Locations</p>

            <p>01. 29 Holles Place, Dublin 2 D02 YX44</p>
            <p>02. 68 Jay Street, Suite 902 New Side Brooklyn, NY 11201</p>
          </div>
        </div>

        {/* Top Categories */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-5">
            Top Categories
          </h3>

          <ul className="space-y-3 text-sm">
            <li>Televisions</li>
            <li>Washing Machines</li>
            <li>Air Conditioners</li>
            <li>Laptops</li>
            <li>Accessories</li>
          </ul>
        </div>

        {/* Important Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-5">
            Important Links
          </h3>

          <ul className="space-y-3 text-sm">
            <li>About us</li>
            <li>Contact Us</li>
            <li>FAQ</li>
            <li>Latest Posts</li>
            <li>Order Track</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-5">
            Newsletter
          </h3>

          <p className="text-sm mb-4">
            Enter your email to receive our latest updates about our products.
          </p>

          <div className="flex flex-col gap-3">
            <input
              type="email"
              className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-sm outline-none"
              placeholder="Your email address"
            />

            <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="flex flex-col items-center md:flex-row md:justify-between mt-12 pt-6 border-t border-gray-700 text-sm">
        <p>© 2024 TailGrids. Developed by Sibghatullah Zahid.</p>

        <div className="flex items-center gap-5 text-lg mt-4 md:mt-0">
          <FaFacebookF className="hover:text-white cursor-pointer" />
          <FaTwitter className="hover:text-white cursor-pointer" />
          <FaInstagram className="hover:text-white cursor-pointer" />
          <FaLinkedinIn className="hover:text-white cursor-pointer" />
        </div>
      </div>
    </footer>
  );
}
