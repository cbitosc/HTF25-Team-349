'use client';
import { PackageIcon, Search, ShoppingCart, Menu, X, Shield } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useUser, useClerk, UserButton, Protect } from "@clerk/nextjs";
import Image from "next/image";
import { assets } from "@/assets/assets";

const Navbar = () => {
  const { user } = useUser();
  const { openSignIn } = useClerk();
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const cartCount = useSelector((state) => state.cart.total);

  // Check banner visibility
  React.useEffect(() => {
    const checkBanner = () => {
      const banner = document.querySelector('[data-banner]');
      setBannerVisible(banner !== null);
    };
    
    checkBanner();
    const interval = setInterval(checkBanner, 100);
    return () => clearInterval(interval);
  }, []);

  const isAdmin =
    user &&
    process.env.NEXT_PUBLIC_ADMIN_EMAIL?.split(",").includes(
      user.primaryEmailAddress?.emailAddress
    );

  const handleSearch = (e) => {
    e.preventDefault();
    router.push(`/shop?search=${search}`);
  };

  return (
    <>
      {/* Banner Spacer */}
      <div className="h-12"></div>

      {/* Navbar Spacer */}
      <div className="h-20"></div>

      <nav className={`fixed ${bannerVisible ? 'top-12' : 'top-5'} left-1/2 -translate-x-1/2 z-50 w-full max-w-6xl px-4 pointer-events-none`}>
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/30 pointer-events-auto transition-all duration-300 hover:shadow-xl">
          <div className="flex justify-between items-center px-6 py-3.5">

            {/* Logo */}
            <Link
              href="/"
              className="flex-shrink-0 relative group transition-transform duration-300 hover:scale-105"
            >
              <Image
                src={assets.NexusLogo || "/assets/image.png"}
                alt="NEXUS logo"
                width={120}
                height={35}
                className="h-9 w-auto object-contain"
              />
              <Protect plan="plus">
                <span className="absolute -top-1 -right-6 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-sm">
                  PLUS
                </span>
              </Protect>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center justify-center space-x-1">
              {["Home", "Shop", "About", "Contact"].map((item) => (
                <Link
                  key={item}
                  href={`/${item === "Home" ? "" : item.toLowerCase()}`}
                  className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium text-sm relative group transition-all"
                >
                  {item}
                  <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300 rounded-full"></span>
                </Link>
              ))}
            </div>

            {/* Right Section */}
            <div className="hidden md:flex items-center space-x-3">
              {/* Search */}
              <form
                onSubmit={handleSearch}
                className="relative hidden lg:flex items-center"
              >
                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-44 px-4 py-2 pl-10 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all"
                />
                <Search
                  size={16}
                  className="absolute left-3 top-2.5 text-gray-400 group-focus-within:text-blue-500"
                />
              </form>

              {/* Admin Buttons */}
              {isAdmin && (
                <div className="hidden lg:flex items-center space-x-2 border-l border-gray-200/50 pl-3">
                  <Link
                    href="/store"
                    className="px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-sky-500 to-blue-600 rounded-full hover:shadow-md hover:scale-105 transition-all"
                  >
                    Store
                  </Link>
                  <Link
                    href="/admin"
                    className="px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full hover:shadow-md hover:scale-105 transition-all"
                  >
                    Admin
                  </Link>
                </div>
              )}

              {/* Cart */}
              <Link
                href="/cart"
                className="relative p-2 text-gray-700 hover:text-blue-600 hover:bg-gray-100 rounded-full transition-all group"
              >
                <ShoppingCart
                  size={20}
                  className="group-hover:scale-110 transition-transform"
                />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold text-white bg-gradient-to-r from-red-500 to-red-600 rounded-full shadow-sm">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Auth - Login Options */}
              {!user ? (
                <div className="hidden lg:flex items-center space-x-3 border-l border-gray-200/50 pl-4">
                  <button
                    onClick={openSignIn}
                    className="flex items-center space-x-1.5 px-3.5 py-2 text-sm font-medium text-gray-800 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all"
                  >
                    <ShoppingCart size={16} />
                    <span>Customer</span>
                  </button>
                  
                  <button
                    onClick={openSignIn}
                    className="flex items-center space-x-1.5 px-3.5 py-2 text-sm font-medium text-gray-800 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all"
                  >
                    <PackageIcon size={16} />
                    <span>Vendor</span>
                  </button>
                  
                  <button
                    onClick={openSignIn}
                    className="flex items-center space-x-1.5 px-3.5 py-2 text-sm font-medium text-gray-800 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all"
                  >
                    <Shield size={16} />
                    <span>Admin</span>
                  </button>
                </div>
              ) : (
                <UserButton
                  appearance={{
                    elements: { avatarBox: "w-8 h-8" },
                  }}
                >
                  <UserButton.MenuItems>
                    <UserButton.Action
                      labelIcon={<PackageIcon size={16} />}
                      label="My Orders"
                      onClick={() => router.push("/orders")}
                    />
                  </UserButton.MenuItems>
                </UserButton>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center space-x-2">
              <Link
                href="/cart"
                className="relative p-2 text-gray-700 hover:text-blue-600 hover:bg-gray-100 rounded-full transition-all"
              >
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold text-white bg-gradient-to-r from-red-500 to-red-600 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-gray-100 py-4 px-6 space-y-3 animate-in fade-in slide-in-from-top-2">
              {["Home", "Shop", "About", "Contact"].map((item) => (
                <Link
                  key={item}
                  href={`/${item === "Home" ? "" : item.toLowerCase()}`}
                  className="block px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-all"
                >
                  {item}
                </Link>
              ))}

              {isAdmin && (
                <div className="space-y-2 pt-2 border-t border-gray-100">
                  <Link
                    href="/store"
                    className="block px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-sky-500 to-blue-600 rounded-full hover:shadow-md transition-all"
                  >
                    Store
                  </Link>
                  <Link
                    href="/admin"
                    className="block px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full hover:shadow-md transition-all"
                  >
                    Admin
                  </Link>
                </div>
              )}

              <div className="pt-2 border-t border-gray-100">
                <form onSubmit={handleSearch} className="px-4 py-2">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full px-4 py-2 pl-10 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all"
                      required
                    />
                    <Search
                      size={16}
                      className="absolute left-3 top-2.5 text-gray-400"
                    />
                  </div>
                </form>
              </div>

              {!user ? (
                <div className="space-y-3 pt-2 border-t border-gray-100">
                  <button
                    onClick={openSignIn}
                    className="w-full flex items-center space-x-2 px-4 py-2.5 text-sm font-medium text-gray-800 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all"
                  >
                    <ShoppingCart size={16} />
                    <span>Customer Login</span>
                  </button>
                  
                  <button
                    onClick={openSignIn}
                    className="w-full flex items-center space-x-2 px-4 py-2.5 text-sm font-medium text-gray-800 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all"
                  >
                    <PackageIcon size={16} />
                    <span>Vendor Login</span>
                  </button>
                  
                  <button
                    onClick={openSignIn}
                    className="w-full flex items-center space-x-2 px-4 py-2.5 text-sm font-medium text-gray-800 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all"
                  >
                    <Shield size={16} />
                    <span>Admin Login</span>
                  </button>
                </div>
              ) : (
                <div className="px-4 py-2">
                  <UserButton>
                    <UserButton.MenuItems>
                      <UserButton.Action
                        labelIcon={<PackageIcon size={16} />}
                        label="My Orders"
                        onClick={() => router.push("/orders")}
                      />
                    </UserButton.MenuItems>
                  </UserButton>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
