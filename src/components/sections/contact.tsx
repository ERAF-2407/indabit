"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Send } from "lucide-react";

export function Contact() {
    const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormState("submitting");
        // Simulate submission
        setTimeout(() => {
            setFormState("success");
        }, 1500);
    };

    return (
        <section id="contact" className="py-24 bg-black text-black border-t border-white/10 relative overflow-hidden">

            <Container className="relative z-10">
                <div className="bg-white text-black p-8 md:p-16 shadow-2xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-sm font-mono text-neutral-500 mb-4 tracking-widest flex items-center">
                                <span className="w-2 h-2 bg-black/50 mr-2"></span>
                                04. GET IN TOUCH
                            </h2>
                            <h3 className="text-4xl md:text-5xl font-bold text-black mb-2 tracking-tighter">
                                LET'S BUILD <br />
                                THE <span className="text-neutral-400">FUTURE</span>.
                            </h3>
                            <p className="text-xl md:text-2xl font-light text-neutral-600 mb-8">
                                CONSTRUYAMOS EL FUTURO.
                            </p>

                            <div className="space-y-4 text-neutral-600 mb-12 max-w-md">
                                <p>
                                    Whether you need elite talent or a full-scale engineering team, we are ready to deploy.
                                </p>
                                <p className="italic text-neutral-500">
                                    Ya sea que necesites talento de élite o un equipo de ingeniería completo, estamos listos para desplegar.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <Mail className="text-black mt-1 mr-4" size={20} />
                                    <div>
                                        <h4 className="text-black font-bold text-sm uppercase">Email</h4>
                                        <a href="mailto:contact@indabit.io" className="text-neutral-600 hover:text-black transition-colors block">
                                            contact@indabit.io
                                        </a>
                                        <a href="mailto:santiago@indabit.io" className="text-neutral-600 hover:text-black transition-colors block">
                                            santiago@indabit.io
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <MapPin className="text-black mt-1 mr-4" size={20} />
                                    <div>
                                        <h4 className="text-black font-bold text-sm uppercase">Global HQ</h4>
                                        <p className="text-neutral-600">
                                            Buenos Aires | Bariloche | Málaga
                                        </p>
                                        <p className="text-neutral-500 text-xs mt-1">
                                            LATAM • EUROPE • USA • EMIRATES
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-neutral-50 p-8 border border-black/5">
                            {formState === "success" ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="h-full flex flex-col items-center justify-center text-center py-12"
                                >
                                    <div className="w-16 h-16 bg-black/5 rounded-full flex items-center justify-center mb-6 text-green-600">
                                        <Send size={32} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-black mb-2">Message Transmitted.</h3>
                                    <p className="text-neutral-600">We will decode your request shortly.</p>
                                    <p className="text-neutral-500 text-sm italic mt-1">Decodificaremos su solicitud en breve.</p>
                                    <Button
                                        variant="outline"
                                        className="mt-8 border-black text-black hover:bg-black hover:text-white"
                                        onClick={() => setFormState("idle")}
                                    >
                                        Send Another
                                    </Button>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="name" className="text-xs font-mono text-neutral-500 uppercase">Name / Nombre</label>
                                            <input
                                                id="name"
                                                required
                                                type="text"
                                                className="w-full bg-white border border-black/10 p-3 text-black focus:outline-none focus:border-black/50 transition-colors"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="email" className="text-xs font-mono text-neutral-500 uppercase">Email</label>
                                            <input
                                                id="email"
                                                required
                                                type="email"
                                                className="w-full bg-white border border-black/10 p-3 text-black focus:outline-none focus:border-black/50 transition-colors"
                                                placeholder="john@company.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="interest" className="text-xs font-mono text-neutral-500 uppercase">Interest / Interés</label>
                                        <select
                                            id="interest"
                                            className="w-full bg-white border border-black/10 p-3 text-black focus:outline-none focus:border-black/50 transition-colors appearance-none"
                                        >
                                            <option>Recruiting / Staffing</option>
                                            <option>Software Development</option>
                                            <option>Consulting</option>
                                            <option>Other</option>
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-xs font-mono text-neutral-500 uppercase">Message / Mensaje</label>
                                        <textarea
                                            id="message"
                                            required
                                            rows={4}
                                            className="w-full bg-white border border-black/10 p-3 text-black focus:outline-none focus:border-black/50 transition-colors resize-none"
                                            placeholder="Tell us about your project..."
                                        ></textarea>
                                    </div>

                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full bg-black text-white hover:bg-neutral-800"
                                        disabled={formState === "submitting"}
                                    >
                                        {formState === "submitting" ? "Transmitting..." : "Initialize Connection"}
                                    </Button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
