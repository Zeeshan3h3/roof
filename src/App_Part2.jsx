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

                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div>
                        <span className="text-xs font-bold tracking-widest uppercase text-[#006E25] mb-6 block">Structural Inventory</span>
                        <h2 className="text-4xl lg:text-5xl font-extrabold text-[#001938] tracking-[-0.02em]">Engineered Components.</h2>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        {['all', 'tile', 'durotech', 'alubond'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-8 py-3 rounded-lg text-sm font-bold transition-all duration-300 ${activeTab === tab
                                        ? 'bg-[#002E5D] text-[#FFFFFF]'
                                        : 'bg-[#F9F9FF] text-[#444444] hover:bg-[#EEF0F8] hover:text-[#001938]'
                                    }`}
                            >
                                {tab === 'all' ? 'All Profiles' : tab === 'tile' ? 'Resin Series' : tab === 'durotech' ? 'DuroTech' : 'AluBond'}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Grid */}
                {(activeTab === 'all' || activeTab === 'tile') && (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 mb-32">
                        {filteredProducts.map((prod, idx) => (
                            <div key={prod.id} className="bg-[#F9F9FF] rounded-[1.5rem] overflow-hidden group transition-all duration-500 hover:bg-[#EEF0F8] flex flex-col" style={{ animationDelay: `${idx * 100}ms` }}>
                                <div className="h-56 relative overflow-hidden bg-[#FFFFFF]">
                                    <img src={prod.img} alt={prod.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 mix-blend-multiply" />
                                    <div className="absolute inset-0 bg-[#001938]/0 group-hover:bg-[#001938]/10 transition-colors duration-300"></div>
                                </div>
                                <div className="p-8 flex flex-col flex-grow">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#002E5D] mb-3">Profile Series</span>
                                    <h4 className="font-extrabold text-[#001938] text-xl mb-6 tracking-[-0.01em]">{prod.name}</h4>

                                    <div className="mt-auto space-y-3">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-[#6B7280]">Load Rating</span>
                                            <span className="text-[#001938] font-bold">{prod.load}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-[#6B7280]">Thermal</span>
                                            <span className="text-[#001938] font-bold">{prod.temp}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Feature Block: DuroTech */}
                {(activeTab === 'all' || activeTab === 'durotech') && (
                    <div className="bg-[#001938] rounded-[2rem] overflow-hidden shadow-[0_40px_80px_rgba(0,25,56,0.2)] mb-32 lg:flex animate-fade-in-up">

                        <div className="lg:w-1/2 p-12 lg:p-20 relative z-10 flex flex-col justify-center">
                            <span className="text-[#80F98B] font-bold text-xs tracking-widest uppercase mb-6 block">Core Technology</span>
                            <h3 className="text-4xl lg:text-5xl font-extrabold text-white mb-8 tracking-[-0.02em] leading-[1.1]">
                                DuroTech UPVC <br /><span className="text-[#80F98B]">Co-Extrusion</span>
                            </h3>
                            <p className="text-white/70 text-lg mb-12 leading-relaxed">
                                A four-layer architectural marvel. Engineered to drastically reduce heat absorption, eliminate corrosion in industrial zones, and provide 150kg impact resistance.
                            </p>

                            <div className="mb-12 bg-[#002E5D]/50 p-8 rounded-2xl">
                                <h4 className="text-white font-bold mb-6 text-sm flex items-center gap-3">
                                    <span className="w-6 h-px bg-[#80F98B]"></span>
                                    Select Material Finish
                                </h4>
                                <div className="flex flex-wrap gap-4">
                                    {durotechColors.map(color => (
                                        <button
                                            key={color.name}
                                            onClick={() => setSelectedColor(color.name)}
                                            className={`w-10 h-10 rounded-full transition-transform duration-300 ${selectedColor === color.name ? 'ring-2 ring-offset-4 ring-[#80F98B] ring-offset-[#001938] scale-110 shadow-[0_0_15px_rgba(128,249,139,0.3)]' : 'hover:scale-110 opacity-70 hover:opacity-100'}`}
                                            style={{ backgroundColor: color.hex }}
                                            aria-label={color.name}
                                        />
                                    ))}
                                </div>
                                <div className="mt-5 text-sm text-white/50 tracking-wide">Output Calibration: <span className="text-white font-bold">{selectedColor}</span></div>
                            </div>
                        </div>

                        <div className="lg:w-1/2 relative bg-[#001127] flex items-center justify-center p-12 pt-0 lg:pt-12 min-h-[400px]">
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
                                <div className="absolute -left-6 top-1/4 bg-[#002E5D]/90 backdrop-blur-md px-5 py-3 rounded-lg text-white text-xs font-bold flex items-center shadow-xl">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#80F98B] mr-3"></div> 150kg Load
                                </div>
                                <div className="absolute -right-2 bottom-1/4 bg-[#002E5D]/90 backdrop-blur-md px-5 py-3 rounded-lg text-white text-xs font-bold flex items-center shadow-xl">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#006E25] mr-3"></div> UPVC Coated
                                </div>
                            </div>
                        </div>

                    </div>
                )}

                {/* Feature Block: AluBond */}
                {(activeTab === 'all' || activeTab === 'alubond') && (
                    <div className="bg-[#E7EEFF] rounded-[2rem] lg:flex items-stretch overflow-hidden animate-fade-in-up">

                        <div className="lg:w-5/12 h-80 lg:h-auto relative">
                            <img src="/alubond_hero.png" alt="AluBond Installation" className="w-full h-full object-cover mix-blend-multiply opacity-90" />
                        </div>

                        <div className="lg:w-7/12 p-12 lg:p-20 flex flex-col justify-center">
                            <span className="text-[#006E25] font-bold tracking-widest uppercase text-xs mb-6 block">Thermal Defense Systems</span>
                            <h3 className="text-4xl font-extrabold text-[#001938] tracking-[-0.02em] mb-8">AluBond Multi-Layer <br />Insulation</h3>
                            <p className="text-[#444444] text-lg mb-12 leading-relaxed">
                                The ultimate thermal envelope for water tanks and industrial roofs. 100% aluminium on both sides flanking high-density air cells and venti layers.
                            </p>

                            <div className="space-y-6 mb-12 pl-6 border-l-4 border-[#002E5D]">
                                <div>
                                    <strong className="block text-[#001938] text-lg mb-1">Summer Output</strong>
                                    <span className="text-[#444444] block">Reflects 90% of radiant UV heat. Average 7°C internal reduction.</span>
                                </div>
                                <div>
                                    <strong className="block text-[#001938] text-lg mb-1">Winter Equilibrium</strong>
                                    <span className="text-[#444444] block">Prevents freezing via trapped air pocket thermodynamics.</span>
                                </div>
                            </div>

                            <div>
                                <a href="#contact" className="inline-block px-8 py-4 bg-[#001938] text-white font-bold rounded-lg hover:bg-[#002E5D] transition-colors shadow-lg">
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
