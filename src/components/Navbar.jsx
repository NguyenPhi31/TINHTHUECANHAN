import React, { useState, useEffect } from 'react';
import { Menu, X, Code2, User, Briefcase, Mail, LogIn } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Giới thiệu', href: '/#hero', icon: <User size={18} /> },
    { name: 'Kỹ năng', href: '/#skills', icon: <Code2 size={18} /> },
    { name: 'Dự án', href: '/#projects', icon: <Briefcase size={18} /> },
    { name: 'Liên hệ', href: '/#contact', icon: <Mail size={18} /> },
  ];

  const isActive = (path) => location.pathname + location.hash === path;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-primary-500 p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
              <Code2 className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-primary-700 to-primary-500">
              DevPortfolio
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary-500 ${isActive(link.href) ? 'text-primary-600' : 'text-gray-600'}`}
              >
                {link.icon}
                {link.name}
              </a>
            ))}
            <Link
              to="/login"
              className="ml-4 px-5 py-2.5 rounded-full bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-all hover:shadow-lg hover:-translate-y-0.5"
            >
              Đăng nhập
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-all"
              >
                {link.icon}
                {link.name}
              </a>
            ))}
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-3 py-3 rounded-xl text-base font-medium text-white bg-gray-900 mt-4 mx-2 text-center justify-center shadow-md"
            >
              <LogIn size={18} />
              Đăng nhập Admin
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
