'use client'
import { assets } from '@/assets/assets'
import { ArrowRightIcon, ChevronRightIcon, ShoppingBag, Tag } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import CategoriesMarquee from './CategoriesMarquee'

const Hero = () => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₹'

    return (
        <div className='mx-6'>
            <div className='max-w-7xl mx-auto my-10'>
                {/* Split Design Hero */}
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                    
                    {/* Left Column - Main CTA Section */}
                    <div className='lg:col-span-2'>
                        <div className='relative overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200 rounded-2xl group'>
                            {/* Subtle corner accent */}
                            <div className='absolute top-0 right-0 w-40 h-40 bg-blue-400/5 rounded-full blur-3xl'></div>
                            <div className='absolute bottom-0 left-0 w-32 h-32 bg-blue-300/5 rounded-full blur-2xl'></div>
                            
                            <div className='relative p-8 sm:p-12 min-h-80 flex flex-col justify-between'>
                                {/* Top Badge */}
                                <div className='inline-flex items-center gap-2 w-fit mb-6 px-3 py-1.5 bg-blue-200/50 border border-blue-300 rounded-lg'>
                                    <span className='w-2 h-2 bg-blue-600 rounded-full animate-pulse'></span>
                                    <span className='text-xs font-medium text-blue-800'>Free Shipping</span>
                                </div>

                                {/* Main Content */}
                                <div>
                                    <h1 className='text-4xl sm:text-5xl font-bold text-slate-900 leading-tight mb-4'>
                                        Items you'll love.
                                        <br />
                                        <span className='text-blue-600'>Prices you'll trust.</span>
                                    </h1>
                                    <p className='text-slate-600 text-sm sm:text-base max-w-md mb-8'>
                                        Discover curated collections with unbeatable prices. Orders above {currency}500 ship free.
                                    </p>
                                </div>

                                {/* CTA Button */}
                                <div>
                                    <button className='px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors inline-flex items-center gap-2 group/btn text-sm sm:text-base'>
                                        Shop Collection
                                        <ArrowRightIcon size={18} className='group-hover/btn:translate-x-1 transition-transform' />
                                    </button>
                                </div>

                                {/* Bottom info */}
                                <div className='border-t border-blue-200 pt-6 flex items-center justify-between'>
                                    <div>
                                        <p className='text-slate-500 text-xs mb-1'>Starting from</p>
                                        <p className='text-2xl font-bold text-slate-900'>{currency}149</p>
                                    </div>
                                    <div className='text-right'>
                                        <p className='text-slate-500 text-xs mb-1'>On all products</p>
                                        <p className='text-lg font-semibold text-blue-600'>Best Value</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Feature Stack */}
                    <div className='flex flex-col gap-6'>
                        {/* Card 1 - Best Products */}
                        <div className='relative overflow-hidden rounded-2xl group cursor-pointer'>
                            <div className='absolute inset-0 bg-gradient-to-br from-orange-100 to-orange-50 opacity-100'></div>
                            <div className='absolute -right-8 -bottom-8 w-24 h-24 bg-orange-200/40 rounded-full blur-xl'></div>
                            
                            <div className='relative p-6 min-h-40 flex flex-col justify-between'>
                                <div>
                                    <div className='w-10 h-10 bg-orange-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
                                        <ShoppingBag size={20} className='text-orange-600' strokeWidth={1.5} />
                                    </div>
                                    <h3 className='text-xl font-bold text-slate-900 mb-1'>Best Products</h3>
                                    <p className='text-slate-600 text-sm'>Trending & top-rated</p>
                                </div>
                                <button className='text-orange-600 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all'>
                                    Explore
                                    <ArrowRightIcon size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Card 2 - Discount */}
                        <div className='relative overflow-hidden rounded-2xl group cursor-pointer'>
                            <div className='absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-50 opacity-100'></div>
                            <div className='absolute -right-8 -bottom-8 w-24 h-24 bg-blue-200/40 rounded-full blur-xl'></div>
                            
                            <div className='relative p-6 min-h-40 flex flex-col justify-between'>
                                <div>
                                    <div className='w-10 h-10 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
                                        <Tag size={20} className='text-blue-600' strokeWidth={1.5} />
                                    </div>
                                    <h3 className='text-xl font-bold text-slate-900 mb-1'>20% Off</h3>
                                    <p className='text-slate-600 text-sm'>Limited time deal</p>
                                </div>
                                <button className='text-blue-600 font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all'>
                                    Claim Now
                                    <ArrowRightIcon size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Stats Bar */}
                <div className='mt-12 grid grid-cols-3 gap-4'>
                    <div className='text-center p-4 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors'>
                        <p className='text-2xl font-bold text-slate-900'>1</p>
                        <p className='text-xs text-slate-600 mt-1'>Products</p>
                    </div>
                    <div className='text-center p-4 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors'>
                        <p className='text-2xl font-bold text-slate-900'>2</p>
                        <p className='text-xs text-slate-600 mt-1'>Happy Buyers</p>
                    </div>
                    <div className='text-center p-4 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors'>
                        <p className='text-2xl font-bold text-slate-900'>24/7</p>
                        <p className='text-xs text-slate-600 mt-1'>Support</p>
                    </div>
                </div>
            </div>
            <CategoriesMarquee />
        </div>

    )
}

export default Hero
