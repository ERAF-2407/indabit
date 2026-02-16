"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import {
    Users,
    Search,
    Globe,
    Code2,
    Cpu,
    ShieldCheck,
    CheckCircle2
} from "lucide-react";

export function Services() {
    const recruitingFeatures = [
        {
            title: "Specialized Headhunting",
            titleEs: "Hunting Especializado",
            description: "We don't wait for talent; we find it where it lives.",
            descriptionEs: "No esperamos al talento, lo buscamos donde esté.",
            icon: Search
        },
        {
            title: "360° Validation",
            titleEs: "Validación 360°",
            description: "Deep technical and cultural evaluation.",
            descriptionEs: "Evaluación técnica y cultural profunda.",
            icon: CheckCircle2
        },
        {
            title: "Bilingual Interviews",
            titleEs: "Entrevistas Bilingües",
            description: "We ensure technical fluency in English & Spanish.",
            descriptionEs: "Garantizamos fluidez técnica en ambos idiomas.",
            icon: Globe
        },
        {
            title: "Assisted Onboarding",
            titleEs: "Onboarding Asistido",
            description: "We ensure talent success from day one.",
            descriptionEs: "Acompañamos el éxito del talento desde el día uno.",
            icon: Users
        }
    ];

    const factoryServices = [
        {
            title: "Architecture & Design",
            titleEs: "Arquitectura y Diseño",
            description: "From definition to scalable system design.",
            descriptionEs: "Desde la definición de arquitectura hasta el diseño escalable.",
            icon: Cpu
        },
        {
            title: "Custom Development",
            titleEs: "Desarrollo a Medida",
            description: "Web, APIs, Cloud, Microservices.",
            descriptionEs: "Web, APIs, Cloud, Microservicios.",
            icon: Code2
        },
        {
            title: "DevSecOps & Cloud",
            titleEs: "DevSecOps y Cloud",
            description: "Infrastructure, Security, and Automation.",
            descriptionEs: "Infraestructura, Seguridad y Automatización.",
            icon: ShieldCheck
        }
    ];

    return (
        <section id="services" className="py-24 bg-black text-black border-t border-white/10">
            <Container>
                <div className="bg-white text-black p-8 md:p-16 shadow-2xl space-y-32">
                    {/* Recruiting Boutique */}
                    <div>
                        <div className="mb-16">
                            <h2 className="text-sm font-mono text-neutral-500 mb-4 tracking-widest flex items-center">
                                <span className="w-2 h-2 bg-black/50 mr-2"></span>
                                02. RECRUITING BOUTIQUE
                            </h2>
                            <h3 className="text-3xl md:text-5xl font-bold text-black mb-2 tracking-tighter">
                                QUALITY OVER <span className="text-neutral-400">VOLUME</span>.
                            </h3>
                            <p className="text-xl md:text-2xl font-light text-neutral-600 mb-6">
                                CALIDAD SOBRE VOLUMEN.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {recruitingFeatures.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="group p-6 border border-black/10 hover:border-black/30 transition-colors bg-neutral-50"
                                >
                                    <div className="mb-4 text-neutral-600 group-hover:text-black transition-colors">
                                        <feature.icon size={24} />
                                    </div>

                                    <div className="mb-4">
                                        <h4 className="text-lg font-bold text-black">{feature.title}</h4>
                                        <p className="text-sm text-neutral-500 leading-relaxed font-mono">
                                            {feature.titleEs}
                                        </p>
                                    </div>

                                    <div className="space-y-2">
                                        <p className="text-sm text-neutral-600 leading-relaxed">
                                            {feature.description}
                                        </p>
                                        <p className="text-sm text-neutral-500 leading-relaxed italic">
                                            {feature.descriptionEs}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Consulting & Factory */}
                    <div>
                        <div className="mb-16">
                            <h2 className="text-sm font-mono text-neutral-500 mb-4 tracking-widest flex items-center">
                                <span className="w-2 h-2 bg-black/50 mr-2"></span>
                                03. CONSULTING & FACTORY
                            </h2>
                            <h3 className="text-3xl md:text-5xl font-bold text-black mb-2 tracking-tighter">
                                BOUTIQUE ENGINEERING <span className="text-neutral-400">SOLUTIONS</span>.
                            </h3>
                            <p className="text-xl md:text-2xl font-light text-neutral-600 mb-6">
                                SOLUCIONES DE INGENIERÍA BOUTIQUE.
                            </p>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-neutral-600 leading-relaxed max-w-4xl">
                                <p>
                                    Beyond recruiting, we are your technical partner to design, build, and operate modern software systems. Robust, scalable, and easy to maintain.
                                </p>
                                <p className="italic">
                                    Además del recruiting, somos tu partner técnico para diseñar, construir y operar sistemas de software modernos. Soluciones robustas, escalables y simples de mantener.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {factoryServices.map((service, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="relative overflow-hidden group p-8 border border-black/10 hover:border-black/30 transition-colors bg-neutral-50"
                                >
                                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-black/5 rounded-full filter blur-2xl group-hover:bg-black/10 transition-colors"></div>

                                    <h4 className="text-xl font-bold text-black mb-1 flex items-center">
                                        <service.icon className="mr-3 text-neutral-500 group-hover:text-black transition-colors" size={20} />
                                        {service.title}
                                    </h4>
                                    <p className="text-sm font-mono text-neutral-500 mb-4 ml-8">
                                        {service.titleEs}
                                    </p>

                                    <div className="space-y-2 ml-8">
                                        <p className="text-neutral-600 leading-relaxed text-sm">
                                            {service.description}
                                        </p>
                                        <p className="text-neutral-500 leading-relaxed text-sm italic">
                                            {service.descriptionEs}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
