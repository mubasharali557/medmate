import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-600 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Logo & Description */}
        <div>
          <h1 className="text-2xl font-bold mb-4">
            med<span className="font-light">mate</span>
          </h1>
          <p className="text-sm mb-4">
            We acknowledge the Traditional Custodians of the land on which we operate and pay our respects to Elders past and present. We recognise their continuing connection to land, waters, and culture.
          </p>
          <div className="flex space-x-3 mb-2">
            <a href=""><img src="/t.jpg" alt="TikTok" className="w-5 h-5" /></a>
            <a href=""><img src="/i.jpg" alt="Instagram" className="w-5 h-5" /></a>
            <a href=""><img src="/f.jpg" alt="Facebook" className="w-5 h-5" /></a>
            <a href=""><img src="/y.jpg" alt="YouTube" className="w-5 h-5" /></a>
          </div>
          <p className="text-xs">© 2025 Medmate Australia Pty Ltd. All rights reserved.</p>
        </div>

        {/* Discover Section */}
        <div>
          <h2 className="font-semibold mb-3">Discover</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Telehealth Consults</a></li>
            <li><a href="#" className="hover:underline">Weight loss program</a></li>
            <li><a href="#" className="hover:underline">Online prescriptions</a></li>
            <li><a href="#" className="hover:underline">Medical certificates</a></li>
            <li><a href="#" className="hover:underline">Online psychologists</a></li>
            <li><a href="#" className="hover:underline">Pharmacy delivery</a></li>
          </ul>
        </div>

        {/* About Section */}
        <div>
          <h2 className="font-semibold mb-3">About Medmate</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">About Us</a></li>
            <li><a href="#" className="hover:underline">Our Team</a></li>
            <li><a href="#" className="hover:underline">Doctor jobs</a></li>
            <li><a href="#" className="hover:underline">Pharmacy Partners</a></li>
            <li><a href="#" className="hover:underline">Pharmacist Mentoring</a></li>
            <li><a href="#" className="hover:underline">For Developers</a></li>
            <li><a href="#" className="hover:underline">Our Partners</a></li>
            <li><a href="#" className="hover:underline">Contact Us</a></li>
          </ul>
        </div>

        {/* Popular Categories */}
        <div>
          <h2 className="font-semibold mb-3">Popular Categories</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Health Journal</a></li>
            <li><a href="#" className="hover:underline">Mental Health Medications</a></li>
            <li><a href="#" className="hover:underline">Urinary Tract Infection</a></li>
            <li><a href="#" className="hover:underline">FAQs</a></li>
          </ul>
        </div>

      </div>

      {/* Bottom Links */}
      <div className="mt-8 border-t border-blue-500 pt-4 text-xs flex flex-wrap justify-center gap-4">
        <a href="#" className="hover:underline">Privacy Policy</a>
        <a href="#" className="hover:underline">Terms</a>
        <a href="#" className="hover:underline">Sitemap</a>
        <a href="#" className="hover:underline">Contact Us</a>
      </div>
    </footer>
  );
};

export default Footer;
