"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export function Header() {
    const [isOpen, setIsOpen] = React.useState(false);

    const navItems = [
        { name: "Manifesto", href: "#manifesto" },
        { name: "Services", href: "#services" },
        { name: "Stack", href: "#stack" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
            <Container>
                <div className="flex h-16 items-center justify-between">
                    <Link href="/" className="group flex items-center space-x-2">
                        <span className="text-xl font-bold tracking-tighter text-white">
                            indabit<span className="text-neutral-500">/</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-sm font-medium text-neutral-400 hover:text-white transition-colors"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                                }}
                            >
                                {/* Terminal-like hover effect could be added here */}
                                <span className="mr-1 opacity-0 group-hover:opacity-100">&gt;</span>
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-neutral-400 hover:text-white"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </Container>

            {/* Mobile Nav */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="md:hidden border-b border-white/10 bg-black"
                >
                    <Container className="py-4 space-y-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="block text-base font-medium text-neutral-400 hover:text-white"
                                onClick={(e) => {
                                    setIsOpen(false);
                                    e.preventDefault();
                                    document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                                }}
                            >
                                <span className="text-neutral-600 mr-2">&gt;</span>
                                {item.name}
                            </Link>
                        ))}
                    </Container>
                </motion.div>
            )}
        </header>
    );
}
