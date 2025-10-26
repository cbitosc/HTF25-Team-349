'use client'
import { usePathname } from "next/navigation"
import { HomeIcon, LayoutListIcon, SquarePenIcon, SquarePlusIcon, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const StoreSidebar = ({storeInfo}) => {

    const pathname = usePathname()

    const sidebarLinks = [
        { name: 'Dashboard', href: '/store', icon: HomeIcon },
        { name: 'Add Product', href: '/store/add-product', icon: SquarePlusIcon },
        { name: 'Manage Product', href: '/store/manage-product', icon: SquarePenIcon },
        { name: 'Orders', href: '/store/orders', icon: LayoutListIcon },
    ]

    return (
        <div className="flex-shrink-0 w-auto pointer-events-none">
            <div className="sticky top-24 left-0 pointer-events-auto p-4">
                <div className="bg-white/85 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/30 p-4 space-y-4 w-64 max-h-[calc(100vh-150px)] overflow-y-auto">
                    
                    {/* Home Button */}
                    <Link 
                        href="/" 
                        className="flex items-center justify-center p-3 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-all group"
                        title="Back to Home"
                    >
                        <HomeIcon size={20} className="group-hover:scale-110 transition-transform" />
                    </Link>

                    {/* Store Profile */}
                    <div className="flex flex-col gap-3 justify-center items-center py-3 border-t border-gray-100">
                        <Image 
                            className="w-12 h-12 rounded-full shadow-md ring-2 ring-cyan-100 object-cover" 
                            src={storeInfo?.logo} 
                            alt={storeInfo?.name} 
                            width={50} 
                            height={50} 
                        />
                        <div className="text-center">
                            <p className="text-gray-800 font-semibold text-sm line-clamp-2">{storeInfo?.name}</p>
                            <p className="text-gray-500 text-xs">Store Dashboard</p>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="space-y-1 border-t border-gray-100 pt-3">
                        {
                            sidebarLinks.map((link, index) => {
                                const isActive = pathname === link.href
                                return (
                                    <Link 
                                        key={index} 
                                        href={link.href} 
                                        className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-all group ${
                                            isActive 
                                                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg' 
                                                : 'text-gray-700 hover:bg-gray-100 hover:text-cyan-600'
                                        }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <link.icon size={18} className={`transition-transform ${isActive && 'group-hover:scale-110'}`} />
                                            <p className="font-medium text-sm">{link.name}</p>
                                        </div>
                                        {isActive && (
                                            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                        )}
                                    </Link>
                                )
                            })
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StoreSidebar