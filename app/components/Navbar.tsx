import React from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { HiOutlineMenuAlt3 } from "react-icons/hi";

const Navbar: React.FC = () => {
  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-sm bg-white">
      {/* Logo */}
      <div className="flex items-center space-x-1">
        <span className="bg-blue-600 text-white font-bold px-2 py-1 rounded-md text-lg">
          med
        </span>
        <span className="text-black font-bold text-lg">mate</span>
      </div>

      {/* Navigation Links */}
      <ul className="hidden md:flex space-x-6 text-gray-800 font-medium">
        <li><Link href="/telehealth" className="hover:text-blue-600">Telehealth</Link></li>
        <li><Link href="/Prescriptions" className="hover:text-blue-600">Prescriptions</Link></li>
        <li><Link href="/MedicalCertificates" className="hover:text-blue-600">Medical Certificates</Link></li>
        <li><Link href="/pathology" className="hover:text-blue-600">Pathology</Link></li>
        <li><Link href="/weight-loss" className="hover:text-blue-600">Weight Loss</Link></li>
        <li><Link href="/delivery" className="hover:text-blue-600">Delivery</Link></li>
      </ul>

      {/* Buttons */}
      <div className="flex items-center space-x-3">
       <div className="flex items-center space-x-3">
      <Link href="/get">
        <button className="flex items-center border border-blue-500 text-blue-600 px-4 py-2 rounded-full hover:bg-blue-50 transition">
          Get Started <FiArrowRight className="ml-2" />
        </button>
      </Link>
    </div>
        <a href="/login">
  <button className="border border-gray-300 bg-gray-50 px-4 py-2 rounded-full hover:bg-gray-100">
    Login
  </button>
</a>

        <button className="md:hidden border border-gray-300 p-2 rounded-full">
          <HiOutlineMenuAlt3 className="text-xl" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
