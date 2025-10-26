'use client'
import { PackageIcon, Search, ShoppingCart, Menu, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";
import {useUser, useClerk, UserButton, Protect} from "@clerk/nextjs"
import Image from 'next/image'
import { assets } from '@/assets/assets'

const Navbar = () => {

    const {user} = useUser()
    const {openSignIn} = useClerk()
    const router = useRouter();

    const [search, setSearch] = useState('')
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const cartCount = useSelector(state => state.cart.total)

    // Check if user is admin
    const isAdmin = user && process.env.NEXT_PUBLIC_ADMIN_EMAIL?.split(',').includes(user.primaryEmailAddress?.emailAddress)

    const handleSearch = (e) => {
        e.preventDefault()
        router.push(`/shop?search=${search}`)
    }

    return (
        <>
            {/* Spacer for banner */}
            <div className="h-12"></div>

            {/* Spacer for fixed navbar */}
            <div className="h-20"></div>
            
            <nav className="fixed top-13 left-1/2 -translate-x-1/2 z-50 w-full max-w-5xl px-4 pointer-events-none">
                <div className="bg-white/85 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/30 pointer-events-auto">
                    <div className="flex justify-between items-center px-6 py-3">
                        
                        {/* Logo */}
                        <Link href="/" className="flex-shrink-0 group relative hover:scale-105 transition-transform duration-300">
                            <Image 
                                src={assets.NexusLogo || '/assets/image.png'} 
                                alt="NEXUS logo" 
                                width={120} 
                                height={35} 
                                className="h-9 w-auto object-contain" 
                            />
                            <Protect plan='plus'>
                                <span className="absolute -top-1 -right-6 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-gradient-to-r from-emerald-400 to-cyan-500 text-white shadow-lg">
                                    PLUS
                                </span>
                            </Protect>
                        </Link>

                        {/* Desktop Navigation - Center */}
                        <div className="hidden lg:flex items-center justify-center space-x-1">
                            <Link href="/" className="px-4 py-2 text-gray-700 hover:text-indigo-600 font-medium text-sm transition-colors relative group">
                                Home
                                <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                            </Link>
                            <Link href="/shop" className="px-4 py-2 text-gray-700 hover:text-indigo-600 font-medium text-sm transition-colors relative group">
                                Shop
                                <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                            </Link>
                            <Link href="/" className="px-4 py-2 text-gray-700 hover:text-indigo-600 font-medium text-sm transition-colors relative group">
                                About
                                <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                            </Link>
                            <Link href="/" className="px-4 py-2 text-gray-700 hover:text-indigo-600 font-medium text-sm transition-colors relative group">
                                Contact
                                <span className="absolute bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                            </Link>
                        </div>

                        {/* Right Side - Search, Cart, Auth */}
                        <div className="hidden md:flex items-center space-x-3">
                            {/* Search Bar */}
                            <form onSubmit={handleSearch} className="relative hidden lg:flex items-center">
                                <div className="relative group">
                                    <input 
                                        type="text" 
                                        placeholder="Search products..." 
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="w-44 px-4 py-2 pl-10 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all text-sm"
                                        required
                                    />
                                    <Search size={16} className="absolute left-3 top-2.5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                                </div>
                            </form>

                            {/* Admin Links */}
                            {isAdmin && (
                                <div className="hidden lg:flex items-center space-x-2 border-l border-gray-200/50 pl-3">
                                    <Link href="/store" className="px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full hover:shadow-lg transition-all hover:scale-105 whitespace-nowrap">Store</Link>
                                    <Link href="/admin" className="px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-violet-500 to-purple-600 rounded-full hover:shadow-lg transition-all hover:scale-105 whitespace-nowrap">Admin</Link>
                                </div>
                            )}

                            {/* Cart */}
                            <Link href="/cart" className="relative p-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-full transition-all group">
                                <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
                                {cartCount > 0 && (
                                    <span className="absolute top-1 right-1 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold leading-none text-white bg-gradient-to-r from-red-500 to-red-600 rounded-full shadow-md">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>

                            {/* Auth */}
                            {!user ? (
                                <button 
                                    onClick={openSignIn} 
                                    className="px-5 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-full hover:shadow-lg hover:scale-105 transition-all text-sm font-semibold"
                                >
                                    Login
                                </button>
                            ) : (
                                <UserButton
                                    appearance={{
                                        elements: {
                                            avatarBox: 'w-8 h-8'
                                        }
                                    }}
                                >
                                    <UserButton.MenuItems>
                                        <UserButton.Action labelIcon={<PackageIcon size={16}/>} label="My Orders" onClick={()=> router.push('/orders')}/>
                                    </UserButton.MenuItems>
                                </UserButton>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center space-x-2">
                            <Link href="/cart" className="relative p-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-full transition-all">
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
                            <Link href="/" className="block px-4 py-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-lg transition-colors font-medium">
                                Home
                            </Link>
                            <Link href="/shop" className="block px-4 py-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-lg transition-colors font-medium">
                                Shop
                            </Link>
                            <Link href="/" className="block px-4 py-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-lg transition-colors font-medium">
                                About
                            </Link>
                            <Link href="/" className="block px-4 py-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-lg transition-colors font-medium">
                                Contact
                            </Link>
                            
                            {isAdmin && (
                                <div className="space-y-2 pt-2 border-t border-gray-100">
                                    <Link href="/store" className="block px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full hover:shadow-lg transition-all">Store</Link>
                                    <Link href="/admin" className="block px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-violet-500 to-purple-600 rounded-full hover:shadow-lg transition-all">Admin</Link>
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
                                            className="w-full px-4 py-2 pl-10 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-sm transition-all"
                                            required
                                        />
                                        <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
                                    </div>
                                </form>
                            </div>

                            {!user ? (
                                <button 
                                    onClick={openSignIn}
                                    className="w-full px-5 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-full hover:shadow-lg transition-all"
                                >
                                    Login
                                </button>
                            ) : (
                                <div className="px-4 py-2">
                                    <UserButton>
                                        <UserButton.MenuItems>
                                            <UserButton.Action labelIcon={<PackageIcon size={16}/>} label="My Orders" onClick={()=> router.push('/orders')}/>
                                        </UserButton.MenuItems>
                                    </UserButton>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </nav>
        </>
    )
}

export default Navbar