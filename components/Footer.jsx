import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import Image from 'next/image';
import { assets } from '@/assets/assets';

const Footer = () => {

    const linkSections = [
        {
            title: "PRODUCTS",
            links: [
                { text: "Kids Bags", path: '/' },
                { text: "Promotion Material", path: '/' },
                { text: "Google Workspace", path: '/' },
                { text: "Keychains", path: '/' },
            ]
        },
        {
            title: "COMPANY",
            links: [
                { text: "Home", path: '/' },
                { text: "Privacy Policy", path: '/' },
                { text: "Terms & Conditions", path: '/' },
            ]
        },
        {
            title: "SUPPORT",
            links: [
                { text: "Help Center", path: '/' },
                { text: "Contact Us", path: '/' },
                { text: "Become a Seller", path: '/' },
            ]
        }
    ];

    const contactInfo = [
        { icon: Phone, text: "+1-212-456-7890" },
        { icon: Mail, text: "contact@nexus.com" },
        { icon: MapPin, text: "794 Francisco, CA 94102" }
    ];

    const socialLinks = [
        { icon: Facebook, link: "https://www.facebook.com", name: "Facebook" },
        { icon: Instagram, link: "https://www.instagram.com", name: "Instagram" },
        { icon: Twitter, link: "https://twitter.com", name: "Twitter" },
        { icon: Linkedin, link: "https://www.linkedin.com", name: "LinkedIn" },
    ];

    return (
        <footer className="bg-slate-900 text-slate-100">
            <div className="px-6 py-16 max-w-7xl mx-auto">
                {/* Main Footer Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="inline-block mb-6">
                            <Image 
                                src={assets.NexusLogo || assets.FiblazeLogo || '/assets/image.png'}
                                alt="NEXUS"
                                width={140}
                                height={40}
                                className="h-8 w-auto"
                            />
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6">
                            Your ultimate destination for quality products and exceptional shopping experience. Discover innovation in every click.
                        </p>
                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            {socialLinks.map((social, i) => (
                                <a 
                                    key={i}
                                    href={social.link}
                                    className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                                    title={social.name}
                                >
                                    <social.icon size={18} strokeWidth={1.5} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link Sections */}
                    {linkSections.map((section, index) => (
                        <div key={index}>
                            <h4 className="font-semibold text-white mb-5 text-sm">{section.title}</h4>
                            <ul className="space-y-3">
                                {section.links.map((link, i) => (
                                    <li key={i}>
                                        <Link 
                                            href={link.path}
                                            className="text-slate-400 hover:text-blue-400 transition-colors text-sm"
                                        >
                                            {link.text}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Contact Column */}
                    <div>
                        <h4 className="font-semibold text-white mb-5 text-sm">CONTACT</h4>
                        <ul className="space-y-4">
                            {contactInfo.map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <item.icon size={18} className="text-blue-400 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                                    <span className="text-slate-400 text-sm">{item.text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-slate-800 pt-8">
                    {/* Bottom Info */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-slate-500 text-sm">
                            &copy; 2025 NEXUS. All rights reserved.
                        </p>
                        <div className="flex items-center gap-6">
                            <Link href="/" className="text-slate-400 hover:text-slate-300 text-sm transition-colors">
                                Privacy Policy
                            </Link>
                            <Link href="/" className="text-slate-400 hover:text-slate-300 text-sm transition-colors">
                                Terms of Service
                            </Link>
                            <Link href="/" className="text-slate-400 hover:text-slate-300 text-sm transition-colors">
                                Cookie Settings
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
