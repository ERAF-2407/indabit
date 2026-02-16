"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";

export function Stack() {
    const stackCategories = [
        {
            category: "Engineering",
            categoryEs: "Ingeniería",
            items: ["Fullstack", "Frontend", "Backend", "Architecture"]
        },
        {
            category: "Operations",
            categoryEs: "Operaciones",
            items: ["DevOps", "DevSecOps", "Cloud Infra", "SRE"]
        },
        {
            category: "Data & Future",
            categoryEs: "Datos y Futuro",
            items: ["Data Science", "AI / ML", "Automations", "Analytics"]
        },
        {
            category: "Security & QA",
            categoryEs: "Seguridad y Calidad",
            items: ["Cybersecurity", "Tech Audit", "QA Manual/Auto", "UX/UI Design"]
        }
    ];

    return (
        <section id="stack" className="py-24 bg-black text-black border-t border-white/10">
            <Container>
                <div className="bg-white text-black p-8 md:p-16 shadow-2xl">
                    <div className="mb-16 text-center">
                        <span className="px-3 py-1 text-xs font-mono text-neutral-500 border border-neutral-200 rounded-full bg-neutral-100 mb-6 inline-block">
                            STACK_OVERVIEW
                        </span>
                        <h2 className="text-4xl md:text-6xl font-bold text-black mb-2 tracking-tighter">
                            THE <span className="font-mono text-3xl md:text-5xl text-neutral-400">&lt;STACK /&gt;</span>
                        </h2>
                        <p className="text-neutral-600 max-w-2xl mx-auto mb-4">
                            We operate across the entire technical spectrum. From core engineering to future-tech.
                        </p>
                        <p className="text-neutral-500 max-w-2xl mx-auto italic text-sm">
                            Operamos en todo el espectro técnico. Desde ingeniería central hasta tecnología del futuro.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200">
                        {stackCategories.map((cat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white p-8 hover:bg-neutral-50 transition-colors duration-300"
                            >
                                <h3 className="text-black font-bold mb-1 text-sm uppercase tracking-wider">
                    // {cat.category}
                                </h3>
                                <h4 className="text-neutral-400 font-bold mb-6 text-xs uppercase tracking-wider">
                    // {cat.categoryEs}
                                </h4>
                                <ul className="space-y-3">
                                    {cat.items.map((item, itemIdx) => (
                                        <li key={itemIdx} className="text-neutral-600 font-mono text-sm flex items-center">
                                            <span className="w-1.5 h-1.5 bg-neutral-300 mr-3 group-hover:bg-black transition-colors"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}
