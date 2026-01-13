import { useData } from '../context/DataContext';

function CategoriesView() {
    const { setActiveModule, setFilters, sensors } = useData();

    const categories = [
        {
            id: 'industry_global',
            label: '产业用 (Industry)',
            subLabel: 'Global Shutter',
            description: '搭载Pregius技术的全局快门传感器，捕捉高速运动无畸变，专为机器视觉打造。',
            keywords: ['Pregius', 'Global Shutter'],
            image: '🏭',
            color: 'from-purple-500/20 to-indigo-500/20',
            borderColor: 'border-purple-500/30',
            filter: { category: 'industry', shutterType: 'Global Shutter' }
        },
        {
            id: 'security',
            label: '安防 (Security)',
            subLabel: 'Surveillance',
            description: '搭载STARVIS技术的安防传感器，在低照度环境下也能呈现清晰画质。',
            keywords: ['STARVIS', 'Security'],
            image: '📹',
            color: 'from-green-500/20 to-emerald-500/20',
            borderColor: 'border-green-500/30',
            filter: { category: 'security' }
        },
        {
            id: 'industry_rolling',
            label: '卷帘快门 (Rolling Shutter)',
            subLabel: 'For Industry',
            description: '适用于工业应用的高画质卷帘快门传感器，兼顾高分辨率与低成本。',
            keywords: ['STARVIS', 'Rolling Shutter'],
            image: '🔄',
            color: 'from-orange-500/20 to-amber-500/20',
            borderColor: 'border-orange-500/30',
            filter: { category: 'industry', shutterType: 'Rolling Shutter' }
        },
        {
            id: 'consumer',
            label: '民用相机 (Consumer)',
            subLabel: 'Digital Camera',
            description: '专为数码相机设计的大底传感器，提供极致的画质与色彩表现。',
            keywords: ['Micro 4/3', 'APS-C', 'Full Frame'],
            image: '📷',
            color: 'from-red-500/20 to-rose-500/20',
            borderColor: 'border-red-500/30',
            filter: { category: 'consumer' }
        },
        {
            id: 'mobile',
            label: '移动端 (Mobile)',
            subLabel: 'Smartphone',
            description: '拥有先进堆栈式结构与计算摄影支持，定义移动影像新标准。',
            keywords: ['Exmor RS', 'LYTIA'],
            image: '📱',
            color: 'from-pink-500/20 to-fuchsia-500/20',
            borderColor: 'border-pink-500/30',
            filter: { category: 'mobile' }
        },
        {
            id: 'automotive',
            label: '车载 (Automotive)',
            subLabel: 'Sensing',
            description: '具备高动态范围(HDR)与LED闪烁抑制(LFM)，守护行车安全。',
            keywords: ['HDR', 'LFM'],
            image: '🚗',
            color: 'from-blue-500/20 to-cyan-500/20',
            borderColor: 'border-blue-500/30',
            filter: { category: 'automotive' }
        }
    ];

    const handleCategoryClick = (category) => {
        // Reset filters first
        const newFilters = {
            search: '',
            sensorSize: '',
            interface: '',
            shutterType: '',
            minPrice: '',
            maxPrice: '',
            sortBy: 'model'
        };

        // Apply specific filters
        if (category.filter) {
            if (category.filter.category) {
                // Use search field for category as a temporary solution since we don't have a dedicated category filter yet
                // But wait, our search logic checks category field now!
                newFilters.search = category.filter.category;
            }
            if (category.filter.shutterType) {
                newFilters.shutterType = category.filter.shutterType;
            }
        }
        
        setFilters(newFilters);
        setActiveModule('master-list');
    };

    const getSensorCount = (cat) => {
        return sensors.filter(s => {
            // Check category match
            const catMatch = !cat.filter.category || (s.category && s.category.toLowerCase().includes(cat.filter.category));
            // Check shutter type match
            const shutterMatch = !cat.filter.shutterType || (s.shutterType && s.shutterType.includes(cat.filter.shutterType));
            
            return catMatch && shutterMatch;
        }).length;
    };

    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="text-center py-10">
                <h2 className="text-4xl font-bold gradient-text mb-4">应用分类</h2>
                <p className="text-app-gray-light max-w-2xl mx-auto">
                    探索索尼图像传感器在不同领域的卓越表现，从工业视觉到移动影像。
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map(cat => (
                    <div 
                        key={cat.id}
                        onClick={() => handleCategoryClick(cat)}
                        className={`glass-card p-6 cursor-pointer group hover:scale-[1.02] transition-all duration-300 border border-transparent hover:${cat.borderColor} bg-gradient-to-br ${cat.color}`}
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className="text-4xl">{cat.image}</div>
                            <div className="text-xl font-bold text-white opacity-20 group-hover:opacity-100 transition-opacity">
                                {getSensorCount(cat)}+
                            </div>
                        </div>
                        
                        <div className="mb-2">
                            <h3 className="text-xl font-bold text-white">{cat.label}</h3>
                            <div className="text-xs text-white/60 font-medium tracking-wider uppercase">{cat.subLabel}</div>
                        </div>
                        
                        <p className="text-sm text-app-gray-light mb-4 h-10 leading-relaxed line-clamp-2">{cat.description}</p>
                        
                        <div className="flex flex-wrap gap-2">
                            {cat.keywords.map(kw => (
                                <span key={kw} className="px-2 py-0.5 rounded bg-black/20 text-[10px] text-white/80 border border-white/10">
                                    {kw}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CategoriesView;
