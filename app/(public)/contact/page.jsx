'use client'
import { Mail, Phone, MapPin, Send, Clock, MessageSquare, ArrowRightIcon, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setSubmitted(true);
        setTimeout(() => {
            setFormData({ name: '', email: '', subject: '', message: '' });
            setSubmitted(false);
        }, 3000);
    };

    const contactInfo = [
        {
            icon: Phone,
            title: 'Phone',
            info: '+91-9876543210',
            subtitle: 'Mon-Fri 9AM to 6PM IST'
        },
        {
            icon: Mail,
            title: 'Email',
            info: 'support@nexus.in',
            subtitle: 'We reply within 24 hours'
        },
        {
            icon: MapPin,
            title: 'Office',
            info: 'Hyderabad, Telangana 500001',
            subtitle: 'India'
        },
        {
            icon: Clock,
            title: 'Support',
            info: '24/7 Available',
            subtitle: 'Live chat & tickets'
        },
    ];

    const faqItems = [
        {
            question: 'How do I become a seller on NEXUS?',
            answer: 'Visit our Become a Seller page, fill out the registration form, and our team will review your application within 2-3 business days.'
        },
        {
            question: 'What payment methods do you accept?',
            answer: 'We accept all major credit cards, debit cards, UPI, net banking, and digital wallets for seamless transactions.'
        },
        {
            question: 'How long does delivery take?',
            answer: 'Standard delivery takes 3-5 business days. Express delivery options are available in selected areas for 24-48 hour delivery.'
        },
        {
            question: 'What is your return policy?',
            answer: 'We offer a 30-day return policy for all products in original condition. Simply initiate a return request from your orders page.'
        },
        {
            question: 'Is my payment information secure?',
            answer: 'Yes, we use industry-leading SSL encryption and comply with PCI-DSS standards to protect your financial information.'
        },
        {
            question: 'How can I track my order?',
            answer: 'Once your order ships, you\'ll receive a tracking number via email. You can also track it in real-time from your account.'
        },
    ];

    return (
        <div className='min-h-screen bg-white'>
            {/* Hero Section */}
            <section className='px-6 py-16 md:py-24 bg-gradient-to-br from-slate-50 to-blue-50'>
                <div className='max-w-5xl mx-auto text-center'>
                    <div className='inline-flex items-center gap-2 mb-6 px-4 py-2 bg-blue-100/50 border border-blue-300 rounded-full'>
                        <span className='w-2 h-2 bg-blue-600 rounded-full animate-pulse'></span>
                        <span className='text-sm font-medium text-blue-800'>Get in Touch</span>
                    </div>
                    
                    <h1 className='text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight'>
                        We're Here to <span className='text-blue-600'>Help You</span>
                    </h1>
                    
                    <p className='text-lg text-slate-600 max-w-2xl mx-auto'>
                        Have questions? Need assistance? Our dedicated support team is ready to help. Reach out to us anytime, and we'll get back to you as soon as possible.
                    </p>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className='px-6 py-16 md:py-20'>
                <div className='max-w-6xl mx-auto'>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                        {contactInfo.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div key={index} className='p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 hover:border-blue-300 hover:shadow-lg transition-all'>
                                    <div className='w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4'>
                                        <Icon size={24} className='text-blue-600' />
                                    </div>
                                    <h3 className='text-lg font-bold text-slate-900 mb-2'>{item.title}</h3>
                                    <p className='text-slate-900 font-semibold mb-1'>{item.info}</p>
                                    <p className='text-slate-600 text-sm'>{item.subtitle}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className='px-6 py-16 md:py-20 bg-slate-50'>
                <div className='max-w-6xl mx-auto'>
                    <div className='grid grid-cols-1 lg:grid-cols-3 gap-12'>
                        {/* Form */}
                        <div className='lg:col-span-2'>
                            <div className='bg-white rounded-3xl p-8 md:p-12 border border-gray-200'>
                                <h2 className='text-3xl font-bold text-slate-900 mb-2'>Send us a Message</h2>
                                <p className='text-slate-600 mb-8'>Fill out the form below and we'll get back to you shortly.</p>

                                {submitted ? (
                                    <div className='p-8 rounded-xl bg-green-50 border border-green-300'>
                                        <div className='flex items-center gap-3 mb-3'>
                                            <div className='w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white'>
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                            <h3 className='text-lg font-bold text-green-900'>Message Sent Successfully!</h3>
                                        </div>
                                        <p className='text-green-800'>Thank you for contacting us. We'll get back to you within 24 hours.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className='space-y-6'>
                                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                            <div>
                                                <label className='block text-sm font-semibold text-slate-900 mb-2'>Full Name</label>
                                                <input 
                                                    type='text' 
                                                    name='name'
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all'
                                                    placeholder='John Doe'
                                                />
                                            </div>
                                            <div>
                                                <label className='block text-sm font-semibold text-slate-900 mb-2'>Email Address</label>
                                                <input 
                                                    type='email' 
                                                    name='email'
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all'
                                                    placeholder='john@example.com'
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className='block text-sm font-semibold text-slate-900 mb-2'>Subject</label>
                                            <input 
                                                type='text' 
                                                name='subject'
                                                value={formData.subject}
                                                onChange={handleChange}
                                                required
                                                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all'
                                                placeholder='How can we help?'
                                            />
                                        </div>

                                        <div>
                                            <label className='block text-sm font-semibold text-slate-900 mb-2'>Message</label>
                                            <textarea 
                                                name='message'
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                rows='6'
                                                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all resize-none'
                                                placeholder='Tell us more about your inquiry...'
                                            ></textarea>
                                        </div>

                                        <button 
                                            type='submit'
                                            className='w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center justify-center gap-2'
                                        >
                                            Send Message
                                            <Send size={18} />
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>

                        {/* Sidebar Info */}
                        <div className='space-y-6'>
                            {/* Quick Links */}
                            <div className='bg-white rounded-2xl p-8 border border-gray-200'>
                                <h3 className='text-lg font-bold text-slate-900 mb-6'>Quick Links</h3>
                                <div className='space-y-3'>
                                    <Link href='/create-store' className='flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group'>
                                        <ArrowRightIcon size={18} className='text-blue-600 group-hover:translate-x-1 transition-transform' />
                                        <span className='font-medium text-slate-900'>Become a Seller</span>
                                    </Link>
                                    <Link href='/shop' className='flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group'>
                                        <ArrowRightIcon size={18} className='text-blue-600 group-hover:translate-x-1 transition-transform' />
                                        <span className='font-medium text-slate-900'>Browse Products</span>
                                    </Link>
                                    <Link href='/about' className='flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group'>
                                        <ArrowRightIcon size={18} className='text-blue-600 group-hover:translate-x-1 transition-transform' />
                                        <span className='font-medium text-slate-900'>About NEXUS</span>
                                    </Link>
                                </div>
                            </div>

                            {/* Response Time */}
                            <div className='bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200'>
                                <div className='flex items-start gap-3 mb-4'>
                                    <MessageSquare className='text-blue-600 flex-shrink-0 mt-1' size={20} />
                                    <div>
                                        <h4 className='font-bold text-slate-900'>Average Response Time</h4>
                                        <p className='text-slate-600 text-sm mt-1'>We typically respond within 2-4 hours during business hours.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className='px-6 py-16 md:py-20'>
                <div className='max-w-4xl mx-auto'>
                    <div className='text-center mb-16'>
                        <h2 className='text-4xl font-bold text-slate-900 mb-4'>Frequently Asked Questions</h2>
                        <p className='text-lg text-slate-600'>Find answers to common questions about NEXUS</p>
                    </div>

                    <div className='space-y-4'>
                        {faqItems.map((item, index) => (
                            <details key={index} className='group rounded-lg border border-gray-200 hover:border-blue-300 transition-colors'>
                                <summary className='flex items-center justify-between cursor-pointer p-6 font-semibold text-slate-900 hover:text-blue-600 transition-colors'>
                                    <span>{item.question}</span>
                                    <svg className='w-5 h-5 text-blue-600 group-open:rotate-180 transition-transform' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 14l-7 7m0 0l-7-7m7 7V3' />
                                    </svg>
                                </summary>
                                <div className='px-6 pb-6 text-slate-600 border-t border-gray-200'>
                                    {item.answer}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className='px-6 py-16 md:py-20 bg-slate-50'>
                <div className='max-w-4xl mx-auto'>
                    <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-12 md:p-16 text-center'>
                        <div className='absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl'></div>
                        <div className='absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl'></div>
                        
                        <div className='relative z-10'>
                            <h2 className='text-3xl md:text-4xl font-bold text-white mb-4'>Still have questions?</h2>
                            <p className='text-blue-100 text-lg mb-8 max-w-xl mx-auto'>
                                Our support team is always ready to assist. Don't hesitate to reach out!
                            </p>
                            <button className='px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors'>
                                Contact Support
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
