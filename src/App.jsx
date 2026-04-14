import React, { useState, useEffect, useRef } from 'react';
import {
    Menu, X, Phone, Mail, MapPin, CheckCircle, ShieldCheck, Truck, Cog,
    Home, Building2, Wrench, Droplets, AlertTriangle, ArrowRight,
    ChevronLeft, ChevronRight, Star, Plus, Minus, Layers, Factory, MessageSquare, RefreshCw
} from 'lucide-react';

// DESIGN SYSTEM TOKENS //
// primary: #2D68C4
// primary-container: #1F56A7
// secondary: #28C940
// secondary-container: #28C940
// surface: #F9F9FF
// surface-low: #EEF0F8
// surface-high: #E7EEFF
// surface-lowest: #FFFFFF

// SECTION: Navbar
const Navbar = ({ activeSection, scrolled, mobileMenuOpen, setMobileMenuOpen }) => {
    const navLinks = ['Home', 'About', 'Services', 'Products', 'DuroTech', 'AluBond', 'Contact'];

    return (
        <header className="fixed w-full z-50 transition-all duration-500 glass-nav border-b border-[#2D68C4]/10 shadow-sm">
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
                <div className="flex justify-between items-center py-4 transition-all duration-300">
                    <a href="#home" className="flex items-center gap-4 group">
                        <img src="/logo.png" alt="Jindal Roofing Solutions" className="h-10 lg:h-14 transition-all duration-300" />
                    </a>

                    <nav className="hidden lg:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                className="text-sm font-extrabold tracking-wide transition-colors relative py-2 text-[#1F56A7] hover:text-[#28C940]"
                            >
                                {link}
                                {activeSection === link.toLowerCase() && (
                                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#28C940]"></span>
                                )}
                            </a>
                        ))}
                        <a href="#contact" className="ml-4 px-7 py-3 cta-gradient text-white text-sm font-bold rounded-lg shadow-[0_10px_20px_rgba(45,104,196,0.2)] hover:-translate-y-0.5 transition-all transform">
                            Technical Quote
                        </a>
                    </nav>

                    <button className="lg:hidden p-2 rounded-lg text-[#2D68C4] hover:bg-[#2D68C4]/10 transition-colors" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {mobileMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 w-full overflow-hidden transition-all duration-500 ease-in-out glass-nav border-t-0 shadow-xl max-h-screen opacity-100">
                    <div className="px-8 py-8 space-y-6 mobile-logo-injected">
                        <div className="flex justify-center mb-8 border-b border-[#2D68C4]/10 pb-6">
                            <img src="/logo.png" alt="Jindal Roofing Solutions Logo" className="h-14 w-auto" />
                        </div>
                        {navLinks.map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`block text-xl font-bold tracking-tight py-2 transition-colors ${activeSection === link.toLowerCase() ? 'text-[#28C940]' : 'text-[#2D68C4]'}`}
                            >
                                {link}
                            </a>
                        ))}
                        <div className="pt-8 mt-6 border-t border-[#2D68C4]/10 flex flex-col gap-4">
                            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-center w-full py-4 cta-gradient text-white font-bold rounded-lg active:scale-95 transition-transform shadow-md">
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
        <section id="home" className="relative min-h-[95vh] flex items-center pt-32 pb-20 bg-[#2D68C4] overflow-hidden">
            {/* Background Texture image */}
            <div className="absolute inset-0 z-0 opacity-25 mix-blend-overlay">
                <img src="/hero_aerial.png" alt="Premium Roofing" className="w-full h-full object-cover" />
            </div>

            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 w-full">

                {/* Asymmetric Structural Grid */}
                <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">

                    <div className="lg:col-span-6 animate-fade-in-up">
                        <div className="inline-flex items-center px-4 py-2 rounded-md bg-[#1F56A7] text-[#28C940] font-bold text-xs tracking-widest uppercase mb-8 border border-[#28C940]/20">
                            Engineering Excellence
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-[-0.02em] mb-6 sm:mb-8">
                            Built for the <br className="hidden sm:block" />
                            <span className="text-[#28C940]">Extremes.</span>
                        </h1>

                        <p className="text-base sm:text-lg text-white/80 mb-10 sm:mb-12 max-w-lg leading-relaxed font-normal">
                            Architectural-grade roofing systems engineered for high tensile load and extreme thermal conditions. Industrial durability meets modern sophistication.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-12 sm:mb-16">
                            <a href="#contact" className="w-full sm:w-auto px-8 py-4 min-h-[44px] flex items-center justify-center cta-gradient text-white font-bold rounded-lg text-center shadow-[0_10px_20px_rgba(40,201,64,0.3)] transition-all transform hover:-translate-y-1">
                                Explore Solutions <ArrowRight size={18} className="inline ml-2" />
                            </a>
                            <a href="#products" className="w-full sm:w-auto px-8 py-4 min-h-[44px] flex items-center justify-center bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg text-center backdrop-blur-md transition-all">
                                Technical Specs
                            </a>
                        </div>
                    </div>

                    <div className="hidden lg:block lg:col-span-5 lg:col-start-8 relative z-20">
                        <div className="bg-[#FFFFFF] rounded-2xl p-2 pb-10 shadow-[0_40px_80px_rgba(0,0,0,0.5)] flex flex-col items-center transform translate-y-16">
                            <img src="/tile_slate.png" alt="Slate Tile Structure" className="w-full h-80 object-cover rounded-xl mb-8" />
                            <div className="w-full px-10 text-left">
                                <h4 className="text-[#2D68C4] font-extrabold text-2xl tracking-[-0.01em] mb-2">Milano Series</h4>
                                <p className="text-[#444444] text-sm leading-relaxed">0.45mm Zinc-Alu core with Italian sand-coat finishing. 140kg bearing capacity.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Trust Metrics */}
            <div className="absolute bottom-0 left-0 w-full border-t border-[#FFFFFF]/10 bg-[#2D68C4]/80 backdrop-blur-md py-6 hidden md:block z-10">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex justify-between items-center opacity-80">
                    <div className="flex gap-4 items-center">
                        <CheckCircle className="text-[#28C940]" size={20} />
                        <span className="text-white text-sm font-semibold">ISO 9001 Certified</span>
                    </div>
                    <div className="flex gap-4 items-center">
                        <ShieldCheck className="text-[#28C940]" size={20} />
                        <span className="text-white text-sm font-semibold">25-Year Warranty</span>
                    </div>
                    <div className="flex gap-4 items-center">
                        <Layers className="text-[#28C940]" size={20} />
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
                        <span className="text-xs font-bold tracking-widest uppercase text-[#28C940] mb-6 block">Company Profile</span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D68C4] tracking-[-0.02em] mb-6 sm:mb-10">Structural Integrity at Core.</h2>

                        <p className="text-base sm:text-lg text-[#444444] leading-relaxed mb-8 max-w-lg">
                            At Jindal Roofing Solutions, we approach roofing not as a cover, but as the primary defense mechanism of a structure. Our systems are assembled from premium synthetic resins and galvanized composites designed specifically to counter India's extreme thermal and monsoonal shifts.
                        </p>

                        {/* Staggered Indentation Blueprint List */}
                        <div className="space-y-10 mt-12 sm:mt-16 pl-4 border-l border-[#EEF0F8]">
                            <div className="relative">
                                <div className="absolute -left-9 top-1 w-10 h-10 bg-[#E7EEFF] rounded-full flex items-center justify-center text-[#2D68C4] font-bold">1</div>
                                <h4 className="text-[#2D68C4] font-extrabold text-xl mb-2">Material Science</h4>
                                <p className="text-[#444444] text-base leading-relaxed max-w-sm">Polymers imported directly from specialized facilities ensuring 0% fading and 100% weather resistance.</p>
                            </div>
                            <div className="relative">
                                <div className="absolute -left-9 top-1 w-10 h-10 bg-[#E7EEFF] rounded-full flex items-center justify-center text-[#2D68C4] font-bold">2</div>
                                <h4 className="text-[#2D68C4] font-extrabold text-xl mb-2">Precision Installation</h4>
                                <p className="text-[#444444] text-base leading-relaxed max-w-sm">Every overlap and screw point calculated and executed by engineers, not just contractors.</p>
                            </div>
                        </div>
                    </div>

                    {/* Asymmetric Overlap Image */}
                    <div className="relative ml-0 lg:ml-12 mt-12 lg:mt-0">
                        <div className="bg-[#E7EEFF] absolute -top-4 sm:-top-8 -left-4 sm:-left-8 w-full h-full rounded-2xl z-0"></div>
                        <img src="/about_team.png" alt="Jindal Engineering Team" className="relative z-10 w-full h-[400px] lg:h-[600px] object-cover rounded-2xl shadow-[0_32px_48px_rgba(0,25,56,0.05)] grayscale-[0.2]" />

                        {/* Statistical Overlay Card */}
                        <div className="absolute -bottom-6 sm:-bottom-10 right-0 sm:-right-10 bg-[#FFFFFF] p-6 sm:p-8 rounded-xl shadow-[0_40px_60px_rgba(0,25,56,0.08)] z-20 w-[90%] sm:w-72">
                            <div className="text-3xl sm:text-4xl font-extrabold text-[#2D68C4] mb-1 tracking-[-0.02em]">500+</div>
                            <div className="text-xs font-bold uppercase tracking-widest text-[#28C940] mb-3 sm:mb-4">Industrial Projects</div>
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
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-20 gap-6 sm:gap-8">
                    <div className="max-w-2xl">
                        <span className="text-xs font-bold tracking-widest uppercase text-[#28C940] mb-6 block">Capabilities</span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D68C4] tracking-[-0.02em]">Engineered Services.</h2>
                    </div>
                    <p className="text-[#444444] text-base sm:text-lg max-w-sm">From raw material procurement to massive-scale deployment, we control the entire lifecycle.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                    {services.map((srv, idx) => (
                        <div key={idx} className="bg-[#FFFFFF] p-8 md:p-10 rounded-[1.5rem] shadow-[0_32px_48px_rgba(0,25,56,0.02)] hover:bg-[#F9F9FF] transition-colors duration-500 flex flex-col group">
                            <div className="flex justify-between items-start mb-12 sm:mb-16">
                                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#E7EEFF] text-[#1F56A7] rounded-xl flex items-center justify-center">
                                    {srv.icon}
                                </div>
                                <span className="text-[10px] font-bold tracking-[0.2em] text-[#6B7280] group-hover:text-[#2D68C4] transition-colors">{srv.label}</span>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-extrabold text-[#2D68C4] tracking-[-0.01em] mb-4">{srv.title}</h3>
                            <p className="text-[#444444] text-base sm:text-lg leading-relaxed">{srv.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};


// SECTION: Products & Catalogue
const Products = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [selectedColor, setSelectedColor] = useState('Brick Red');

    const products = [
        { id: 1, name: 'Milano Series', cat: 'tile', img: '/tile_slate.png', load: '140kg', temp: '-20° to 70°C' },
        { id: 2, name: 'Heritage Wave', cat: 'tile', img: '/tile_wave.png', load: '120kg', temp: '-15° to 60°C' },
        { id: 3, name: 'Tudor Profile', cat: 'tile', img: '/tile_tudor.png', load: '135kg', temp: '-20° to 70°C' },
        { id: 4, name: 'Timberline Extrusion', cat: 'tile', img: '/tile_wood.png', load: '110kg', temp: '-10° to 55°C' },
        { id: 5, name: 'Classic Arch', cat: 'tile', img: '/tile_classic.png', load: '160kg', temp: '-30° to 80°C' }
    ];

    const filteredProducts = products;

    const durotechColors = [
        { name: 'Brick Red', hex: '#ba372a' },
        { name: 'Terracotta', hex: '#e66519' },
        { name: 'Crimson', hex: '#d91818' },
        { name: 'Cerulean', hex: '#5ba1c2' },
        { name: 'Navy', hex: '#164d85' },
        { name: 'Forest', hex: '#22733b' },
        { name: 'Ash', hex: '#8a9499' },
        { name: 'Charcoal', hex: '#4a5054' }
    ];

    const activeColorHex = durotechColors.find(c => c.name === selectedColor)?.hex || '#ba372a';

    return (
        <section id="products" className="py-32 bg-[#FFFFFF]">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">

                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-20 gap-6 sm:gap-8">
                    <div>
                        <span className="text-xs font-bold tracking-widest uppercase text-[#28C940] mb-4 sm:mb-6 block">Structural Inventory</span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D68C4] tracking-[-0.02em]">Engineered Components.</h2>
                    </div>

                    <div className="flex flex-wrap gap-3 sm:gap-4">
                        {['all', 'tile', 'durotech', 'alubond'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 sm:px-8 py-3 rounded-lg text-sm font-bold transition-all duration-300 w-full sm:w-auto ${activeTab === tab
                                    ? 'bg-[#1F56A7] text-[#FFFFFF]'
                                    : 'bg-[#F9F9FF] text-[#444444] hover:bg-[#EEF0F8] hover:text-[#2D68C4]'
                                    }`}
                            >
                                {tab === 'all' ? 'All Profiles' : tab === 'tile' ? 'Resin Series' : tab === 'durotech' ? 'DuroTech' : 'AluBond'}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Grid */}
                {(activeTab === 'all' || activeTab === 'tile') && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 sm:gap-8 mb-20 sm:mb-32">
                        {filteredProducts.map((prod, idx) => (
                            <div key={prod.id} className="bg-[#F9F9FF] rounded-[1.5rem] overflow-hidden group transition-all duration-500 hover:bg-[#EEF0F8] flex flex-col" style={{ animationDelay: `${idx * 100}ms` }}>
                                <div className="h-56 relative overflow-hidden bg-[#FFFFFF]">
                                    <img src={prod.img} alt={prod.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 mix-blend-multiply" />
                                    <div className="absolute inset-0 bg-[#2D68C4]/0 group-hover:bg-[#2D68C4]/10 transition-colors duration-300"></div>
                                </div>
                                <div className="p-8 flex flex-col flex-grow">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#1F56A7] mb-3">Profile Series</span>
                                    <h4 className="font-extrabold text-[#2D68C4] text-xl mb-6 tracking-[-0.01em]">{prod.name}</h4>

                                    <div className="mt-auto space-y-3">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-[#6B7280]">Load Rating</span>
                                            <span className="text-[#2D68C4] font-bold">{prod.load}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-[#6B7280]">Thermal</span>
                                            <span className="text-[#2D68C4] font-bold">{prod.temp}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Feature Block: DuroTech */}
                {(activeTab === 'all' || activeTab === 'durotech') && (
                    <div className="bg-[#2D68C4] rounded-[2rem] overflow-hidden shadow-[0_40px_80px_rgba(0,25,56,0.2)] mb-20 sm:mb-32 flex flex-col lg:flex-row animate-fade-in-up">

                        <div className="w-full lg:w-1/2 p-8 sm:p-12 lg:p-20 relative z-10 flex flex-col justify-center">
                            <span className="text-[#28C940] font-bold text-xs tracking-widest uppercase mb-4 sm:mb-6 block">Core Technology</span>
                            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6 sm:mb-8 tracking-[-0.02em] leading-[1.1]">
                                DuroTech UPVC <br className="hidden sm:block" /><span className="text-[#28C940]">Co-Extrusion</span>
                            </h3>
                            <p className="text-white/70 text-base sm:text-lg mb-8 sm:mb-12 leading-relaxed">
                                A four-layer architectural marvel. Engineered to drastically reduce heat absorption, eliminate corrosion in industrial zones, and provide 150kg impact resistance.
                            </p>

                            <div className="mb-12 bg-[#1F56A7]/50 p-8 rounded-2xl">
                                <h4 className="text-white font-bold mb-6 text-sm flex items-center gap-3">
                                    <span className="w-6 h-px bg-[#28C940]"></span>
                                    Select Material Finish
                                </h4>
                                <div className="flex flex-wrap gap-4">
                                    {durotechColors.map(color => (
                                        <button
                                            key={color.name}
                                            onClick={() => setSelectedColor(color.name)}
                                            className={`w-10 h-10 rounded-full transition-transform duration-300 ${selectedColor === color.name ? 'ring-2 ring-offset-4 ring-[#28C940] ring-offset-[#2D68C4] scale-110 shadow-[0_0_15px_rgba(128,249,139,0.3)]' : 'hover:scale-110 opacity-70 hover:opacity-100'}`}
                                            style={{ backgroundColor: color.hex }}
                                            aria-label={color.name}
                                        />
                                    ))}
                                </div>
                                <div className="mt-5 text-sm text-white/50 tracking-wide">Output Calibration: <span className="text-white font-bold">{selectedColor}</span></div>
                            </div>
                        </div>

                        <div className="w-full lg:w-1/2 relative bg-[#001127] flex items-center justify-center p-8 sm:p-12 pt-0 lg:pt-12 min-h-[300px] sm:min-h-[400px]">
                            {/* Interactive SVG Roof */}
                            <div className="relative w-full max-w-lg transform perspective-1000 rotate-x-[15deg] rotate-y-[-15deg] transition-transform duration-[1.5s] hover:rotate-x-0 hover:rotate-y-0 filter drop-shadow-[0_40px_60px_rgba(0,0,0,0.8)]">
                                <svg viewBox="0 0 400 300" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <defs>
                                        <linearGradient id="roofGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor={activeColorHex} />
                                            <stop offset="100%" stopColor={activeColorHex} stopOpacity="0.75" />
                                        </linearGradient>
                                        <pattern id="corrugation" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
                                            <path d="M0,0 Q10,10 20,0 T40,0" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="3" />
                                            <path d="M0,10 Q10,20 20,10 T40,10" fill="none" stroke="rgba(0,0,0,0.15)" strokeWidth="3" />
                                        </pattern>
                                    </defs>

                                    {/* Top Plane */}
                                    <path d="M 50,150 L 200,50 L 350,150 L 200,250 Z" fill="url(#roofGrad)" className="transition-colors duration-500" />
                                    <path d="M 50,150 L 200,50 L 350,150 L 200,250 Z" fill="url(#corrugation)" />
                                    {/* Thickness */}
                                    <path d="M 50,150 L 200,250 L 200,270 L 50,170 Z" fill={activeColorHex} opacity="0.7" className="transition-colors duration-500" />
                                    <path d="M 200,250 L 350,150 L 350,170 L 200,270 Z" fill={activeColorHex} opacity="0.4" className="transition-colors duration-500" />
                                    {/* Edges */}
                                    <path d="M 200,50 L 200,250" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                                    <path d="M 50,150 L 200,50" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
                                </svg>

                                {/* Blueprint Callouts */}
                                <div className="absolute -left-2 sm:-left-6 top-1/4 bg-[#1F56A7]/90 backdrop-blur-md px-3 sm:px-5 py-2 sm:py-3 rounded-lg text-white text-[10px] sm:text-xs font-bold flex items-center shadow-xl">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#28C940] mr-2 sm:mr-3"></div> 150kg Load
                                </div>
                                <div className="absolute -right-2 bottom-1/4 bg-[#1F56A7]/90 backdrop-blur-md px-3 sm:px-5 py-2 sm:py-3 rounded-lg text-white text-[10px] sm:text-xs font-bold flex items-center shadow-xl">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#28C940] mr-2 sm:mr-3"></div> UPVC Coated
                                </div>
                            </div>
                        </div>

                    </div>
                )}

                {/* Feature Block: AluBond */}
                {(activeTab === 'all' || activeTab === 'alubond') && (
                    <div className="bg-[#E7EEFF] rounded-[2rem] flex flex-col lg:flex-row items-stretch overflow-hidden animate-fade-in-up">

                        <div className="w-full lg:w-5/12 h-64 sm:h-80 lg:h-auto relative">
                            <img src="/alubond_hero.png" alt="AluBond Installation" className="w-full h-full object-cover mix-blend-multiply opacity-90" />
                        </div>

                        <div className="w-full lg:w-7/12 p-8 sm:p-12 lg:p-20 flex flex-col justify-center">
                            <span className="text-[#28C940] font-bold tracking-widest uppercase text-xs mb-4 sm:mb-6 block">Thermal Defense Systems</span>
                            <h3 className="text-3xl sm:text-4xl font-extrabold text-[#2D68C4] tracking-[-0.02em] mb-6 sm:mb-8">AluBond Multi-Layer <br className="hidden sm:block" />Insulation</h3>
                            <p className="text-[#444444] text-base sm:text-lg mb-8 sm:mb-12 leading-relaxed">
                                The ultimate thermal envelope for water tanks and industrial roofs. 100% aluminium on both sides flanking high-density air cells and venti layers.
                            </p>

                            <div className="space-y-6 mb-12 pl-6 border-l-4 border-[#1F56A7]">
                                <div>
                                    <strong className="block text-[#2D68C4] text-lg mb-1">Summer Output</strong>
                                    <span className="text-[#444444] block text-sm sm:text-base">Reflects 90% of radiant UV heat. Average 7°C internal reduction.</span>
                                </div>
                                <div>
                                    <strong className="block text-[#2D68C4] text-lg mb-1">Winter Equilibrium</strong>
                                    <span className="text-[#444444] block text-sm sm:text-base">Prevents freezing via trapped air pocket thermodynamics.</span>
                                </div>
                            </div>

                            <div>
                                <a href="#contact" className="inline-flex w-full sm:w-auto items-center justify-center px-8 py-4 min-h-[44px] bg-[#2D68C4] text-white font-bold rounded-lg hover:bg-[#1F56A7] transition-colors shadow-lg">
                                    Deploy AluBond Systems
                                </a>
                            </div>
                        </div>

                    </div>
                )}

            </div>
        </section>
    );
};


// SECTION: Why Choose Us
const WhyChooseUs = () => {
    const features = [
        { title: 'Absolute Discoloration Prevention', desc: 'Decade-long color stability guaranteed via specialized engineering.', icon: '1' },
        { title: 'Structural Relief', desc: 'Unprecedented rigidity-to-weight ratio minimizes required sub-structure.', icon: '2' },
        { title: 'Total Anti-Corrosion', desc: 'Immune to industrial chemical exposure and deep monsoonal oxidation.', icon: '3' },
    ];

    return (
        <section id="whyus" className="py-20 sm:py-32 bg-[#FFFFFF]">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                <div className="grid lg:grid-cols-2 gap-12 sm:gap-20 items-center">

                    <div className="animate-fade-in-up">
                        <span className="text-xs font-bold tracking-widest uppercase text-[#28C940] mb-4 sm:mb-6 block">Performance Metrics</span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D68C4] tracking-[-0.02em] mb-6 sm:mb-8 leading-[1.1]">
                            Engineered to <br className="hidden sm:block" />Outlast Expectations.
                        </h2>
                        <p className="text-[#444444] text-base sm:text-lg mb-10 sm:mb-16 leading-relaxed">
                            Standard structural cladding degrades. Our proprietary UPVC formulations do not. Below are the core advantages defining our material science superiority.
                        </p>

                        <div className="space-y-10 pl-6 border-l border-[#EEF0F8]">
                            {features.map((feat, idx) => (
                                <div key={idx} className="relative group">
                                    <div className="absolute -left-12 top-0 w-12 h-12 bg-[#28C940] rounded-full flex items-center justify-center text-[#2D68C4] font-bold text-lg shadow-sm transition-transform duration-300 group-hover:scale-110">
                                        {feat.icon}
                                    </div>
                                    <h4 className="font-extrabold text-[#2D68C4] text-xl mb-2">{feat.title}</h4>
                                    <p className="text-[#6B7280] text-sm sm:text-base leading-relaxed max-w-sm">{feat.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Architectural Progress Bars */}
                    <div className="bg-[#F9F9FF] rounded-[2rem] p-8 sm:p-12 lg:p-16 h-full flex flex-col justify-center animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-[#2D68C4] tracking-[-0.01em] mb-8 sm:mb-12">Comparative Durability Audit</h3>

                        <div className="space-y-8 sm:space-y-12">
                            <div>
                                <div className="flex justify-between mb-3">
                                    <span className="font-bold text-[#2D68C4] uppercase tracking-wide text-xs">Weather Impermeability</span>
                                    <span className="font-extrabold text-[#28C940]">100%</span>
                                </div>
                                <div className="h-4 bg-[#2D68C4] w-full relative">
                                    <div className="absolute top-0 left-0 h-full bg-[#28C940] shadow-[0_0_15px_rgba(0,110,37,0.3)] w-full transition-all duration-1000"></div>
                                </div>
                                <div className="h-1.5 bg-[#EEF0F8] w-[40%] mt-3"></div>
                            </div>

                            <div>
                                <div className="flex justify-between mb-3">
                                    <span className="font-bold text-[#2D68C4] uppercase tracking-wide text-xs">Thermal Deflection</span>
                                    <span className="font-extrabold text-[#28C940]">95%</span>
                                </div>
                                <div className="h-4 bg-[#2D68C4] w-full relative">
                                    <div className="absolute top-0 left-0 h-full bg-[#28C940] shadow-[0_0_15px_rgba(0,110,37,0.3)] w-[95%] transition-all duration-1000"></div>
                                </div>
                                <div className="h-1.5 bg-[#EEF0F8] w-[30%] mt-3"></div>
                            </div>

                            <div>
                                <div className="flex justify-between mb-3">
                                    <span className="font-bold text-[#2D68C4] uppercase tracking-wide text-xs">Rust Resistance</span>
                                    <span className="font-extrabold text-[#28C940]">100%</span>
                                </div>
                                <div className="h-4 bg-[#2D68C4] w-full relative">
                                    <div className="absolute top-0 left-0 h-full bg-[#28C940] shadow-[0_0_15px_rgba(0,110,37,0.3)] w-full transition-all duration-1000"></div>
                                </div>
                                <div className="h-1.5 bg-[#EEF0F8] w-[20%] mt-3"></div>
                            </div>
                        </div>

                        <div className="mt-10 sm:mt-16 pt-8 border-t border-[#EEF0F8] flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                            <span className="uppercase text-[10px] font-extrabold tracking-[0.2em] text-[#6B7280]">Key Indicator</span>
                            <span className="text-sm text-[#2D68C4] font-semibold"><span className="inline-block w-3 h-3 bg-[#28C940] mr-2"></span>Jindal Synthetic</span>
                            <span className="text-sm text-[#6B7280] font-medium"><span className="inline-block w-3 h-3 bg-[#EEF0F8] mr-2 border border-[#2D68C4]/10"></span>Metal Cladding</span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

// SECTION: Global Manufacturing
const GlobalManufacturing = () => {
    return (
        <section className="py-20 sm:py-32 bg-[#F9F9FF] overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-center">
                    <div className="order-2 lg:order-1 w-full">
                        <span className="text-xs font-bold tracking-widest uppercase text-[#28C940] mb-4 sm:mb-6 block">Fabrication Standards</span>
                        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D68C4] tracking-[-0.02em] mb-6 sm:mb-8 leading-[1.1]">Automated Precision <br className="hidden sm:block" />Assembly.</h3>
                        <p className="text-[#444444] text-base sm:text-lg mb-8 sm:mb-12 leading-relaxed max-w-lg">
                            Importing capabilities combined with cutting-edge robotics. Every batch undergoes rigorous tension and thermal QA validation before deployment.
                        </p>
                        <ul className="space-y-6 sm:space-y-8 pl-4 border-l border-[#EEF0F8]">
                            {['Fully Computerized Co-Extrusion', 'Micro-Tolerance Profile Stamping', 'Zero-Defect Batch Testing Protocol'].map((item, i) => (
                                <li key={i} className="relative">
                                    <div className="absolute -left-6 top-1 w-4 h-4 bg-[#2D68C4] rounded-full"></div>
                                    <span className="text-[#2D68C4] font-bold text-base sm:text-lg">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="order-1 lg:order-2 h-64 sm:h-96 lg:h-[600px] w-[110%] sm:w-full lg:w-[110%] ml-[-5%] sm:ml-0 lg:ml-[-5%] overflow-hidden bg-[#E7EEFF] rounded-[2rem]">
                        <img src="/factory_interior.png" alt="Facility" className="w-full h-full object-cover mix-blend-darken opacity-90" />
                    </div>
                </div>
            </div>
        </section>
    );
};

// SECTION: Testimonials
const Testimonials = () => {
    const reviews = [
        { name: 'Rajesh Sharma', role: 'WAREHOUSE DEVELOPMENT', text: "The industrial DuroTech installation reduced interior heat by 4 degrees. Perfect execution on a 30,000 sq ft facility.", date: 'Q3 2024' },
        { name: 'Priya Malhotra', role: 'RESIDENTIAL ESTATE', text: "The AluBond integration stopped the freezing of our overhead tanks instantly. The structural aesthetic holds a very premium tone.", date: 'Q4 2024' },
        { name: 'Architect DS', role: 'COMMERCIAL INFRASTRUCTURE', text: "Highly technical team. They don't just supply sheets—they engineer the complete load-bearing solution.", date: 'Q1 2025' }
    ];

    return (
        <section className="py-20 sm:py-32 bg-[#FFFFFF]">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                <div className="mb-12 sm:mb-20">
                    <span className="text-xs font-bold tracking-widest uppercase text-[#28C940] mb-4 sm:mb-6 block">Proof of Concept</span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D68C4] tracking-[-0.02em]">Deployment Validation.</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {reviews.map((rev, idx) => (
                        <div key={idx} className="bg-[#F9F9FF] p-8 sm:p-10 lg:p-12 rounded-[1.5rem] flex flex-col justify-between hover:bg-[#EEF0F8] transition-colors duration-500">
                            <div>
                                <p className="text-[#2D68C4] mb-8 sm:mb-12 text-base sm:text-lg leading-relaxed font-medium">"{rev.text}"</p>
                            </div>
                            <div className="flex items-center gap-5 mt-auto">
                                <div className="w-14 h-14 bg-[#28C940] rounded-full flex items-center justify-center font-extrabold text-[#2D68C4] text-lg">
                                    {rev.name.charAt(0)}
                                </div>
                                <div>
                                    <h5 className="font-extrabold text-[#2D68C4]">{rev.name}</h5>
                                    <span className="text-[10px] text-[#6B7280] font-bold uppercase tracking-widest block mt-1">{rev.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// SECTION: Quote Request Form
const QuoteRequest = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <section id="contact" className="py-20 sm:py-32 bg-[#F9F9FF]">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">

                <div className="bg-[#FFFFFF] rounded-[2rem] shadow-structural overflow-hidden flex flex-col lg:flex-row items-stretch border border-[#EEF0F8]">

                    <div className="w-full lg:w-5/12 p-8 sm:p-12 lg:p-20 relative overflow-hidden cta-gradient text-white flex flex-col justify-center">
                        <h3 className="text-3xl sm:text-4xl font-extrabold mb-12 sm:mb-16 tracking-[-0.02em]">Initiate Engineering Audit.</h3>

                        <div className="space-y-8 sm:space-y-12 pl-4 sm:pl-6 border-l border-white/20">
                            <div className="relative">
                                <span className="block text-[10px] text-white/50 font-bold uppercase tracking-widest mb-1">Direct Line</span>
                                <span className="text-xl sm:text-2xl font-extrabold text-white">+91 90568-66636</span>
                            </div>
                            <div className="relative">
                                <span className="block text-[10px] text-white/50 font-bold uppercase tracking-widest mb-1">Electronic Dispatch</span>
                                <span className="text-base sm:text-lg font-medium text-white">info@jindalroofingsolutions.com</span>
                            </div>
                            <div className="relative">
                                <span className="block text-[10px] text-white/50 font-bold uppercase tracking-widest mb-1">Headquarters</span>
                                <span className="text-base sm:text-lg font-medium text-white leading-relaxed">Z1-01010, Hazi Ratan Chownk,<br />Bathinda, Punjab 151001</span>
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:w-7/12 p-8 sm:p-12 lg:p-20">
                        {submitted ? (
                            <div className="h-full flex flex-col justify-center items-start animate-fade-in-up">
                                <div className="w-16 h-16 bg-[#28C940] rounded-full flex items-center justify-center mb-8">
                                    <CheckCircle size={32} className="text-[#2D68C4]" strokeWidth={2.5} />
                                </div>
                                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2D68C4] mb-4">Request Logged.</h3>
                                <p className="text-[#444444] text-base sm:text-lg max-w-md">Our engineering team will assess your requirements and dispatch a comprehensive proposal within 24 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-10 flex flex-col h-full justify-center">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
                                    <div className="relative">
                                        <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-2 sm:mb-3">Facility Owner / Name</label>
                                        <input type="text" required className="w-full bg-[#FFFFFF] p-4 text-[#2D68C4] font-medium outline-none transition-all ghost-border" placeholder="Your Name" />
                                    </div>
                                    <div className="relative">
                                        <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-2 sm:mb-3">Contact Cipher (Phone)</label>
                                        <input type="tel" required className="w-full bg-[#FFFFFF] p-4 text-[#2D68C4] font-medium outline-none transition-all ghost-border" placeholder="+91 00000 00000" />
                                    </div>
                                </div>

                                <div className="relative">
                                    <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-2 sm:mb-3">Deployment Type</label>
                                    <select className="w-full bg-[#FFFFFF] p-4 text-[#2D68C4] font-medium outline-none transition-all ghost-border relative appearance-none cursor-pointer rounded-none">
                                        <option>Industrial Plant Cladding</option>
                                        <option>Commercial Structural Roofing</option>
                                        <option>Residential Systems</option>
                                    </select>
                                </div>

                                <div className="relative">
                                    <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-2 sm:mb-3">Technical Specifications</label>
                                    <textarea rows="3" className="w-full bg-[#FFFFFF] p-4 text-[#2D68C4] font-medium outline-none transition-all ghost-border resize-none" placeholder="Provide estimated sq ft, site conditions, or specific load requirements..."></textarea>
                                </div>

                                <button type="submit" className="w-full sm:w-auto sm:self-start px-8 sm:px-12 py-4 sm:py-5 min-h-[44px] bg-[#28C940] text-white font-bold rounded-lg transition-all hover:bg-[#1CA530] text-base sm:text-lg mt-4 shadow-[0_10px_20px_rgba(0,110,37,0.2)] hover:-translate-y-0.5">
                                    Submit Telemetry
                                </button>
                            </form>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
};

// SECTION: Footer
const Footer = () => {
    return (
        <footer className="bg-[#2D68C4] pt-16 sm:pt-24 pb-24 sm:pb-12 border-t-8 border-[#28C940] text-white/50">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-12 sm:gap-16 mb-16 sm:mb-20">

                    <div className="md:col-span-5">
                        <div className="flex flex-col text-white mb-8">
                            <img src="/logo.png" alt="Jindal Roofing Solutions" className="h-16 w-auto mb-4 brightness-0 invert object-contain object-left" />
                        </div>
                        <p className="text-sm leading-relaxed max-w-sm">Architectural-grade protection for the modern era. Superior engineering standards deployed across the nation.</p>
                    </div>

                    <div className="md:col-span-3">
                        <h4 className="text-[#28C940] font-bold uppercase tracking-widest text-xs mb-8">Documentation</h4>
                        <ul className="space-y-4 text-sm font-medium">
                            <li><a href="#about" className="hover:text-white transition-colors">Our Methodology</a></li>
                            <li><a href="#products" className="hover:text-white transition-colors">Technical Data Sheets</a></li>
                            <li><a href="#services" className="hover:text-white transition-colors">Deployment Capabilities</a></li>
                        </ul>
                    </div>

                    <div className="md:col-span-4">
                        <h4 className="text-[#28C940] font-bold uppercase tracking-widest text-xs mb-8">Base of Operations</h4>
                        <ul className="space-y-5 text-sm font-medium leading-relaxed">
                            <li className="flex items-start gap-4">
                                <MapPin size={18} className="text-[#28C940] flex-shrink-0 mt-0.5" />
                                <span className="text-white">Z1-01010, Hazi Ratan Chownk, Bathinda, Punjab</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center text-xs font-bold tracking-wider uppercase">
                    <p>&copy; {new Date().getFullYear()} JINDAL ROOFING. ALL SYSTEM RIGHTS MAINTAINED.</p>
                </div>
            </div>
        </footer>
    );
};

// MAIN APP COMPONENT
const App = () => {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
            const sections = ['home', 'about', 'services', 'products', 'contact'];
            const current = sections.find(section => {
                const el = document.getElementById(section);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    return rect.top <= 300 && rect.bottom >= 300;
                }
                return false;
            });
            if (current) setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen bg-[#F9F9FF] font-sans text-[#2D68C4] scroll-smooth selection:bg-[#28C940] selection:text-[#2D68C4]">
            <Navbar activeSection={activeSection} scrolled={scrolled} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

            <main>
                <Hero />
                <About />
                <Services />
                <Products />
                <WhyChooseUs />
                <GlobalManufacturing />
                <Testimonials />
                <QuoteRequest />
            </main>

            <Footer />

            {/* Floating Action WhatsApp (Hidden on mobile) */}
            <a
                href="https://wa.me/919056866636"
                target="_blank"
                rel="noreferrer"
                className="hidden sm:flex fixed bottom-8 right-8 z-50 bg-[#28C940] text-white p-5 rounded-full shadow-[0_10px_30px_rgba(0,110,37,0.3)] hover:bg-[#1CA530] transition-all transform hover:-translate-y-2 hover:scale-110 items-center justify-center"
                aria-label="Direct WhatsApp Link"
            >
                <Phone size={24} fill="currentColor" />
            </a>

            {/* Mobile Sticky Bottom Bar */}
            <div className="sm:hidden fixed bottom-0 left-0 w-full bg-[#FFFFFF] border-t border-[#EEF0F8] shadow-[0_-4px_20px_rgba(0,0,0,0.1)] z-50 flex">
                <a href="tel:+919056866636" className="flex-1 flex justify-center items-center gap-2 py-4 text-[#2D68C4] font-bold text-sm border-r border-[#EEF0F8] active:bg-[#EEF0F8] transition-colors">
                    <Phone size={18} /> Call Now
                </a>
                <a href="https://wa.me/919056866636" target="_blank" rel="noreferrer" className="flex-1 flex justify-center items-center gap-2 py-4 bg-[#28C940] text-white font-bold text-sm active:bg-[#1CA530] transition-colors">
                    <MessageSquare size={18} /> WhatsApp
                </a>
            </div>
        </div>
    );
};

export default App;
