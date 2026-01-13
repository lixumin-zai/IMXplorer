import { useData } from '../context/DataContext';
import ProductCard from './ProductCard';

function ProductGrid() {
    const { filteredSensors } = useData();

    if (filteredSensors.length === 0) {
        return (
            <div className="text-center py-20">
                <div className="glass-card inline-block px-12 py-8">
                    <svg className="w-16 h-16 mx-auto mb-4 text-app-gray-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-xl text-app-gray-light">暂无匹配的传感器</p>
                    <p className="text-sm text-app-gray-light mt-2">尝试调整筛选条件</p>
                </div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 animate-fadeIn">
            {filteredSensors.map((sensor, index) => (
                <ProductCard
                    key={sensor.id}
                    sensor={sensor}
                    style={{ animationDelay: `${index * 0.05}s` }}
                />
            ))}
        </div>
    );
}

export default ProductGrid;
