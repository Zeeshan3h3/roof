import React, { useState, useEffect, useRef } from 'react';
import {
    Menu, X, Phone, Mail, MapPin, CheckCircle, ShieldCheck, Truck, Cog,
    Home, Building2, Wrench, Droplets, AlertTriangle, ArrowRight,
    ChevronLeft, ChevronRight, Star, Plus, Minus, Layers, Factory, MessageSquare, RefreshCw
} from 'lucide-react';

// DESIGN SYSTEM TOKENS //
// primary: #001938
// primary-container: #002E5D
// secondary: #006E25
// secondary-container: #80F98B
// surface: #F9F9FF
// surface-low: #EEF0F8
// surface-high: #E7EEFF
// surface-lowest: #FFFFFF

// SECTION: Navbar
const Navbar = ({ activeSection, scrolled, mobileMenuOpen, setMobileMenuOpen }) => {
    const navLinks = ['Home', 'About', 'Services', 'Products', 'DuroTech', 'AluBond', 'Contact'];

    return (
        <header className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'glass-nav border-b border-[#001938]/5 shadow-sm' : 'bg-transparent'}`}>
            <div className={`hidden lg:flex justify-between items-center px-8 py-2 text-[11px] font-medium tracking-wide transition-all duration-500 ${scrolled ? 'h-0 overflow-hidden opacity-0 py-0' : 'bg-red-600 text-yellow-400'}`}>
                <div className="flex gap-8">
                    <span className="flex items-center gap-2 hover:text-yellow-200 transition-colors"><Phone size={14} className="text-yellow-400" /> +91 90568-66636 / 66637</span>
                    <span className="flex items-center gap-2 hover:text-yellow-200 transition-colors"><Mail size={14} className="text-yellow-400" /> info@jindalroofingsolutions.com</span>
                </div>
                <div className="flex items-center gap-6">
                    <span className="flex items-center gap-2"><MapPin size={14} className="text-yellow-400" /> Z1-01010, Hazi Ratan Chownk, Bathinda, Punjab</span>
                    <a href="#contact" className="hidden sm:flex items-center gap-1 bg-[#28C940] hover:bg-[#1CA530] text-white px-3 py-1 rounded shadow-sm transition-colors font-bold uppercase text-[10px] tracking-wider">
                        Get Quote <ArrowRight size={12} className="ml-1" />
                    </a>
                </div>
            </div>

            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                <div className="flex justify-between items-center py-5">
                    <a href="#home" className="flex items-center gap-4 group">
                        <div className="w-12 h-12 bg-[#001938] rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                <polyline points="9 22 9 12 15 12 15 22" />
                            </svg>
                        </div>
                        <div className={`flex flex-col ${scrolled ? 'text-[#001938]' : 'text-white'} transition-colors duration-300`}>
                            <span className="text-2xl font-extrabold tracking-[-0.02em] leading-none">JINDAL</span>
                            <span className="text-[0.65rem] uppercase tracking-[0.1em] font-semibold opacity-70 mt-1">Roofing Solutions</span>
                        </div>
                    </a>

                    <nav className="hidden lg:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                className={`text-sm font-semibold transition-colors relative py-2 ${scrolled ? 'text-[#001938] hover:text-[#006E25]' : 'text-white/90 hover:text-white'}`}
                            >
                                {link}
                                {activeSection === link.toLowerCase() && (
                                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#006E25]"></span>
                                )}
                            </a>
                        ))}
                        <a href="#contact" className="ml-4 px-7 py-3 cta-gradient text-white text-sm font-bold rounded-lg hover:bg-white transition-all transform hover:-translate-y-0.5">
                            Technical Quote
                        </a>
                    </nav>

                    <button className={`lg:hidden p-2 rounded-lg ${scrolled ? 'text-[#001938]' : 'text-white'}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {mobileMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 w-full overflow-hidden transition-all duration-500 ease-in-out glass-nav border-t-0 shadow-xl max-h-screen opacity-100">
                    <div className="px-8 py-8 space-y-6">
                        {navLinks.map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`block text-xl font-bold tracking-tight py-2 transition-colors ${activeSection === link.toLowerCase() ? 'text-[#006E25]' : 'text-[#001938]'}`}
                            >
                                {link}
                            </a>
                        ))}
                        <div className="pt-8 mt-6 border-t border-[#001938]/10 flex flex-col gap-4">
                            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-center w-full py-4 cta-gradient text-white font-bold rounded-lg active:scale-95 transition-transform">
                                Get A Quote
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

