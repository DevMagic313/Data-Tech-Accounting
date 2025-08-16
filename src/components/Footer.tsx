import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Mail } from 'lucide-react';

export const Footer = () => {
  console.log('Footer rendering');

  return (
    <footer className="bg-[hsl(var(--teal-blue-hsl))] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Data Tech & Accounting</h3>
            <p className="text-white font-medium mb-4">
              Empowering businesses with data-driven accounting solutions.
            </p>
            <p className="text-white font-medium mb-4">
              <span className="font-semibold">Call us:</span> 409-207-0445
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-6 h-6 text-[hsl(var(--electric-blue-hsl))] hover:text-[hsl(var(--sunset-yellow-hsl))] cursor-pointer" />
              <Twitter className="w-6 h-6 text-[hsl(var(--electric-blue-hsl))] hover:text-[hsl(var(--sunset-yellow-hsl))] cursor-pointer" />
              <Linkedin className="w-6 h-6 text-[hsl(var(--electric-blue-hsl))] hover:text-[hsl(var(--sunset-yellow-hsl))] cursor-pointer" />
              <Mail className="w-6 h-6 text-[hsl(var(--electric-blue-hsl))] hover:text-[hsl(var(--sunset-yellow-hsl))] cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><Link to="/bookkeeping" className="text-white hover:text-[hsl(var(--sunset-yellow-hsl))]">Bookkeeping</Link></li>
              <li><Link to="/tax-services" className="text-white hover:text-[hsl(var(--sunset-yellow-hsl))]">Tax Services</Link></li>
              <li><Link to="/data-analytics" className="text-white hover:text-[hsl(var(--sunset-yellow-hsl))]">Data Analytics</Link></li>
              <li><Link to="/payroll" className="text-white hover:text-[hsl(var(--sunset-yellow-hsl))]">Payroll</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-white hover:text-[hsl(var(--sunset-yellow-hsl))]">About</Link></li>
              <li><Link to="/testimonials" className="text-white hover:text-[hsl(var(--sunset-yellow-hsl))]">Testimonials</Link></li>
              <li><Link to="/faq" className="text-white hover:text-[hsl(var(--sunset-yellow-hsl))]">FAQ</Link></li>
              <li><Link to="/contact" className="text-white hover:text-[hsl(var(--sunset-yellow-hsl))]">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link to="/privacy-policy" className="text-white hover:text-[hsl(var(--sunset-yellow-hsl))]">Privacy Policy</Link></li>
              <li><Link to="/terms-of-service" className="text-white hover:text-[hsl(var(--sunset-yellow-hsl))]">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[hsl(var(--teal-blue-hsl)/30)] mt-8 pt-8 text-center">
          <p className="text-white">
            © {new Date().getFullYear()} Data Tech & Accounting. All rights reserved.
          </p>
        </div>


      </div>
    </footer>
  );
};
