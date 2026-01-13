import { useData } from '../context/DataContext';

function ProductCard({ sensor, style }) {
    const { setSelectedSensor } = useData();

    return (
        <div
            onClick={() => setSelectedSensor(sensor)}
            className="glass-card-hover cursor-pointer p-6 animate-scaleIn"
            style={style}
        >
            {/* Image */}
            <div className="aspect-video bg-gradient-to-br from-app-gray-dark to-app-black rounded-lg mb-4 overflow-hidden">
                {sensor.image ? (
                    <img
                        src={sensor.image}
                        alt={sensor.name}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-16 h-16 text-app-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                )}
            </div>

            {/* Model Badge */}
            <div className="inline-block px-3 py-1 bg-gradient-to-r from-app-gray to-app-gray-dark rounded-full text-xs font-semibold mb-3">
                {sensor.model}
            </div>

            {/* Name */}
            <h3 className="text-xl font-bold mb-2">{sensor.name}</h3>

            {/* Key Specs */}
            <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center text-sm">
                    <span className="text-app-gray-light">分辨率</span>
                    <span className="font-semibold">{sensor.resolution}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                    <span className="text-app-gray-light">传感器尺寸</span>
                    <span className="font-semibold">{sensor.sensorSize}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                    <span className="text-app-gray-light">帧率</span>
                    <span className="font-semibold">{sensor.frameRate}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                    <span className="text-app-gray-light">接口类型</span>
                    <span className="font-semibold">{sensor.interface}</span>
                </div>
            </div>

            {/* Price */}
            {sensor.price > 0 && (
                <div className="pt-4 border-t border-white/10">
                    <div className="flex justify-between items-center">
                        <span className="text-app-gray-light text-sm">参考价格</span>
                        <span className="text-xl font-bold gradient-text">¥{sensor.price.toLocaleString()}</span>
                    </div>
                </div>
            )}

            {/* Hover Indicator */}
            <div className="mt-4 flex items-center justify-center text-app-gray-light text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <span>点击查看详情</span>
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </div>
        </div>
    );
}

export default ProductCard;
