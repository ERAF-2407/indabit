"use client";

import { motion, Variants } from "framer-motion";
import { Container } from "@/components/ui/container";

export function Manifesto() {
    const fadeInUp: Variants = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const staggerContainer: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    return (
        <section id="manifesto" className="py-24 bg-black border-b border-white/10">
            <Container>
                <div className="bg-white text-black p-8 md:p-16 shadow-2xl">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">

                        <div className="md:col-span-4">
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-100px" }}
                                variants={fadeInUp}
                                className="sticky top-32"
                            >
                                <h2 className="text-sm font-mono text-neutral-500 mb-4 tracking-widest flex items-center">
                                    <span className="w-2 h-2 bg-black/50 mr-2"></span>
                                    01. MANIFESTO
                                </h2>
                                <h3 className="text-3xl md:text-4xl font-bold text-black mb-6">
                                    INDABIT LAB
                                </h3>
                                <p className="text-neutral-500 font-mono text-sm leading-relaxed">
                                    Created: 2016
                                    <br />
                                    Origin: LatAm -&gt; Global
                                </p>
                            </motion.div>
                        </div>

                        <div className="md:col-span-8">
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-100px" }}
                                variants={staggerContainer}
                                className="space-y-16"
                            >
                                {/* English Content */}
                                <div className="space-y-12">
                                    <motion.div variants={fadeInUp}>
                                        <p className="text-xl md:text-2xl text-neutral-800 leading-relaxed font-light">
                                            <span className="font-semibold text-black">We understand code because we’ve lived it.</span> Founded by Santiago Wenceslao Osorio, Indabit Lab was born from a real-world necessity: finding the exact pulse between business vision and technical execution.
                                        </p>
                                    </motion.div>

                                    <motion.div variants={fadeInUp} className="pl-6 border-l-2 border-black/10">
                                        <h4 className="text-lg font-bold text-black mb-2">Audit rigor</h4>
                                        <p className="text-neutral-600">
                                            We audit talent with the rigor of someone who has built companies from the ground up. No operational fluff, just technical precision.
                                        </p>
                                    </motion.div>

                                    <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
                                        <div>
                                            <h4 className="text-black font-bold mb-2 flex items-center">
                                                <span className="text-neutral-400 mr-2">_</span>
                                                Technical Vision
                                            </h4>
                                            <p className="text-sm text-neutral-600">
                                                Connecting top-tier IT talent with traditional companies, Startups, and Big Tech.
                                            </p>
                                        </div>
                                        <div>
                                            <h4 className="text-black font-bold mb-2 flex items-center">
                                                <span className="text-neutral-400 mr-2">_</span>
                                                Global Reach
                                            </h4>
                                            <p className="text-sm text-neutral-600">
                                                Bilingual operations (English/Spanish). Presence in LatAm, Europe, and USA.
                                            </p>
                                        </div>
                                    </motion.div>
                                </div>

                                <div className="h-px bg-black/10 w-full"></div>

                                {/* Spanish Content */}
                                <div className="space-y-12">
                                    <motion.div variants={fadeInUp}>
                                        <p className="text-xl md:text-2xl text-neutral-800 leading-relaxed font-light">
                                            <span className="font-semibold text-black">Entendemos el código porque lo hemos vivido.</span> Fundada por Santiago Wenceslao Osorio, Indabit Lab nace de una necesidad real: encontrar el pulso exacto entre la visión de negocio y la ejecución técnica.
                                        </p>
                                    </motion.div>

                                    <motion.div variants={fadeInUp} className="pl-6 border-l-2 border-black/10">
                                        <h4 className="text-lg font-bold text-black mb-2">Rigor de auditoría</h4>
                                        <p className="text-neutral-600">
                                            Auditamos el talento con el rigor de quien ha construido empresas desde cero. Sin relleno operativo, solo precisión técnica.
                                        </p>
                                    </motion.div>

                                    <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
                                        <div>
                                            <h4 className="text-black font-bold mb-2 flex items-center">
                                                <span className="text-neutral-400 mr-2">_</span>
                                                Visión Tecnológica
                                            </h4>
                                            <p className="text-sm text-neutral-600">
                                                Conectamos el mejor talento IT con empresas tradicionales, Startups y Big Tech.
                                            </p>
                                        </div>
                                        <div>
                                            <h4 className="text-black font-bold mb-2 flex items-center">
                                                <span className="text-neutral-400 mr-2">_</span>
                                                Alcance Global
                                            </h4>
                                            <p className="text-sm text-neutral-600">
                                                Operamos de forma bilingüe (Inglés/Español) con un pie en Latinoamérica y otro en los mercados de España, Europa y Estados Unidos.
                                            </p>
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
