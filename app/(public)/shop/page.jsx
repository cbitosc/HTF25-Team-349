'use client'
import { Suspense, useState, useMemo } from "react"
import ProductCard from "@/components/ProductCard"
import { MoveLeftIcon } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { useSelector } from "react-redux"

 function ShopContent() {

    // get query params ?search=abc
    const searchParams = useSearchParams()
    const search = searchParams.get('search')
    const router = useRouter()

    const [selectedCategory, setSelectedCategory] = useState('All')

    const products = useSelector(state => state.product.list)

    // Get unique categories that actually have products
    const activeCategories = useMemo(() => {
        const categories = [...new Set(products.map(product => product.category))].filter(Boolean)
        return ['All', ...categories.sort()]
    }, [products])

    // Filter products by search and category
    const filteredProducts = useMemo(() => {
        let filtered = products

        // Apply search filter
        if (search) {
            filtered = filtered.filter(product =>
                product.name.toLowerCase().includes(search.toLowerCase())
            )
        }

        // Apply category filter
        if (selectedCategory !== 'All') {
            filtered = filtered.filter(product => product.category === selectedCategory)
        }

        return filtered
    }, [products, search, selectedCategory])

    const handleCategoryClick = (category) => {
        setSelectedCategory(category)
    }

    const handleBackClick = () => {
        setSelectedCategory('All')
        router.push('/shop')
    }

    return (
        <div className="min-h-[70vh] mx-6">
            <div className="max-w-7xl mx-auto">
                <h1 onClick={handleBackClick} className="text-2xl text-slate-500 my-6 flex items-center gap-2 cursor-pointer"> 
                    {(search || selectedCategory !== 'All') && <MoveLeftIcon size={20} />}  
                    All <span className="text-slate-700 font-medium">Products</span>
                </h1>

                {/* Category Navigation Bar */}
                {!search && activeCategories.length > 1 && (
                    <div className="mb-8 pb-4 border-b border-slate-200">
                        <div className="flex flex-wrap gap-3">
                            {activeCategories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => handleCategoryClick(category)}
                                    className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                                        selectedCategory === category
                                            ? 'bg-indigo-500 text-white shadow-md hover:bg-indigo-600'
                                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Products Grid */}
                <div className="grid grid-cols-2 sm:flex flex-wrap gap-6 xl:gap-12 mx-auto mb-32">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)
                    ) : (
                        <div className="col-span-2 w-full text-center py-16">
                            <p className="text-slate-500 text-lg">No products found in this category.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}


export default function Shop() {
  return (
    <Suspense fallback={<div>Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}