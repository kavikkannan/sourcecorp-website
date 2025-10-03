'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Briefcase, LogIn, Menu, X } from 'lucide-react';
import Link from 'next/link';

const primaryBlueAccent = 'bg-[#1E40AF]';
const primaryBlueMedium = 'bg-[#1E293B]';

const NavItem = ({ 
  name, 
  href, 
  className = '', 
  onClick,
  ...props 
}: { 
  name: string; 
  href: string; 
  className?: string;
  onClick?: () => void;
  [key: string]: any;
}) => {
  const pathname = usePathname();
  const isActive = pathname === href;
  
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`block px-3 py-2 text-sm font-medium transition duration-200 rounded-lg ${
        isActive
          ? `${primaryBlueAccent} text-white shadow-lg`
          : 'text-gray-300 hover:text-white hover:bg-slate-700/50'
      } ${className}`}
      {...props}
    >
      {name}
    </Link>
  );
};
// ... (previous imports remain the same)

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Close menu when route changes
  const pathname = usePathname();
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const handleLogin = () => {
    console.log('Login clicked');
  };

  // Use a state to track if component is mounted (client-side)
  const [mounted, setMounted] = useState(false);
  
  // Set mounted to true after component mounts
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className={`sticky top-0 z-50 shadow-xl ${primaryBlueMedium}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center justify-between w-full">
            <Link href="/" className="flex items-center">
              <img 
                src="/images/sourcecorpLogo.png" 
                alt="SourceCorp Logo" 
                className="h-16 w-auto md:h-20 object-contain"
              />
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              <NavItem name="Home" href="/" />
              <NavItem name="Services" href="/services" />
              <NavItem name="Solutions" href="/solutions" />
              <NavItem name="Contact" href="/contact" />
              <button
                onClick={handleLogin}
                className="ml-4 flex items-center px-4 py-2 border border-orange-500 text-sm font-medium rounded-xl text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-200"
              >
                <LogIn className="w-4 h-4 mr-2" />
                LOGIN
              </button>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-300 hover:bg-slate-700/50 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
        isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="px-4 py-3 space-y-2 bg-[#1E293B] border-t border-slate-700/50">
          <NavItem 
            name="Home" 
            href="/" 
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-700/50"
          />
          <NavItem 
            name="Services" 
            href="/services" 
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-700/50"
          />
          <NavItem 
            name="Solutions" 
            href="/solutions" 
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-700/50"
          />
          <NavItem 
            name="Contact" 
            href="/contact" 
            className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-slate-700/50"
          />
          <div className="pt-2 border-t border-slate-700/30 mt-2">
            <button
              onClick={handleLogin}
              className="w-full flex items-center justify-center px-4 py-3 bg-orange-500/10 border border-orange-500/30 text-sm font-medium rounded-lg text-orange-400 hover:bg-orange-500/20 transition-all duration-200"
            >
              <LogIn className="w-4 h-4 mr-2" />
              LOGIN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
