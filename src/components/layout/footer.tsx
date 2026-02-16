import { Container } from "@/components/ui/container";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 py-12">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-2">
                        <Link href="/" className="inline-block mb-6">
                            <span className="text-xl font-bold tracking-tighter text-white">
                                indabit<span className="text-neutral-500">/</span>
                            </span>
                        </Link>
                        <p className="text-neutral-400 max-w-xs text-sm mb-2">
                            The rhythm of talent. The logic of the bit. Connecting top-tier IT talent with the best companies globally.
                        </p>
                        <p className="text-neutral-500 max-w-xs text-xs italic">
                            El ritmo del talento. La lógica del bit. Conectando el mejor talento IT con las mejores empresas globalmente.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4 text-sm">SITEMAP</h4>
                        <ul className="space-y-2 text-sm text-neutral-400">
                            <li><Link href="#manifesto" className="hover:text-white transition-colors">Manifesto</Link></li>
                            <li><Link href="#services" className="hover:text-white transition-colors">Services</Link></li>
                            <li><Link href="#stack" className="hover:text-white transition-colors">Stack</Link></li>
                            <li><Link href="#contact" className="hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4 text-sm">LEGAL</h4>
                        <ul className="space-y-2 text-sm text-neutral-400">
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-600">
                    <p>© {new Date().getFullYear()} Indabit Lab. All rights reserved.</p>
                    {/* Removed generic boilerplate and Next.js references */}
                </div>
            </Container>
        </footer>
    );
}
