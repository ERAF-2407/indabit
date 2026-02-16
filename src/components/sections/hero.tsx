"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function Hero() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end start"],
    });

    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
    const y = useTransform(scrollYProgress, [0, 0.5], [0, 50]);

    return (
        <section ref={targetRef} className="relative h-screen flex items-center justify-center overflow-hidden border-b border-white/10">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <div className="absolute inset-0 bg-black/60 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>

            <Container className="relative z-10">
                <motion.div
                    style={{ opacity, scale, y }}
                    className="max-w-5xl mx-auto text-center"
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 text-white mix-blend-difference"
                    >
                        THE RHYTHM OF <br className="hidden md:block" />
                        <span className="text-white relative inline-block">
                            TALENT
                            <span className="absolute -inset-1 blur-2xl bg-white/10 opacity-50"></span>
                        </span>.
                        <br />
                        THE LOGIC OF THE <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500 animate-pulse">
                            BIT
                        </span>.
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto mb-10 leading-relaxed font-light space-y-8"
                    >
                        <div>
                            <p>
                                Finding the exact pulse between business vision and technical execution.
                                <br />
                                <span className="text-white font-medium">We are not a mass-market agency.</span>
                                <br />
                                We are an IT Recruiting Boutique.
                            </p>
                        </div>

                        <div className="w-16 h-px bg-neutral-800 mx-auto"></div>

                        <div className="italic text-neutral-500">
                            <p>
                                Encontrando el pulso exacto entre la visión de negocio y la ejecución técnica.
                                <br />
                                <span className="text-neutral-300 font-medium">No somos una agencia masiva.</span>
                                <br />
                                Somos una IT Recruiting Boutique.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Button size="lg" className="w-full sm:w-auto hover:animate-pulse">
                            Start Project &gt;_
                        </Button>
                        <Button variant="outline" size="lg" className="w-full sm:w-auto">
                            View Profiles
                        </Button>
                    </motion.div>
                </motion.div>
            </Container>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white/50 to-transparent"></div>
            </motion.div>
        </section>
    );
}
