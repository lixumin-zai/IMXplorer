import { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import PdfUploader from './PdfUploader';

function DataEntryForm() {
    const { setShowAddForm, addSensor } = useData();
    const [activeTab, setActiveTab] = useState('manual'); // 'manual' or 'pdf'

    const [formData, setFormData] = useState({
        model: '',
        name: '',
        resolution: '',
        resolutionValue: '',
        pixelSize: '',
        sensorSize: '',
        sensorType: 'CMOS',
        frameRate: '',
        frameRateValue: '',
        interface: '',
        shutterType: '',
        dynamicRange: '',
        price: '',
        description: '',
        features: '',
        applications: '',
        image: null
    });

    const [imagePreview, setImagePreview] = useState(null);

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    const handleClose = () => {
        setShowAddForm(false);
    };

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            handleClose();
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, image: reader.result }));
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Process form data
        const sensorData = {
            ...formData,
            resolutionValue: parseFloat(formData.resolutionValue) || 0,
            frameRateValue: parseFloat(formData.frameRateValue) || 0,
            price: parseFloat(formData.price) || 0,
            features: formData.features.split('\n').filter(f => f.trim()),
            applications: formData.applications.split(',').map(a => a.trim()).filter(a => a)
        };

        addSensor(sensorData);
        handleClose();
    };

    return (
        <div
            className="modal-backdrop animate-fadeIn flex items-center justify-center p-4"
            onClick={handleBackdropClick}
        >
            <div className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar animate-scaleIn">
                {/* Header */}
                <div className="sticky top-0 glass-card border-b border-white/10 p-6 flex justify-between items-center z-10">
                    <h2 className="text-2xl font-bold gradient-text">添加传感器</h2>
                    <button
                        onClick={handleClose}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-white/10">
                    <button
                        onClick={() => setActiveTab('manual')}
                        className={`flex-1 px-6 py-4 font-semibold transition-all ${activeTab === 'manual'
                                ? 'text-app-white border-b-2 border-app-white'
                                : 'text-app-gray-light hover:text-app-white'
                            }`}
                    >
                        <svg className="w-5 h-5 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        手动输入
                    </button>
                    <button
                        onClick={() => setActiveTab('pdf')}
                        className={`flex-1 px-6 py-4 font-semibold transition-all ${activeTab === 'pdf'
                                ? 'text-app-white border-b-2 border-app-white'
                                : 'text-app-gray-light hover:text-app-white'
                            }`}
                    >
                        <svg className="w-5 h-5 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                        PDF导入
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    {activeTab === 'manual' ? (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Basic Info */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold">基本信息</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">型号 *</label>
                                        <input
                                            type="text"
                                            name="model"
                                            value={formData.model}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="例如: IMX283"
                                            className="input-glass w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">完整名称 *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="例如: IMX283CQJ"
                                            className="input-glass w-full"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">产品描述</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        rows={3}
                                        placeholder="简要描述传感器的特点和用途"
                                        className="input-glass w-full resize-none"
                                    />
                                </div>
                            </div>

                            {/* Technical Specs */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold">技术规格</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">分辨率 *</label>
                                        <input
                                            type="text"
                                            name="resolution"
                                            value={formData.resolution}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="例如: 20.48MP"
                                            className="input-glass w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">分辨率数值 (用于排序)</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            name="resolutionValue"
                                            value={formData.resolutionValue}
                                            onChange={handleInputChange}
                                            placeholder="例如: 20.48"
                                            className="input-glass w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">像素尺寸</label>
                                        <input
                                            type="text"
                                            name="pixelSize"
                                            value={formData.pixelSize}
                                            onChange={handleInputChange}
                                            placeholder="例如: 2.4 × 2.4 μm"
                                            className="input-glass w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">传感器尺寸 *</label>
                                        <input
                                            type="text"
                                            name="sensorSize"
                                            value={formData.sensorSize}
                                            onChange={handleInputChange}
                                            required
                                            placeholder='例如: 1"'
                                            className="input-glass w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">传感器类型</label>
                                        <input
                                            type="text"
                                            name="sensorType"
                                            value={formData.sensorType}
                                            onChange={handleInputChange}
                                            placeholder="例如: CMOS"
                                            className="input-glass w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">帧率 *</label>
                                        <input
                                            type="text"
                                            name="frameRate"
                                            value={formData.frameRate}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="例如: 26.7 fps"
                                            className="input-glass w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">帧率数值 (用于排序)</label>
                                        <input
                                            type="number"
                                            step="0.1"
                                            name="frameRateValue"
                                            value={formData.frameRateValue}
                                            onChange={handleInputChange}
                                            placeholder="例如: 26.7"
                                            className="input-glass w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">接口类型 *</label>
                                        <input
                                            type="text"
                                            name="interface"
                                            value={formData.interface}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="例如: SLVS-EC"
                                            className="input-glass w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">快门类型</label>
                                        <input
                                            type="text"
                                            name="shutterType"
                                            value={formData.shutterType}
                                            onChange={handleInputChange}
                                            placeholder="例如: Global Shutter"
                                            className="input-glass w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">动态范围</label>
                                        <input
                                            type="text"
                                            name="dynamicRange"
                                            value={formData.dynamicRange}
                                            onChange={handleInputChange}
                                            placeholder="例如: 76 dB"
                                            className="input-glass w-full"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">参考价格 (元)</label>
                                        <input
                                            type="number"
                                            name="price"
                                            value={formData.price}
                                            onChange={handleInputChange}
                                            placeholder="0"
                                            className="input-glass w-full"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Features */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold">CMOS特性</h3>
                                <div>
                                    <label className="block text-sm font-medium mb-2">特性列表 (每行一个)</label>
                                    <textarea
                                        name="features"
                                        value={formData.features}
                                        onChange={handleInputChange}
                                        rows={5}
                                        placeholder="Pregius S™ 第5代全局快门技术&#10;超低功耗设计&#10;高灵敏度、低噪声"
                                        className="input-glass w-full resize-none"
                                    />
                                </div>
                            </div>

                            {/* Applications */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold">应用领域</h3>
                                <div>
                                    <label className="block text-sm font-medium mb-2">应用领域 (逗号分隔)</label>
                                    <input
                                        type="text"
                                        name="applications"
                                        value={formData.applications}
                                        onChange={handleInputChange}
                                        placeholder="工业检测, 机器视觉, 自动化"
                                        className="input-glass w-full"
                                    />
                                </div>
                            </div>

                            {/* Image Upload */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold">产品图片</h3>
                                <div>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        className="hidden"
                                        id="image-upload"
                                    />
                                    <label
                                        htmlFor="image-upload"
                                        className="glass-card border-2 border-dashed border-white/20 p-8 text-center cursor-pointer hover:bg-white/10 transition-colors block"
                                    >
                                        {imagePreview ? (
                                            <img src={imagePreview} alt="Preview" className="max-h-48 mx-auto rounded" />
                                        ) : (
                                            <>
                                                <svg className="w-12 h-12 mx-auto mb-2 text-app-gray-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                                <p className="text-app-gray-light">点击上传图片</p>
                                            </>
                                        )}
                                    </label>
                                </div>
                            </div>

                            {/* Submit Buttons */}
                            <div className="flex justify-end space-x-4 pt-4 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    className="btn-secondary"
                                >
                                    取消
                                </button>
                                <button
                                    type="submit"
                                    className="btn-primary"
                                >
                                    添加传感器
                                </button>
                            </div>
                        </form>
                    ) : (
                        <PdfUploader />
                    )}
                </div>
            </div>
        </div>
    );
}

export default DataEntryForm;
