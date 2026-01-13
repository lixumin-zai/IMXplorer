import { useData } from '../context/DataContext';
import { useEffect } from 'react';

function ProductDetail() {
    const { selectedSensor, setSelectedSensor } = useData();

    useEffect(() => {
        // Prevent body scroll when modal is open
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    const handleClose = () => {
        setSelectedSensor(null);
    };

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            handleClose();
        }
    };

    if (!selectedSensor) return null;

    return (
        <div
            className="modal-backdrop animate-fadeIn flex items-center justify-center p-4"
            onClick={handleBackdropClick}
        >
            <div className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar animate-scaleIn">
                {/* Header */}
                <div className="sticky top-0 glass-card border-b border-white/10 p-6 flex justify-between items-start z-10">
                    <div>
                        <div className="inline-block px-3 py-1 bg-gradient-to-r from-app-gray to-app-gray-dark rounded-full text-xs font-semibold mb-2">
                            {selectedSensor.model}
                        </div>
                        <h2 className="text-3xl font-bold gradient-text">{selectedSensor.name}</h2>
                    </div>
                    <button
                        onClick={handleClose}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Image */}
                    <div className="aspect-video bg-gradient-to-br from-app-gray-dark to-app-black rounded-lg overflow-hidden">
                        {selectedSensor.image ? (
                            <img
                                src={selectedSensor.image}
                                alt={selectedSensor.name}
                                className="w-full h-full object-contain"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center">
                                <svg className="w-24 h-24 text-app-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                        )}
                    </div>

                    {/* Description */}
                    {selectedSensor.description && (
                        <div className="glass-card p-4">
                            <p className="text-app-gray-light leading-relaxed">{selectedSensor.description}</p>
                        </div>
                    )}

                    {/* Technical Specifications */}
                    <div className="glass-card p-6">
                        <h3 className="text-xl font-bold mb-4 flex items-center">
                            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                            技术规格
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <SpecItem label="分辨率" value={selectedSensor.resolution} />
                            <SpecItem label="像素尺寸" value={selectedSensor.pixelSize} />
                            <SpecItem label="传感器尺寸" value={selectedSensor.sensorSize} />
                            <SpecItem label="传感器类型" value={selectedSensor.sensorType} />
                            <SpecItem label="帧率" value={selectedSensor.frameRate} />
                            <SpecItem label="接口类型" value={selectedSensor.interface} />
                            <SpecItem label="快门类型" value={selectedSensor.shutterType} />
                            <SpecItem label="动态范围" value={selectedSensor.dynamicRange} />
                        </div>
                    </div>

                    {/* CMOS Features */}
                    {selectedSensor.features && selectedSensor.features.length > 0 && (
                        <div className="glass-card p-6">
                            <h3 className="text-xl font-bold mb-4 flex items-center">
                                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                                CMOS特性
                            </h3>
                            <ul className="space-y-2">
                                {selectedSensor.features.map((feature, index) => (
                                    <li key={index} className="flex items-start">
                                        <svg className="w-5 h-5 mr-2 mt-0.5 text-app-gray-light flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span className="text-app-gray-light">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Applications */}
                    {selectedSensor.applications && selectedSensor.applications.length > 0 && (
                        <div className="glass-card p-6">
                            <h3 className="text-xl font-bold mb-4 flex items-center">
                                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                应用领域
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {selectedSensor.applications.map((app, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 glass-card text-sm"
                                    >
                                        {app}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Price */}
                    {selectedSensor.price > 0 && (
                        <div className="glass-card p-6 bg-gradient-to-r from-app-gray-dark/50 to-app-gray/50">
                            <div className="flex items-center justify-between">
                                <span className="text-lg text-app-gray-light">参考价格</span>
                                <span className="text-3xl font-bold gradient-text">¥{selectedSensor.price.toLocaleString()}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function SpecItem({ label, value }) {
    if (!value) return null;
    return (
        <div className="flex justify-between items-center py-2 border-b border-white/10">
            <span className="text-app-gray-light">{label}</span>
            <span className="font-semibold">{value}</span>
        </div>
    );
}

export default ProductDetail;
