"use client";

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { LayoutGrid, BarChart3, Users2, ShieldCheck, Map, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import LoginModal from '@/components/auth/login-modal';
import { signOut } from '@/app/actions/auth';
import { useRouter } from 'next/navigation';
import GuestListModal
    from '../auth/guestlist-modal';
import { CURRENTLY_SERVING_MARKETS } from '@/data/jersey-shore-markets';
import { blogPosts } from '@/content/blog-posts';
import { SITE_PHONE } from '@/lib/site-config';

const FOOTER_ACTIVE_MARKETS = CURRENTLY_SERVING_MARKETS.slice(0, 6);
const FOOTER_FEATURED_BLOG = blogPosts[0];

export default function RootLayout({
    children,
    dark = false,
}: {
    children: React.ReactNode;
    dark?: boolean;
}) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isGuestListModalOpen, setisGuestListModalOpen] = useState(false)
    const router = useRouter();

    // Check for login state on mount and when modal closes
    useEffect(() => {
        const checkAuth = () => {
            const cookies = document.cookie.split('; ');
            const hasDemoSession = cookies.some(c => c.startsWith('suite_demo_session=admin_active'));
            const hasSupaSession = cookies.some(c => c.startsWith('sb-')); // Basic check for Supabase cookie
            setIsLoggedIn(hasDemoSession || hasSupaSession);
        };
        checkAuth();
    }, [isLoginModalOpen]);

    const handleLogout = async () => {
        await signOut();
        setIsLoggedIn(false);
        router.push('/');
        router.refresh();
    };

    return (
        <div className={`min-h-screen flex flex-col ${dark ? 'bg-black text-white' : 'bg-background text-foreground'}`}>
            <header className={`fixed top-0 w-full z-50 border-b ${dark ? 'bg-black border-white/10' : 'bg-white border-black/5'}`}>
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <Link href="/" className="flex items-center group">
                        <img
                            src="/logo.png"
                            alt="Suite Capacity Logo"
                            className="h-10 md:h-12 w-auto transition-transform group-hover:scale-105"
                        />
                    </Link>

                    <nav className={`hidden md:flex items-center gap-6 text-sm font-black uppercase tracking-widest ${dark ? 'text-white' : 'text-primary'}`}>
                        <Link href="/invest" className={`px-3 py-2 rounded-lg transition-all active:scale-95 ${dark ? 'hover:bg-white/10' : 'hover:bg-primary/5'}`}>Invest</Link>
                        <button
                            onClick={() => setisGuestListModalOpen(true)}
                            className={`px-3 py-2 rounded-lg transition-all active:scale-95 ${dark ? 'hover:bg-white/10' : 'hover:bg-primary/5'}`}
                        >
                            Guest List
                        </button>
                        <Link href="/markets" className={`px-3 py-2 rounded-lg transition-all active:scale-95 ${dark ? 'hover:bg-white/10' : 'hover:bg-primary/5'}`}>Markets</Link>
                        <Link href="/solutions" className={`px-3 py-2 rounded-lg transition-all active:scale-95 ${dark ? 'hover:bg-white/10' : 'hover:bg-primary/5'}`}>Services</Link>
                        <Link href="/showcase" className={`px-3 py-2 rounded-lg transition-all active:scale-95 ${dark ? 'hover:bg-white/10' : 'hover:bg-primary/5'}`}>Properties</Link>
                        <Link href="/about" className={`px-3 py-2 rounded-lg transition-all active:scale-95 ${dark ? 'hover:bg-white/10' : 'hover:bg-primary/5'}`}>About</Link>
                        <Link href="/contact" className={`px-3 py-2 rounded-lg transition-all active:scale-95 ${dark ? 'hover:bg-white/10' : 'hover:bg-primary/5'}`}>Contact</Link>
                    </nav>

                    <div className="flex items-center gap-4">
                        {isLoggedIn ? (
                            <button
                                onClick={handleLogout}
                                className={`hidden sm:inline-block text-sm font-semibold px-4 py-2 rounded-lg transition-all active:scale-95 ${dark ? 'text-white hover:bg-white/10' : 'text-red-600 hover:bg-red-50'}`}
                            >
                                Logout
                            </button>
                        ) : (
                            <button
                                onClick={() => setIsLoginModalOpen(true)}
                                className={`hidden sm:inline-block text-sm font-semibold px-4 py-2 rounded-lg transition-all active:scale-95 ${dark ? 'text-white hover:bg-white/10' : 'text-black hover:bg-primary/5'}`}
                            >
                                Owner Login
                            </button>
                        )}
                        <Link href="/wizard">
                            <Button variant="intelligence" size="sm" className="hidden sm:inline-flex shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all active:scale-95">
                                STR Blueprint
                            </Button>
                        </Link>
                        <button
                            className={`md:hidden p-2 ${dark ? 'text-white' : 'text-black'}`}
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden bg-white border-t border-black/5 absolute top-20 left-0 w-full animate-in slide-in-from-top duration-300">
                        <nav className="flex flex-col p-6 gap-2 text-lg font-semibold">
                            <Link href="/invest" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 rounded-xl hover:bg-primary/5 active:bg-primary/10 transition-all text-primary font-bold">Invest</Link>
                            <Link href="/guest-list" className="px-4 py-3 rounded-xl hover:bg-primary/5 active:bg-primary/10 transition-all text-black">Guest List</Link>
                            <Link href="/markets" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 rounded-xl hover:bg-primary/5 active:bg-primary/10 transition-all text-black">Markets</Link>
                            <Link href="/solutions" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 rounded-xl hover:bg-primary/5 active:bg-primary/10 transition-all text-black">Services</Link>
                            <Link href="/showcase" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 rounded-xl hover:bg-primary/5 active:bg-primary/10 transition-all text-black">Properties</Link>
                            <Link href="/about" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 rounded-xl hover:bg-primary/5 active:bg-primary/10 transition-all text-black">About</Link>
                            <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 rounded-xl hover:bg-primary/5 active:bg-primary/10 transition-all text-black">Contact</Link>
                            <div className="pt-4 mt-2 border-t border-black/5 flex flex-col gap-4">
                                {isLoggedIn ? (
                                    <button
                                        onClick={() => {
                                            setIsMenuOpen(false);
                                            handleLogout();
                                        }}
                                        className="px-4 py-2 font-semibold text-red-600 text-left transition-colors"
                                    >
                                        Logout
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => {
                                            setIsMenuOpen(false);
                                            setIsLoginModalOpen(true);
                                        }}
                                        className="px-4 py-2 font-semibold text-black text-left transition-colors"
                                    >
                                        Owner Login
                                    </button>
                                )}
                                <Link href="/wizard" onClick={() => setIsMenuOpen(false)}>
                                    <Button variant="intelligence" className="w-full">STR Blueprint</Button>
                                </Link>
                            </div>
                        </nav>
                    </div>
                )}
            </header>

            <LoginModal
                isOpen={isLoginModalOpen}
                onClose={() => setIsLoginModalOpen(false)}
            />

            <GuestListModal
                isOpen={isGuestListModalOpen}
                onClose={() => setisGuestListModalOpen(false)}
            />

            <main className="flex-grow pt-20">
                <AnimatePresence mode="wait">
                    <motion.div
                        key="content"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </main>

            <footer className={`${dark ? 'bg-black border-white/10 text-white' : 'bg-card border-border text-foreground'} border-t py-12`}>
                <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="space-y-6">
                        <div className="space-y-4">
                            <div className="flex items-center">
                                <img
                                    src="/logo.png"
                                    alt="Suite Capacity Logo"
                                    className="h-16 w-auto"
                                />
                            </div>
                            <p className={`text-sm leading-relaxed ${dark ? 'text-white/60 font-medium' : 'text-primary font-bold'}`}>
                                Suite Capacity turns vacation rentals into professionally operated, passive-income properties. You own the asset—we handle everything else.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Contact</h4>
                            <p className="text-sm text-secondary-foreground leading-relaxed">
                                info@suitecapacity.com<br />
                                <a href={SITE_PHONE.telHref} className="hover:underline">
                                    {SITE_PHONE.displayIntl}
                                </a>
                                <br />
                                Central Command Center
                            </p>
                            <Link href="/contact" className="inline-block text-sm font-semibold text-primary hover:underline">
                                Contact form →
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Platform</h4>
                        <ul className="space-y-2 text-sm text-secondary-foreground">
                            <li><Link href="/invest" className="hover:text-primary transition-colors font-bold text-primary">STR Blueprint</Link></li>
                            <li><Link href="/platform/revenue-intelligence" className="hover:text-primary transition-colors">Revenue Intelligence</Link></li>
                            <li><Link href="/guest-list" className="hover:text-primary transition-colors">Guest List (Book Direct)</Link></li>
                            <li><Link href="/platform/deployment" className="hover:text-primary transition-colors">7-Day Deployment</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Markets</h4>
                        <ul className="space-y-2 text-sm text-secondary-foreground">
                            <li>
                                <Link href="/markets" className="hover:text-primary transition-colors font-bold text-primary">
                                    All Jersey Shore Markets
                                </Link>
                            </li>
                            {FOOTER_ACTIVE_MARKETS.map((market) => (
                                <li key={market.href}>
                                    <Link href={market.href} className="hover:text-primary transition-colors">
                                        {market.name}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link href="/markets" className="hover:text-primary transition-colors font-semibold text-primary/80">
                                    View all →
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm text-secondary-foreground">
                            <li>
                                <Link href="/blog" className="hover:text-primary transition-colors font-bold text-primary">
                                    Blog
                                </Link>
                            </li>
                            {FOOTER_FEATURED_BLOG && (
                                <li>
                                    <Link
                                        href={`/blog/f/${FOOTER_FEATURED_BLOG.slug}`}
                                        className="hover:text-primary transition-colors line-clamp-2"
                                    >
                                        {FOOTER_FEATURED_BLOG.title}
                                    </Link>
                                </li>
                            )}
                            <li>
                                <Link href="/blog" className="hover:text-primary transition-colors font-semibold text-primary/80">
                                    Latest insights →
                                </Link>
                            </li>
                            <li><Link href="/showcase" className="hover:text-primary transition-colors">Property Portfolio</Link></li>
                            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/case-studies" className="hover:text-primary transition-colors">Case Studies</Link></li>
                            <li><Link href="/case-studies/seaside-park-beach-home" className="hover:text-primary transition-colors">Seaside Park case study</Link></li>
                            <li><Link href="/case-studies/jersey-shore-stay-boutique-hotel" className="hover:text-primary transition-colors">Boutique hotel case study</Link></li>
                            <li><Link href="/case-studies/lavallette-second-home" className="hover:text-primary transition-colors">Lavallette case study</Link></li>
                            <li><Link href="/jersey-shore-short-term-rental-laws" className="hover:text-primary transition-colors">STR laws by town</Link></li>
                            <li><Link href="/jersey-shore-airbnb-management-vs-evolve-vacasa-awning" className="hover:text-primary transition-colors">Local vs national management</Link></li>
                        </ul>
                    </div>
                </div>
                <div className={`container mx-auto px-6 mt-12 pt-8 border-t flex justify-between items-center text-xs font-bold ${dark ? 'border-white/10 text-white/40' : 'border-border text-primary'}`}>
                    <p>© 2026 Suite Capacity. All rights reserved.</p>
                    <div className="flex flex-wrap gap-4 md:gap-6 justify-end">
                        <Link href="/privacy-policy" className="hover:text-primary transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms-of-service" className="hover:text-primary transition-colors">
                            Terms of Service
                        </Link>
                        <Link href="/sms-terms" className="hover:text-primary transition-colors">
                            SMS Terms
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
