import React from 'react'
import Title from './Title'
import { ourSpecsData } from '@/assets/assets'
import { Mail, Send } from 'lucide-react'

const OurSpecs = () => {

    return (
        <div className='px-6 my-20 max-w-7xl mx-auto'>
            {/* Main Section Title */}
            <div className='text-center mb-16'>
                <h2 className='text-3xl md:text-4xl font-bold text-slate-900 mb-4'>
                    Why Choose NEXUS
                </h2>
                <p className='text-slate-600 max-w-2xl mx-auto'>
                    Experience excellence with our industry-leading services designed to give you peace of mind every step of the way.
                </p>
            </div>

            {/* Specs Grid */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20'>
                {
                    ourSpecsData.map((spec, index) => {
                        return (
                            <div key={index} className='group relative overflow-hidden rounded-2xl border border-gray-200 p-8 hover:border-blue-300 hover:shadow-lg transition-all duration-300 bg-white'>
                                {/* Background accent */}
                                <div className='absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity' style={{backgroundColor: spec.accent}}></div>
                                
                                {/* Icon */}
                                <div className='relative mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl text-white group-hover:scale-110 transition-transform' style={{ backgroundColor: spec.accent }}>
                                    <spec.icon size={24} strokeWidth={1.5} />
                                </div>

                                {/* Content */}
                                <h3 className='text-lg font-bold text-slate-900 mb-2'>{spec.title}</h3>
                                <p className='text-slate-600 text-sm leading-relaxed'>{spec.description}</p>
                            </div>
                        )
                    })
                }
            </div>

            {/* Newsletter Section - Integrated */}
            <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 to-blue-100/50 border border-blue-200 p-12 md:p-16'>
                
                {/* Background elements */}
                <div className='absolute top-0 right-0 w-80 h-80 bg-blue-300/10 rounded-full blur-3xl -mr-32 -mt-32'></div>
                <div className='absolute bottom-0 left-0 w-60 h-60 bg-blue-200/10 rounded-full blur-3xl -ml-20 -mb-20'></div>

                {/* Content */}
                <div className='relative z-10 max-w-2xl mx-auto text-center'>
                    <div className='inline-flex items-center justify-center w-12 h-12 bg-blue-600/20 rounded-full mb-4'>
                        <Mail size={24} className='text-blue-600' strokeWidth={1.5} />
                    </div>

                    <h2 className='text-3xl md:text-4xl font-bold text-slate-900 mb-3'>
                        Stay Updated
                    </h2>
                    <p className='text-slate-600 text-base mb-8'>
                        Subscribe to our newsletter for exclusive deals, new arrivals, and insider updates delivered straight to your inbox.
                    </p>

                    {/* Newsletter Form */}
                    <form className='flex flex-col sm:flex-row gap-3 max-w-md mx-auto' onSubmit={(e) => e.preventDefault()}>
                        <input 
                            className='flex-1 px-6 py-3.5 bg-white border border-blue-200 rounded-xl focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition-all text-slate-900 placeholder-slate-500' 
                            type="email" 
                            placeholder='Enter your email' 
                            required
                        />
                        <button className='px-6 py-3.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 whitespace-nowrap group/btn'>
                            Subscribe
                            <Send size={18} className='group-hover/btn:translate-x-1 transition-transform' strokeWidth={1.5} />
                        </button>
                    </form>

                    {/* Subtext */}
                    <p className='text-xs text-slate-500 mt-4'>
                        No spam, just the best deals and updates. Unsubscribe anytime.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default OurSpecs