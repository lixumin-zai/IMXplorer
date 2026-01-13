import { useData } from '../context/DataContext';

function ProductCard({ sensor, style }) {
    const { setSelectedSensor } = useData();

    return (
        <div
            onClick={() => setSelectedSensor(sensor)}
            className="glass-card-hover cursor-pointer p-3 animate-scaleIn group"
            style={style}
        >
            {/* Image */}
            <div className="aspect-video bg-gradient-to-br from-app-gray-dark to-app-black rounded-lg mb-3 overflow-hidden">
                {sensor.image ? (
                    <img
                        src={sensor.image}
                        alt={sensor.name}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-10 h-10 text-app-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                )}
            </div>

            {/* Model Badge */}
            <div className="inline-block px-2 py-0.5 bg-gradient-to-r from-app-gray to-app-gray-dark rounded-full text-[10px] font-semibold mb-2">
                {sensor.model}
            </div>

            {/* Name */}
            <h3 className="text-sm font-bold mb-2 truncate" title={sensor.name}>{sensor.name}</h3>

            {/* Key Specs */}
            <div className="space-y-1 mb-2">
                <div className="flex justify-between items-center text-xs">
                    <span className="text-app-gray-light">分辨率</span>
                    <span className="font-semibold">{sensor.resolution}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                    <span className="text-app-gray-light">尺寸</span>
                    <span className="font-semibold">{sensor.sensorSize}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                    <span className="text-app-gray-light">帧率</span>
                    <span className="font-semibold truncate max-w-[80px] text-right">{sensor.frameRate}</span>
                </div>
            </div>

            {/* Hover Indicator */}
            <div className="mt-2 text-center text-[10px] text-app-gray-light opacity-0 group-hover:opacity-100 transition-opacity">
                点击查看详情
            </div>
        </div>
    );
}

export default ProductCard;
