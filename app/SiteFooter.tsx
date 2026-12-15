"use client";

import React from "react";

const SiteFooter = () => {
    return (
        <footer className="relative w-full overflow-hidden bg-[#713600] text-[#FDFBD4]">

            {/* Top gold line */}
            <div className="mx-auto h-px w-[93%] bg-[#8A4300]" />

            <div className="mx-auto max-w-[1900px] px-8 py-12 sm:px-10 md:px-12 lg:px-16 xl:px-20">

                {/* Main footer */}
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.7fr_1fr_1.25fr] lg:gap-14">

                    {/* Brand */}
                    <div className="footer-item footer-item-1">
                        <div className="hidden md:block">
                            <img
                                src="/r11.webp"
                                alt="GSO Bridal Studio beauty salon and makeup academy in Balachaur"
                                width={190}
                                height={190}
                                loading="lazy"
                                decoding="async"
                                className="h-auto w-[190px] object-contain transition-all duration-500 group-hover:scale-105 group-hover:brightness-125"
                            />
                        </div>

                        <p className="mt-10 max-w-[520px] text-lg leading-relaxed text-[#6B4A2A]">
                            GSO Bridal Studio is a Balachaur bridal makeup and beauty
                            studio offering personalized bridal makeup, hairstyling,
                            party makeup, salon services, and professional beauty courses.
                        </p>

                        <div className="mt-10 flex items-center gap-5">
                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                                className="group flex h-16 w-16 items-center justify-center border border-[#FDFBD4]/[10] transition-all duration-300 hover:border-[#C05800]/50 hover:bg-[#C05800]/10"
                            >
                                <svg viewBox="0 0 24 24" className="h-8 w-8 fill-none stroke-[#C05800] transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(192,88,0,0.7)]" strokeWidth="1.8">
                                    <rect x="3" y="3" width="18" height="18" rx="5" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="17.5" cy="6.5" r="1" fill="#C05800" stroke="none" />
                                </svg>
                            </a>
                            <a
                                href="https://wa.me/919781265400"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="WhatsApp"
                                className="group flex h-16 w-16 items-center justify-center border border-[#FDFBD4]/[10] transition-all duration-300 hover:border-[#C05800]/50 hover:bg-[#C05800]/10"
                            >
                                <svg viewBox="0 0 24 24" className="h-8 w-8 fill-none stroke-[#C05800] transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(192,88,0,0.7)]" strokeWidth="1.8">
                                    <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Z" />
                                    <path d="M9 8.5c.3 1.7 1.5 3.2 3 4.2.7.4 1.5.7 2.3.8l1-1" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Explore */}
                    <div className="footer-item footer-item-2">
                        <h3 className="text-xl font-semibold tracking-[0.25em] text-[#C05800]">Explore</h3>
                        <div className="mt-9 space-y-5 text-lg text-[#6B4A2A]">
                            {[
                                ["Home", "/"],
                                ["About", "/about-us"],
                                ["Services", "/services"],
                                ["Packages", "/services"],
                                ["Our Work", "/our-work"],
                                ["Book Appointment", "/contact-us"],
                                ["Contact", "/contact-us"],
                            ].map(([label, href]) => (
                                <a key={label} href={href} className="flex items-center gap-3 transition-all duration-300 hover:translate-x-1 hover:text-[#C05800]">
                                    <span className="text-[#C05800]">—</span>{label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Signature Services */}
                    <div className="footer-item footer-item-3">
                        <h3 className="text-xl font-semibold tracking-[0.25em] text-[#C05800]">Signature Services</h3>
                        <div className="mt-9 space-y-5 text-lg text-[#6B4A2A]">
                            {["Bridal Makeup", "Bridal Hairstyling", "Pre-Bridal Beauty", "Engagement Makeup", "Reception & Party Makeup", "Custom Bridal Packages"].map((service) => (
                                <a key={service} href="/services" className="flex items-center gap-3 transition-all duration-300 hover:translate-x-1 hover:text-[#C05800]">
                                    <span className="text-[#C05800]">—</span>{service}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Visit Us */}
                    <div className="footer-item footer-item-4">
                        <h3 className="text-xl font-semibold tracking-[0.25em] text-[#C05800]">Visit Us</h3>
                        <div className="mt-9 space-y-7 text-lg text-[#6B4A2A]">
                            <a href="tel:+919781265400" className="block transition-all duration-300 hover:translate-x-1 hover:text-[#C05800]">
                                <span className="mb-1 block text-sm uppercase tracking-[0.2em] text-[#8A5A2B]">Phone</span>
                                +91 97812 65400
                            </a>
                            <a href="mailto:rajjpal33@gmail.com" className="block transition-all duration-300 hover:translate-x-1 hover:text-[#C05800]">
                                <span className="mb-1 block text-sm uppercase tracking-[0.2em] text-[#8A5A2B]">Email</span>
                                rajjpal33@gmail.com
                            </a>
                            <a href="https://maps.app.goo.gl/36g3yJB8tT1NUc8v9?g_st=iw" target="_blank" rel="noreferrer" className="block transition-all duration-300 hover:translate-x-1 hover:text-[#C05800]">
                                <span className="mb-1 block text-sm uppercase tracking-[0.2em] text-[#8A5A2B]">Studio</span>
                                Bulewal Morh, Near Kulwinder DJ, Balachaur-Bhaddi Road, Balachaur, Punjab 144521
                            </a>
                            <div>
                                <span className="mb-1 block text-sm uppercase tracking-[0.2em] text-[#8A5A2B]">Hours</span>
                                Sat – Sun · 9:00 AM – 8:00 PM
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom divider */}
                <div className="mt-16 h-px w-full bg-[#713600]" />

                {/* Copyright */}
                <div className="py-8">

                    <p className="text-base leading-relaxed text-[#795633] sm:text-lg">
                        © 2025 GSO Bridal Studio. All rights reserved.
                    </p>

                </div>

            </div>

            <style>{`
                @keyframes footerFadeUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }

                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .footer-item-1 {
                    animation: footerFadeUp 0.7s ease-out 0s forwards;
                }

                .footer-item-2 {
                    opacity: 0;
                    animation: footerFadeUp 0.7s ease-out 0.12s forwards;
                }

                .footer-item-3 {
                    opacity: 0;
                    animation: footerFadeUp 0.7s ease-out 0.24s forwards;
                }

                .footer-item-4 {
                    opacity: 0;
                    animation: footerFadeUp 0.7s ease-out 0.36s forwards;
                }
            `}</style>
        </footer>
    );
};

export default SiteFooter;
