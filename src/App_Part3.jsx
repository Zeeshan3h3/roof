// SECTION: Why Choose Us
const WhyChooseUs = () => {
    const features = [
        { title: 'Absolute Discoloration Prevention', desc: 'Decade-long color stability guaranteed via specialized engineering.', icon: '1' },
        { title: 'Structural Relief', desc: 'Unprecedented rigidity-to-weight ratio minimizes required sub-structure.', icon: '2' },
        { title: 'Total Anti-Corrosion', desc: 'Immune to industrial chemical exposure and deep monsoonal oxidation.', icon: '3' },
    ];

    return (
        <section id="whyus" className="py-32 bg-[#FFFFFF]">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                <div className="grid lg:grid-cols-2 gap-20 items-center">

                    <div className="animate-fade-in-up">
                        <span className="text-xs font-bold tracking-widest uppercase text-[#006E25] mb-6 block">Performance Metrics</span>
                        <h2 className="text-4xl lg:text-5xl font-extrabold text-[#001938] tracking-[-0.02em] mb-8 leading-[1.1]">
                            Engineered to <br />Outlast Expectations.
                        </h2>
                        <p className="text-[#444444] text-lg mb-16 leading-relaxed">
                            Standard structural cladding degrades. Our proprietary UPVC formulations do not. Below are the core advantages defining our material science superiority.
                        </p>

                        <div className="space-y-10 pl-6 border-l border-[#EEF0F8]">
                            {features.map((feat, idx) => (
                                <div key={idx} className="relative group">
                                    <div className="absolute -left-12 top-0 w-12 h-12 bg-[#80F98B] rounded-full flex items-center justify-center text-[#001938] font-bold text-lg shadow-sm transition-transform duration-300 group-hover:scale-110">
                                        {feat.icon}
                                    </div>
                                    <h4 className="font-extrabold text-[#001938] text-xl mb-2">{feat.title}</h4>
                                    <p className="text-[#6B7280] leading-relaxed max-w-sm">{feat.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Architectural Progress Bars */}
                    <div className="bg-[#F9F9FF] rounded-[2rem] p-12 lg:p-16 h-full flex flex-col justify-center animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                        <h3 className="text-2xl font-extrabold text-[#001938] tracking-[-0.01em] mb-12">Comparative Durability Audit</h3>

                        <div className="space-y-12">
                            <div>
                                <div className="flex justify-between mb-3">
                                    <span className="font-bold text-[#001938] uppercase tracking-wide text-xs">Weather Impermeability</span>
                                    <span className="font-extrabold text-[#006E25]">100%</span>
                                </div>
                                <div className="h-4 bg-[#001938] w-full relative">
                                    <div className="absolute top-0 left-0 h-full bg-[#006E25] shadow-[0_0_15px_rgba(0,110,37,0.3)] w-full transition-all duration-1000"></div>
                                </div>
                                <div className="h-1.5 bg-[#EEF0F8] w-[40%] mt-3"></div>
                            </div>

                            <div>
                                <div className="flex justify-between mb-3">
                                    <span className="font-bold text-[#001938] uppercase tracking-wide text-xs">Thermal Deflection</span>
                                    <span className="font-extrabold text-[#006E25]">95%</span>
                                </div>
                                <div className="h-4 bg-[#001938] w-full relative">
                                    <div className="absolute top-0 left-0 h-full bg-[#006E25] shadow-[0_0_15px_rgba(0,110,37,0.3)] w-[95%] transition-all duration-1000"></div>
                                </div>
                                <div className="h-1.5 bg-[#EEF0F8] w-[30%] mt-3"></div>
                            </div>

                            <div>
                                <div className="flex justify-between mb-3">
                                    <span className="font-bold text-[#001938] uppercase tracking-wide text-xs">Rust Resistance</span>
                                    <span className="font-extrabold text-[#006E25]">100%</span>
                                </div>
                                <div className="h-4 bg-[#001938] w-full relative">
                                    <div className="absolute top-0 left-0 h-full bg-[#006E25] shadow-[0_0_15px_rgba(0,110,37,0.3)] w-full transition-all duration-1000"></div>
                                </div>
                                <div className="h-1.5 bg-[#EEF0F8] w-[20%] mt-3"></div>
                            </div>
                        </div>

                        <div className="mt-16 pt-8 border-t border-[#EEF0F8] flex items-center gap-6">
                            <span className="uppercase text-[10px] font-extrabold tracking-[0.2em] text-[#6B7280]">Key Indicator</span>
                            <span className="text-sm text-[#001938] font-semibold"><span className="inline-block w-3 h-3 bg-[#006E25] mr-2"></span>Jindal Synthetic</span>
                            <span className="text-sm text-[#6B7280] font-medium"><span className="inline-block w-3 h-3 bg-[#EEF0F8] mr-2 border border-[#001938]/10"></span>Metal Cladding</span>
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
        <section className="py-32 bg-[#F9F9FF] overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    <div className="order-2 lg:order-1">
                        <span className="text-xs font-bold tracking-widest uppercase text-[#006E25] mb-6 block">Fabrication Standards</span>
                        <h3 className="text-4xl lg:text-5xl font-extrabold text-[#001938] tracking-[-0.02em] mb-8 leading-[1.1]">Automated Precision <br />Assembly.</h3>
                        <p className="text-[#444444] text-lg mb-12 leading-relaxed max-w-lg">
                            Importing capabilities combined with cutting-edge robotics. Every batch undergoes rigorous tension and thermal QA validation before deployment.
                        </p>
                        <ul className="space-y-8 pl-4 border-l border-[#EEF0F8]">
                            {['Fully Computerized Co-Extrusion', 'Micro-Tolerance Profile Stamping', 'Zero-Defect Batch Testing Protocol'].map((item, i) => (
                                <li key={i} className="relative">
                                    <div className="absolute -left-6 top-1 w-4 h-4 bg-[#001938] rounded-full"></div>
                                    <span className="text-[#001938] font-bold text-lg">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="order-1 lg:order-2 h-96 lg:h-[600px] w-[110%] ml-[-5%] overflow-hidden bg-[#E7EEFF] rounded-[2rem]">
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
        <section className="py-32 bg-[#FFFFFF]">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                <div className="mb-20">
                    <span className="text-xs font-bold tracking-widest uppercase text-[#006E25] mb-6 block">Proof of Concept</span>
                    <h2 className="text-4xl lg:text-5xl font-extrabold text-[#001938] tracking-[-0.02em]">Deployment Validation.</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((rev, idx) => (
                        <div key={idx} className="bg-[#F9F9FF] p-10 lg:p-12 rounded-[1.5rem] flex flex-col justify-between hover:bg-[#EEF0F8] transition-colors duration-500">
                            <div>
                                <p className="text-[#001938] mb-12 text-lg leading-relaxed font-medium">"{rev.text}"</p>
                            </div>
                            <div className="flex items-center gap-5 mt-auto">
                                <div className="w-14 h-14 bg-[#80F98B] rounded-full flex items-center justify-center font-extrabold text-[#001938] text-lg">
                                    {rev.name.charAt(0)}
                                </div>
                                <div>
                                    <h5 className="font-extrabold text-[#001938]">{rev.name}</h5>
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
        <section id="contact" className="py-32 bg-[#F9F9FF]">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">

                <div className="bg-[#FFFFFF] rounded-[2rem] shadow-structural overflow-hidden lg:flex items-stretch border border-[#EEF0F8]">

                    <div className="lg:w-5/12 p-12 lg:p-20 relative overflow-hidden cta-gradient text-white flex flex-col justify-center">
                        <h3 className="text-4xl font-extrabold mb-16 tracking-[-0.02em]">Initiate Engineering Audit.</h3>

                        <div className="space-y-12 pl-6 border-l border-white/20">
                            <div className="relative">
                                <span className="block text-[10px] text-white/50 font-bold uppercase tracking-widest mb-1">Direct Line</span>
                                <span className="text-2xl font-extrabold text-white">+91 90568-66636</span>
                            </div>
                            <div className="relative">
                                <span className="block text-[10px] text-white/50 font-bold uppercase tracking-widest mb-1">Electronic Dispatch</span>
                                <span className="text-lg font-medium text-white">info@jindalroofingsolutions.com</span>
                            </div>
                            <div className="relative">
                                <span className="block text-[10px] text-white/50 font-bold uppercase tracking-widest mb-1">Headquarters</span>
                                <span className="text-lg font-medium text-white leading-relaxed">Z1-01010, Hazi Ratan Chownk,<br />Bathinda, Punjab 151001</span>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-7/12 p-12 lg:p-20">
                        {submitted ? (
                            <div className="h-full flex flex-col justify-center items-start animate-fade-in-up">
                                <div className="w-16 h-16 bg-[#80F98B] rounded-full flex items-center justify-center mb-8">
                                    <CheckCircle size={32} className="text-[#001938]" strokeWidth={2.5} />
                                </div>
                                <h3 className="text-3xl font-extrabold text-[#001938] mb-4">Request Logged.</h3>
                                <p className="text-[#444444] text-lg max-w-md">Our engineering team will assess your requirements and dispatch a comprehensive proposal within 24 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-10 flex flex-col h-full justify-center">
                                <div className="grid sm:grid-cols-2 gap-10">
                                    <div className="relative">
                                        <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-3">Facility Owner / Name</label>
                                        <input type="text" required className="w-full bg-[#FFFFFF] p-4 text-[#001938] font-medium outline-none transition-all ghost-border" placeholder="Your Name" />
                                    </div>
                                    <div className="relative">
                                        <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-3">Contact Cipher (Phone)</label>
                                        <input type="tel" required className="w-full bg-[#FFFFFF] p-4 text-[#001938] font-medium outline-none transition-all ghost-border" placeholder="+91 00000 00000" />
                                    </div>
                                </div>

                                <div className="relative">
                                    <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-3">Deployment Type</label>
                                    <select className="w-full bg-[#FFFFFF] p-4 text-[#001938] font-medium outline-none transition-all ghost-border relative appearance-none cursor-pointer rounded-none">
                                        <option>Industrial Plant Cladding</option>
                                        <option>Commercial Structural Roofing</option>
                                        <option>Residential Systems</option>
                                    </select>
                                </div>

                                <div className="relative">
                                    <label className="block text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mb-3">Technical Specifications</label>
                                    <textarea rows="3" className="w-full bg-[#FFFFFF] p-4 text-[#001938] font-medium outline-none transition-all ghost-border resize-none" placeholder="Provide estimated sq ft, site conditions, or specific load requirements..."></textarea>
                                </div>

                                <button type="submit" className="w-full sm:w-auto self-start px-12 py-5 bg-[#006E25] text-white font-bold rounded-lg transition-all hover:bg-[#005118] text-lg mt-4 shadow-[0_10px_20px_rgba(0,110,37,0.2)] hover:-translate-y-0.5">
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
        <footer className="bg-[#001938] pt-24 pb-12 border-t-8 border-[#006E25] text-white/50">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">

                    <div className="md:col-span-5">
                        <div className="flex flex-col text-white mb-8">
                            <span className="text-3xl font-extrabold tracking-[-0.02em] leading-none mb-1">JINDAL</span>
                            <span className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-70">Roofing Solutions</span>
                        </div>
                        <p className="text-sm leading-relaxed max-w-sm">Architectural-grade protection for the modern era. Superior engineering standards deployed across the nation.</p>
                    </div>

                    <div className="md:col-span-3">
                        <h4 className="text-[#80F98B] font-bold uppercase tracking-widest text-xs mb-8">Documentation</h4>
                        <ul className="space-y-4 text-sm font-medium">
                            <li><a href="#about" className="hover:text-white transition-colors">Our Methodology</a></li>
                            <li><a href="#products" className="hover:text-white transition-colors">Technical Data Sheets</a></li>
                            <li><a href="#services" className="hover:text-white transition-colors">Deployment Capabilities</a></li>
                        </ul>
                    </div>

                    <div className="md:col-span-4">
                        <h4 className="text-[#80F98B] font-bold uppercase tracking-widest text-xs mb-8">Base of Operations</h4>
                        <ul className="space-y-5 text-sm font-medium leading-relaxed">
                            <li className="flex items-start gap-4">
                                <MapPin size={18} className="text-[#80F98B] flex-shrink-0 mt-0.5" />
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
        <div className="min-h-screen bg-[#F9F9FF] font-sans text-[#001938] scroll-smooth selection:bg-[#80F98B] selection:text-[#001938]">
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

            {/* Floating Action WhatsApp */}
            <a
                href="https://wa.me/919056866636"
                target="_blank"
                rel="noreferrer"
                className="fixed bottom-8 right-8 z-50 bg-[#006E25] text-white p-5 rounded-full shadow-[0_10px_30px_rgba(0,110,37,0.3)] hover:bg-[#005118] transition-all transform hover:-translate-y-2 hover:scale-110 flex items-center justify-center"
                aria-label="Direct WhatsApp Link"
            >
                <Phone size={24} fill="currentColor" />
            </a>
        </div>
    );
};

export default App;
