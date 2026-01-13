import { useData } from '../context/DataContext';

function MatrixView() {
    const { filteredSensors, setSelectedSensor } = useData();

    // Helper to normalize sensor type strings
    const normalizeSensorType = (rawType) => {
        if (!rawType) return 'Other';
        let type = rawType.toString().trim();
        
        // Handle APS-C
        if (type.toUpperCase().includes('APS-C')) return 'APS-C';
        
        // Handle garbage data that are resolutions
        if (type.endsWith('M') && !isNaN(parseFloat(type))) return 'Other';
        
        // Clean up common prefixes/suffixes
        type = type.replace(/Type\s*/i, '')
                   .replace(/\s*type/i, '')
                   .replace(/["”'型英寸]/g, '')
                   .replace(/diagonal|对角|対角/gi, '')
                   .replace(/\(.*\)/g, '') // Remove parenthetical details
                   .trim();
        
        if (!type) return 'Other';

        // Add "Type " prefix for display consistency
        return `Type ${type}`;
    };

    // Dynamic sensor types based on data
    const allUniqueTypes = Array.from(new Set(filteredSensors.map(s => normalizeSensorType(s.sensorSize))));
    
    // Custom sort order logic
    const getSortValue = (typeLabel) => {
        if (typeLabel === 'APS-C') return 100;
        if (typeLabel === 'Other') return -1;
        
        const valStr = typeLabel.replace('Type ', '');
        
        // Fraction handling: 1/1.8 -> 1 / 1.8 = 0.55
        if (valStr.includes('/')) {
            const [num, den] = valStr.split('/').map(parseFloat);
            return num / den;
        }
        
        return parseFloat(valStr) || 0;
    };

    const sensorTypes = allUniqueTypes
        .sort((a, b) => getSortValue(b) - getSortValue(a)) // Descending size
        .map(type => ({ name: type, label: type }));

    const resolutionRanges = [
        { min: 0, max: 0.5, label: 'VGA' },
        { min: 0.5, max: 1.5, label: '1M' },
        { min: 1.5, max: 2.5, label: '2M' },
        { min: 2.5, max: 4, label: '3M' },
        { min: 4, max: 6, label: '5M' },
        { min: 6, max: 8, label: '7M' },
        { min: 8, max: 10, label: '9M' },
        { min: 10, max: 14, label: '12M' },
        { min: 14, max: 18, label: '16M' },
        { min: 18, max: 22, label: '20M' },
        { min: 22, max: 28, label: '24M' },
        { min: 28, max: 40, label: '31M' },
        { min: 40, max: 60, label: '50M' },
        { min: 60, max: 80, label: '68M' },
        { min: 80, max: 110, label: '100M' },
        { min: 110, max: 140, label: '128M' },
        { min: 140, max: 180, label: '150M' },
        { min: 180, max: 300, label: '247M' },
        { min: 300, max: 10000, label: 'Other' }
    ];

    // Create matrix data structure
    const matrixData = {};
    sensorTypes.forEach(type => {
        matrixData[type.name] = {};
        resolutionRanges.forEach(range => {
            matrixData[type.name][range.label] = [];
        });
    });

    // Populate matrix with sensors
    filteredSensors.forEach(sensor => {
        const sensorType = normalizeSensorType(sensor.sensorSize);
        const resolution = sensor.resolutionValue;

        // Find the best matching range
        const range = resolutionRanges.find(r => resolution >= r.min && resolution < r.max);
        if (range && matrixData[sensorType]) {
            matrixData[sensorType][range.label].push(sensor);
        }
    });

    // Pixel size groups for color coding
    const getPixelSizeColor = (sensor) => {
        const pixelSize = parseFloat(sensor.pixelSize);
        // Heuristics based on pixel size and sometimes frame rate/interface if needed
        // 5.8 Series (5.86 μm) -> Blue
        if (pixelSize >= 5.8) return 'bg-[#d0e1ff] border-[#adc6ff] text-blue-900';
        
        // 4.5 Series (4.5/9.0 μm) -> Green
        if (pixelSize >= 4.5) return 'bg-[#d9f7be] border-[#b7eb8f] text-green-900';
        
        // 3.4 Series (3.45/6.9 μm) -> Orange/Beige
        if (pixelSize >= 3.45) return 'bg-[#ffe7ba] border-[#ffd591] text-orange-900';
        
        // 2.7 UHS Series (2.74/5.48 μm) - usually higher frame rates or specific models
        // vs 2.7 Series (2.74 μm)
        // Using a simple heuristic: if it's 2.74 and frame rate > 60, mark as UHS (Darker Pink)
        // otherwise Light Pink
        if (pixelSize >= 2.7) {
            const isUHS = sensor.frameRateValue > 60 || (sensor.series && sensor.series.includes('UHS'));
            if (isUHS) return 'bg-[#ffadd2] border-[#ff85c0] text-pink-900'; // Darker pink
            return 'bg-[#fff0f6] border-[#ffadd2] text-pink-900'; // Lighter pink
        }
        
        // 2.2 Series (2.25 μm) -> Purple
        if (pixelSize >= 2.2) return 'bg-[#efdbff] border-[#d3adf7] text-purple-900';

        // Default
        return 'bg-gray-100 border-gray-200 text-gray-700';
    };

    const gridCols = resolutionRanges.length + 1;

    return (
        <div className="space-y-4 animate-fadeIn">
            {/* Legend */}
            <div className="glass-card p-4">
                <div className="flex flex-wrap gap-4 text-xs justify-end">
                    <div className="font-semibold text-app-gray-light mr-2">Series (pixel size)</div>
                    <div className="flex items-center gap-2">
                        <div className="w-16 h-6 rounded bg-[#efdbff] border border-[#d3adf7] flex items-center justify-center text-[10px] text-purple-900">2.2 Series</div>
                        <span className="text-[10px] text-app-gray-light">(2.25 μm)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-20 h-6 rounded bg-[#ffadd2] border border-[#ff85c0] flex items-center justify-center text-[10px] text-pink-900">2.7 UHS Series</div>
                        <span className="text-[10px] text-app-gray-light">(2.74/5.48 μm)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-16 h-6 rounded bg-[#fff0f6] border border-[#ffadd2] flex items-center justify-center text-[10px] text-pink-900">2.7 Series</div>
                        <span className="text-[10px] text-app-gray-light">(2.74 μm)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-16 h-6 rounded bg-[#ffe7ba] border border-[#ffd591] flex items-center justify-center text-[10px] text-orange-900">3.4 Series</div>
                        <span className="text-[10px] text-app-gray-light">(3.45/6.9 μm)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-16 h-6 rounded bg-[#d9f7be] border border-[#b7eb8f] flex items-center justify-center text-[10px] text-green-900">4.5 Series</div>
                        <span className="text-[10px] text-app-gray-light">(4.5/9.0 μm)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-16 h-6 rounded bg-[#d0e1ff] border border-[#adc6ff] flex items-center justify-center text-[10px] text-blue-900">5.8 Series</div>
                        <span className="text-[10px] text-app-gray-light">(5.86 μm)</span>
                    </div>
                </div>
            </div>

            {/* Matrix Container */}
            <div className="glass-card bg-white/5 relative h-[700px] overflow-auto custom-scrollbar">
                <div className="min-w-max">
                    {/* Sticky Header (Resolution Labels) */}
                    <div className="sticky top-0 z-30 flex border-b border-white/20 bg-[#141414]">
                        {/* Empty Corner for Y-axis alignment */}
                        <div className="sticky left-0 z-40 w-24 flex-shrink-0 bg-[#141414] border-r border-white/10"></div>
                        
                        {/* X-axis Labels */}
                        <div className="flex-1 grid" style={{ gridTemplateColumns: `repeat(${resolutionRanges.length}, 1fr)` }}>
                            {resolutionRanges.map(range => (
                                <div key={range.label} className="text-center py-2 border-r border-white/10 last:border-r-0 bg-[#141414]">
                                    <span className="text-[10px] text-app-gray-light font-bold block">{range.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Matrix Body */}
                    {sensorTypes.map((type, typeIndex) => (
                        <div 
                            key={`${type.name}-${typeIndex}`} 
                            className="flex border-b border-white/10 last:border-b-0 group"
                        >
                            {/* Frozen Y-Axis Label */}
                            <div className="w-24 flex-shrink-0 p-2 text-[10px] font-bold text-app-gray-light flex items-center justify-start border-r border-white/10 bg-[#1a1a1a] sticky left-0 z-20 group-hover:bg-[#252525] transition-colors">
                                {type.label}
                            </div>
                            
                            {/* Grid Cells */}
                            <div className="flex-1 grid" style={{ gridTemplateColumns: `repeat(${resolutionRanges.length}, 1fr)` }}>
                                {resolutionRanges.map((range, rangeIndex) => {
                                    const sensors = matrixData[type.name][range.label];
                                    return (
                                        <div
                                            key={range.label}
                                            className={`
                                                relative min-h-[60px] w-[100px] border-r border-white/10 last:border-r-0 p-1
                                                flex flex-col gap-1 items-center justify-center
                                                hover:bg-white/5 transition-colors
                                            `}
                                        >
                                            {sensors && sensors.length > 0 && (
                                                <div className="flex flex-col gap-1 w-full">
                                                    {sensors.map(sensor => (
                                                        <button
                                                            key={sensor.id}
                                                            onClick={() => setSelectedSensor(sensor)}
                                                            className={`
                                                                w-full p-1 rounded-md border text-[9px] leading-tight text-center shadow-sm
                                                                flex flex-col items-center justify-center
                                                                ${getPixelSizeColor(sensor)}
                                                                hover:scale-105 transition-transform
                                                            `}
                                                            title={`${sensor.model} - ${sensor.pixelSize}`}
                                                        >
                                                            <span className="font-bold">{sensor.resolutionValue}M</span>
                                                            <span className="truncate w-full">{sensor.model}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Label (Outside scroll area or inside?) - Let's keep it outside or just append it to bottom */}
            <div className="text-center text-[10px] text-app-gray-light font-medium mt-1">
                Resolution [Number of Pixels]
            </div>
        </div>
    );
}

export default MatrixView;
