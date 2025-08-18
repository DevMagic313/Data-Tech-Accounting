
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronDown } from 'lucide-react';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

interface DropdownItem {
  name: string;
  href: string;
}

interface NavItem {
  name: string;
  href?: string;
  dropdown?: DropdownItem[];
}

const navigationItems: NavItem[] = [
  { name: 'Home', href: '/' },
  {
    name: 'About',
    dropdown: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Team', href: '/team' },
    ]
  },
  {
    name: 'Services',
    dropdown: [
      { name: 'Web Development', href: '/services/web-development' },
      { name: 'Book Keeping', href: '/bookkeeping' },
      { name: 'Accounting', href: '/tax-services' },
      { name: 'Digital Marketing', href: '/services/digital-marketing' },
      { name: 'ERP Solutions', href: '/services/erp-solutions' },
    ]
  },
  {
    name: 'Industries',
    dropdown: [
      { name: 'Grocery Store', href: '/industries/grocery-store' },
      { name: 'Retail', href: '/industries/retail' },
      { name: 'Finance', href: '/industries/finance' },
      { name: 'Gas Stations', href: '/industries/gas-stations' },
    ]
  },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export const Navbar = () => {
  console.log('Navbar rendering');
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);

  const isActive = (path: string) => location.pathname === path;

  const navigate = useNavigate();
  
  const handleGetInTouch = () => {
    // Use React Router navigation instead of window.location
    // This prevents issues with client-side routing on Netlify
    navigate('/contact');
    setIsMobileMenuOpen(false);
  };

  const toggleMobileDropdown = (itemName: string) => {
    setOpenMobileDropdown(openMobileDropdown === itemName ? null : itemName);
  };

  return (
    <nav className="bg-gradient-to-r from-[hsl(var(--maroon-hsl))] via-[hsl(var(--teal-blue-hsl))] to-[hsl(var(--electric-blue-hsl))] shadow-lg border-b border-[hsl(var(--electric-blue-hsl)/50)] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-xl font-bold text-white hover:text-[hsl(var(--sunset-yellow-hsl))] transition-colors">
            Data Tech & Accounting
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center flex-1 ml-8">
            <NavigationMenu>
              <NavigationMenuList className="space-x-1">
                {navigationItems.map((item) => (
                  <NavigationMenuItem key={item.name}>
                    {item.dropdown ? (
                      <>
                        <NavigationMenuTrigger className="bg-transparent text-slate-200 hover:text-white hover:bg-[hsl(var(--maroon-hsl)/50)] data-[state=open]:text-[hsl(var(--sunset-yellow-hsl))] data-[state=open]:bg-[hsl(var(--maroon-hsl)/50)] h-10 px-4 py-2">
                          {item.name}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent className="bg-[hsl(var(--teal-blue-hsl))] backdrop-blur-sm border border-[hsl(var(--electric-blue-hsl))] shadow-xl rounded-md mt-2 min-w-[200px] z-50">
                          <div className="p-2">
                            {item.dropdown.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.name}
                                to={dropdownItem.href}
                                className="block px-4 py-3 text-sm text-slate-200 hover:text-white hover:bg-[hsl(var(--maroon-hsl)/70)] rounded-md transition-colors duration-200 border-b border-[hsl(var(--teal-blue-hsl)/30)] last:border-b-0"
                              >
                                {dropdownItem.name}
                              </Link>
                            ))}
                          </div>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <Link
                        to={item.href!}
                        className={`px-4 py-2 text-sm font-medium transition-colors rounded-md h-10 flex items-center ${
                          isActive(item.href!)
                            ? 'text-[hsl(var(--sunset-yellow-hsl))] bg-[hsl(var(--maroon-hsl)/50)]'
                            : 'text-slate-200 hover:text-white hover:bg-slate-800/50'
                        }`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>
          
          {/* Desktop CTA Button */}
          <div className="hidden lg:block">
            <Button 
              className="bg-[hsl(var(--hot-pink-hsl))] hover:bg-[hsl(var(--hot-pink-hsl)/80)] transition-colors text-white font-medium"
              onClick={handleGetInTouch}
            >
              Get in Touch
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-200 hover:text-white focus:outline-none p-2"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[hsl(var(--maroon-hsl))]/95 backdrop-blur-sm border-t border-[hsl(var(--teal-blue-hsl))]">
            <div className="px-2 pt-2 pb-3 space-y-1 max-h-96 overflow-y-auto">
              {navigationItems.map((item) => (
                <div key={item.name}>
                  {item.dropdown ? (
                    <Collapsible
                      open={openMobileDropdown === item.name}
                      onOpenChange={() => toggleMobileDropdown(item.name)}
                    >
                      <CollapsibleTrigger className="flex items-center justify-between w-full px-3 py-2 text-base font-medium text-slate-200 hover:text-white hover:bg-[hsl(var(--maroon-hsl)/70)] rounded-md transition-colors">
                        {item.name}
                        <ChevronDown className={`w-4 h-4 transition-transform ${
                          openMobileDropdown === item.name ? 'rotate-180' : ''
                        }`} />
                      </CollapsibleTrigger>
                      <CollapsibleContent className="pl-4 space-y-1">
                        {item.dropdown.map((dropdownItem) => (
                          <Link
                            key={dropdownItem.name}
                            to={dropdownItem.href}
                            className="block px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-[hsl(var(--maroon-hsl)/70)] rounded-md transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {dropdownItem.name}
                          </Link>
                        ))}
                      </CollapsibleContent>
                    </Collapsible>
                  ) : (
                    <Link
                      to={item.href!}
                      className={`block px-3 py-2 text-base font-medium transition-colors rounded-md ${
                        isActive(item.href!)
                          ? 'text-[hsl(var(--sunset-yellow-hsl))] bg-[hsl(var(--teal-blue-hsl))/30]'
                          : 'text-slate-200 hover:text-white hover:bg-slate-700/50'
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              
              {/* Mobile CTA Button */}
              <div className="px-3 py-2 pt-4 border-t border-[hsl(var(--teal-blue-hsl))/30] mt-4">
                <Button 
                  className="w-full bg-[hsl(var(--hot-pink-hsl))] hover:bg-[hsl(var(--hot-pink-hsl)/80)] text-white font-medium"
                  onClick={handleGetInTouch}
                >
                  Get in Touch
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