// SECTION: Custom Hook
function useCounter(end, duration = 2000) {
    const [count, setCount] = useState(0);
    const nodeRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => { if (entries[0].isIntersecting) setIsVisible(true); }, { threshold: 0.1 });
        if (nodeRef.current) observer.observe(nodeRef.current);
        return () => { if (nodeRef.current) observer.unobserve(nodeRef.current); };
    }, []);

    useEffect(() => {
        if (!isVisible) return;
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
    }, [isVisible, end, duration]);

    return [count, nodeRef];
}

// SECTION: Hero
const Hero = () => {
    return (
        <section id="home" className="relative min-h-[95vh] flex items-center pt-32 pb-20 bg-[#001938] overflow-hidden">
            {/* Background Texture image */}
            <div className="absolute inset-0 z-0 opacity-25 mix-blend-overlay">
                <img src="/hero_aerial.png" alt="Premium Roofing" className="w-full h-full object-cover" />
            </div>

            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 w-full">

                {/* Asymmetric Structural Grid */}
                <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">

                    <div className="lg:col-span-6 animate-fade-in-up">
                        <div className="inline-flex items-center px-4 py-2 rounded-md bg-[#002E5D] text-[#80F98B] font-bold text-xs tracking-widest uppercase mb-8 border border-[#80F98B]/20">
                            Engineering Excellence
                        </div>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-[-0.02em] mb-8">
                            Built for the <br className="hidden sm:block" />
                            <span className="text-[#80F98B]">Extremes.</span>
                        </h1>

                        <p className="text-lg text-white/80 mb-12 max-w-lg leading-relaxed font-normal">
                            Architectural-grade roofing systems engineered for high tensile load and extreme thermal conditions. Industrial durability meets modern sophistication.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 mb-16">
                            <a href="#contact" className="px-8 py-4 cta-gradient text-white font-bold rounded-lg text-center transition-all transform hover:-translate-y-1">
                                Explore Solutions <ArrowRight size={18} className="inline ml-2" />
                            </a>
                            <a href="#products" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg text-center backdrop-blur-md transition-all">
                                Technical Specs
                            </a>
                        </div>
                    </div>

                    <div className="hidden lg:block lg:col-span-5 lg:col-start-8 relative z-20">
                        <div className="bg-[#FFFFFF] rounded-2xl p-2 pb-10 shadow-[0_40px_80px_rgba(0,0,0,0.5)] flex flex-col items-center transform translate-y-16">
                            <img src="/tile_slate.png" alt="Slate Tile Structure" className="w-full h-80 object-cover rounded-xl mb-8" />
                            <div className="w-full px-10 text-left">
                                <h4 className="text-[#001938] font-extrabold text-2xl tracking-[-0.01em] mb-2">Milano Series</h4>
                                <p className="text-[#444444] text-sm leading-relaxed">0.45mm Zinc-Alu core with Italian sand-coat finishing. 140kg bearing capacity.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Trust Metrics */}
            <div className="absolute bottom-0 left-0 w-full border-t border-[#FFFFFF]/10 bg-[#001938]/80 backdrop-blur-md py-6 hidden md:block z-10">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex justify-between items-center opacity-80">
                    <div className="flex gap-4 items-center">
                        <CheckCircle className="text-[#80F98B]" size={20} />
                        <span className="text-white text-sm font-semibold">ISO 9001 Certified</span>
                    </div>
                    <div className="flex gap-4 items-center">
                        <ShieldCheck className="text-[#80F98B]" size={20} />
                        <span className="text-white text-sm font-semibold">25-Year Warranty</span>
                    </div>
                    <div className="flex gap-4 items-center">
                        <Layers className="text-[#80F98B]" size={20} />
                        <span className="text-white text-sm font-semibold">5-Layer Protection</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

// SECTION: About Us
const About = () => {
    return (
        <section id="about" className="py-32 bg-[#F9F9FF] relative overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                <div className="grid lg:grid-cols-2 gap-20 items-start">

                    <div className="animate-fade-in-up">
                        <span className="text-xs font-bold tracking-widest uppercase text-[#006E25] mb-6 block">Company Profile</span>
                        <h2 className="text-4xl lg:text-5xl font-extrabold text-[#001938] tracking-[-0.02em] mb-10">Structural Integrity at Core.</h2>

                        <p className="text-lg text-[#444444] leading-relaxed mb-8 max-w-lg">
                            At Jindal Roofing Solutions, we approach roofing not as a cover, but as the primary defense mechanism of a structure. Our systems are assembled from premium synthetic resins and galvanized composites designed specifically to counter India's extreme thermal and monsoonal shifts.
                        </p>

                        {/* Staggered Indentation Blueprint List */}
                        <div className="space-y-10 mt-16 pl-4 border-l border-[#EEF0F8]">
                            <div className="relative">
                                <div className="absolute -left-9 top-1 w-10 h-10 bg-[#E7EEFF] rounded-full flex items-center justify-center text-[#001938] font-bold">1</div>
                                <h4 className="text-[#001938] font-extrabold text-xl mb-2">Material Science</h4>
                                <p className="text-[#444444] text-sm leading-relaxed max-w-sm">Polymers imported directly from specialized facilities ensuring 0% fading and 100% weather resistance.</p>
                            </div>
                            <div className="relative">
                                <div className="absolute -left-9 top-1 w-10 h-10 bg-[#E7EEFF] rounded-full flex items-center justify-center text-[#001938] font-bold">2</div>
                                <h4 className="text-[#001938] font-extrabold text-xl mb-2">Precision Installation</h4>
                                <p className="text-[#444444] text-sm leading-relaxed max-w-sm">Every overlap and screw point calculated and executed by engineers, not just contractors.</p>
                            </div>
                        </div>
                    </div>

                    {/* Asymmetric Overlap Image */}
                    <div className="relative ml-0 lg:ml-12 mt-12 lg:mt-0">
                        <div className="bg-[#E7EEFF] absolute -top-8 -left-8 w-full h-full rounded-2xl z-0"></div>
                        <img src="/about_team.png" alt="Jindal Engineering Team" className="relative z-10 w-full h-[600px] object-cover rounded-2xl shadow-[0_32px_48px_rgba(0,25,56,0.05)] grayscale-[0.2]" />

                        {/* Statistical Overlay Card */}
                        <div className="absolute -bottom-10 -right-4 sm:-right-10 bg-[#FFFFFF] p-8 rounded-xl shadow-[0_40px_60px_rgba(0,25,56,0.08)] z-20 w-72">
                            <div className="text-4xl font-extrabold text-[#001938] mb-1 tracking-[-0.02em]">500+</div>
                            <div className="text-xs font-bold uppercase tracking-widest text-[#006E25] mb-4">Industrial Projects</div>
                            <p className="text-sm text-[#444444] leading-relaxed">Successfully executed load-bearing installations across the subcontinent.</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

// SECTION: Services
const Services = () => {
    const services = [
        { title: 'Commercial Roofing', desc: 'Heavy-duty implementations for warehouses and factories.', icon: <Building2 size={28} strokeWidth={1.5} />, label: 'STRUCTURAL' },
        { title: 'Residential Systems', desc: 'Premium shingles and tiles with aesthetic and thermal superiority.', icon: <Home size={28} strokeWidth={1.5} />, label: 'AESTHETIC' },
        { title: 'Waterproofing', desc: 'Membrane application creating an impenetrable moisture barrier.', icon: <Droplets size={28} strokeWidth={1.5} />, label: 'DEFENSE' },
        { title: 'Restoration', desc: 'Surgical repair of existing infrastructure extending lifespan by decades.', icon: <Wrench size={28} strokeWidth={1.5} />, label: 'MAINTENANCE' }
    ];

    return (
        <section id="services" className="py-32 bg-[#EEF0F8]">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div className="max-w-2xl">
                        <span className="text-xs font-bold tracking-widest uppercase text-[#006E25] mb-6 block">Capabilities</span>
                        <h2 className="text-4xl lg:text-5xl font-extrabold text-[#001938] tracking-[-0.02em]">Engineered Services.</h2>
                    </div>
                    <p className="text-[#444444] text-lg max-w-sm">From raw material procurement to massive-scale deployment, we control the entire lifecycle.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {services.map((srv, idx) => (
                        <div key={idx} className="bg-[#FFFFFF] p-10 rounded-[1.5rem] shadow-[0_32px_48px_rgba(0,25,56,0.02)] hover:bg-[#F9F9FF] transition-colors duration-500 flex flex-col group">
                            <div className="flex justify-between items-start mb-16">
                                <div className="w-16 h-16 bg-[#E7EEFF] text-[#002E5D] rounded-xl flex items-center justify-center">
                                    {srv.icon}
                                </div>
                                <span className="text-[10px] font-bold tracking-[0.2em] text-[#6B7280] group-hover:text-[#001938] transition-colors">{srv.label}</span>
                            </div>
                            <h3 className="text-2xl font-extrabold text-[#001938] tracking-[-0.01em] mb-4">{srv.title}</h3>
                            <p className="text-[#444444] text-lg leading-relaxed">{srv.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
