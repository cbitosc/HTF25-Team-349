'use client'
import { ArrowRightIcon, Users, Zap, Heart, Award, Globe, TrendingUp, User, Cpu, Palette, Github } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { assets } from '@/assets/assets';

export default function About() {
    const stats = [
        { label: 'Active Users', value: '50K+', icon: Users },
        { label: 'Products Listed', value: '10K+', icon: TrendingUp },
        { label: 'Daily Orders', value: '5K+', icon: Zap },
        { label: 'Seller Satisfaction', value: '98%', icon: Heart },
    ];

    const values = [
        {
            icon: Globe,
            title: 'Global Reach',
            description: 'Connecting sellers and buyers across the world with seamless commerce solutions.'
        },
        {
            icon: Award,
            title: 'Quality First',
            description: 'We ensure every product meets our stringent quality standards before reaching customers.'
        },
        {
            icon: Zap,
            title: 'Innovation',
            description: 'Constantly evolving with cutting-edge technology to enhance your shopping experience.'
        },
        {
            icon: Heart,
            title: 'Customer Care',
            description: 'Your satisfaction is our priority with 24/7 dedicated support team.'
        },
    ];

    const team = [
        { name: 'Sarah Chen', role: 'Founder & CEO', icon: User },
        { name: 'Alex Rodriguez', role: 'CTO', icon: Cpu },
        { name: 'Priya Sharma', role: 'Head of Operations', icon: Award },
        { name: 'James Wilson', role: 'Lead Designer', icon: Palette },
    ];

    return (
        <div className='min-h-screen bg-white'>
            {/* Hero Section */}
            <section className='px-6 py-16 md:py-24 bg-gradient-to-br from-slate-50 to-blue-50'>
                <div className='max-w-5xl mx-auto text-center'>
                    <div className='inline-flex items-center gap-2 mb-6 px-4 py-2 bg-blue-100/50 border border-blue-300 rounded-full'>
                        <span className='w-2 h-2 bg-blue-600 rounded-full animate-pulse'></span>
                        <span className='text-sm font-medium text-blue-800'>About NEXUS</span>
                    </div>
                    
                    <h1 className='text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight'>
                        Revolutionizing <span className='text-blue-600'>Digital Commerce</span>
                    </h1>
                    
                    <p className='text-lg text-slate-600 max-w-2xl mx-auto mb-8'>
                        NEXUS is a cutting-edge marketplace platform empowering small businesses and entrepreneurs to reach global customers. Our mission is to democratize e-commerce and make it accessible to everyone.
                    </p>
                    
                    <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
                        <Link href='/shop' className='px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors inline-flex items-center gap-2'>
                            Explore Products
                            <ArrowRightIcon size={18} />
                        </Link>
                        <Link href='/create-store' className='px-8 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors'>
                            Become a Seller
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className='px-6 py-16 md:py-20'>
                <div className='max-w-6xl mx-auto'>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                        {stats.map((stat, index) => {
                            const Icon = stat.icon;
                            return (
                                <div key={index} className='p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 hover:border-blue-300 transition-colors'>
                                    <div className='w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4'>
                                        <Icon size={24} className='text-blue-600' />
                                    </div>
                                    <p className='text-4xl font-bold text-slate-900 mb-2'>{stat.value}</p>
                                    <p className='text-slate-600'>{stat.label}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className='px-6 py-16 md:py-20 bg-slate-50'>
                <div className='max-w-5xl mx-auto'>
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
                        {/* Image */}
                        <div className='relative'>
                            <div className='absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl blur-2xl opacity-20'></div>
                            <div className='relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100 p-12 flex items-center justify-center min-h-96'>
                                <Globe size={80} className='text-blue-600 opacity-30' />
                            </div>
                        </div>

                        {/* Content */}
                        <div>
                            <h2 className='text-4xl font-bold text-slate-900 mb-6'>Our Story</h2>
                            <div className='space-y-4 text-slate-600 leading-relaxed'>
                                <p>
                                    NEXUS was founded in 2023 with a simple vision: to empower small businesses and entrepreneurs by providing them with a world-class platform to sell their products globally.
                                </p>
                                <p>
                                    We recognized that many talented sellers were unable to reach their full potential due to complex setup processes and high barriers to entry. That's why we built NEXUS – a platform designed with simplicity, reliability, and growth in mind.
                                </p>
                                <p>
                                    Today, we're proud to serve thousands of sellers and millions of customers across multiple countries, continuously innovating to make digital commerce accessible and profitable for everyone.
                                </p>
                            </div>

                            <div className='mt-8'>
                                <Link href='/create-store' className='inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors'>
                                    Join Our Community
                                    <ArrowRightIcon size={18} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className='px-6 py-16 md:py-20'>
                <div className='max-w-6xl mx-auto'>
                    <div className='text-center mb-16'>
                        <h2 className='text-4xl font-bold text-slate-900 mb-4'>Our Core Values</h2>
                        <p className='text-lg text-slate-600'>These principles guide everything we do at NEXUS</p>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                        {values.map((value, index) => {
                            const Icon = value.icon;
                            return (
                                <div key={index} className='p-8 rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all group'>
                                    <div className='w-14 h-14 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform'>
                                        <Icon size={28} className='text-blue-600' />
                                    </div>
                                    <h3 className='text-xl font-bold text-slate-900 mb-3'>{value.title}</h3>
                                    <p className='text-slate-600 leading-relaxed'>{value.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className='px-6 py-16 md:py-20 bg-slate-50'>
                <div className='max-w-6xl mx-auto'>
                    <div className='text-center mb-16'>
                        <h2 className='text-4xl font-bold text-slate-900 mb-4'>Meet Our Team</h2>
                        <p className='text-lg text-slate-600'>Passionate individuals dedicated to your success</p>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
                        {team.map((member, index) => {
                            const Icon = member.icon;
                            return (
                                <div key={index} className='text-center p-8 rounded-2xl bg-white border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all'>
                                    <div className='w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4'>
                                        <Icon size={32} className='text-blue-600' />
                                    </div>
                                    <h3 className='text-xl font-bold text-slate-900 mb-1'>{member.name}</h3>
                                    <p className='text-slate-600 font-medium'>{member.role}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className='px-6 py-16 md:py-20'>
                <div className='max-w-4xl mx-auto'>
                    <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-12 md:p-16 text-center'>
                        <div className='absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl'></div>
                        <div className='absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl'></div>
                        
                        <div className='relative z-10'>
                            <h2 className='text-4xl font-bold text-white mb-4'>Ready to Join Us?</h2>
                            <p className='text-blue-100 text-lg mb-8 max-w-xl mx-auto'>
                                Whether you're looking to shop or sell, NEXUS is your perfect platform for growth and success.
                            </p>
                            <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
                                <Link href='/shop' className='px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors'>
                                    Start Shopping
                                </Link>
                                <Link href='/create-store' className='px-8 py-3 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-colors'>
                                    Become a Seller
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
