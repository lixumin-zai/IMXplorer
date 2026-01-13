import { useState } from 'react';
import { useData } from '../context/DataContext';

function CompareView() {
    const { sensors } = useData();
    const [sensor1Id, setSensor1Id] = useState('');
    const [sensor2Id, setSensor2Id] = useState('');

    const sensor1 = sensors.find(s => s.id === sensor1Id);
    const sensor2 = sensors.find(s => s.id === sensor2Id);

    // Get sorted list of sensors for dropdown
    const sortedSensors = [...sensors].sort((a, b) => a.model.localeCompare(b.model));

    const renderComparisonRow = (label, value1, value2) => (
        <div className="grid grid-cols-3 border-b border-white/10 py-4 hover:bg-white/5 transition-colors">
            <div className="text-app-gray-light font-medium pl-4">{label}</div>
            <div className={`px-4 ${value1 ? 'text-white' : 'text-app-gray-dark'}`}>
                {value1 || '-'}
            </div>
            <div className={`px-4 ${value2 ? 'text-white' : 'text-app-gray-dark'}`}>
                {value2 || '-'}
            </div>
        </div>
    );

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Selection Area */}
            <div className="glass-card p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Sensor 1 Selector */}
                    <div className="space-y-2">
                        <label className="text-sm text-app-gray-light font-medium block">选择传感器 A</label>
                        <select
                            value={sensor1Id}
                            onChange={(e) => setSensor1Id(e.target.value)}
                            className="w-full bg-app-black border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-app-blue"
                        >
                            <option value="">请选择...</option>
                            {sortedSensors.map(sensor => (
                                <option key={sensor.id} value={sensor.id}>
                                    {sensor.model} {sensor.name !== sensor.model ? `(${sensor.name})` : ''}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Sensor 2 Selector */}
                    <div className="space-y-2">
                        <label className="text-sm text-app-gray-light font-medium block">选择传感器 B</label>
                        <select
                            value={sensor2Id}
                            onChange={(e) => setSensor2Id(e.target.value)}
                            className="w-full bg-app-black border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-app-blue"
                        >
                            <option value="">请选择...</option>
                            {sortedSensors.map(sensor => (
                                <option key={sensor.id} value={sensor.id}>
                                    {sensor.model} {sensor.name !== sensor.model ? `(${sensor.name})` : ''}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Comparison Table */}
            {(sensor1 || sensor2) && (
                <div className="glass-card overflow-hidden">
                    <div className="grid grid-cols-3 bg-white/5 border-b border-white/10 py-4 font-bold text-lg">
                        <div className="pl-4 text-app-gray-light">参数对比</div>
                        <div className="px-4 text-app-blue">{sensor1?.model || '未选择'}</div>
                        <div className="px-4 text-app-blue">{sensor2?.model || '未选择'}</div>
                    </div>

                    <div className="divide-y divide-white/5">
                        {renderComparisonRow('传感器尺寸', sensor1?.sensorSize, sensor2?.sensorSize)}
                        {renderComparisonRow('有效像素', sensor1?.resolution, sensor2?.resolution)}
                        {renderComparisonRow('像素尺寸', sensor1?.pixelSize, sensor2?.pixelSize)}
                        {renderComparisonRow('帧率', sensor1?.frameRate, sensor2?.frameRate)}
                        {renderComparisonRow('接口', sensor1?.interface, sensor2?.interface)}
                        {renderComparisonRow('快门类型', sensor1?.shutterType, sensor2?.shutterType)}
                        {renderComparisonRow('色彩模式', sensor1?.colorMode, sensor2?.colorMode)}
                        {renderComparisonRow('系列', sensor1?.series, sensor2?.series)}
                        {renderComparisonRow('应用领域', 
                            sensor1?.category ? (sensor1.category === 'industry' ? '工业' : sensor1.category === 'security' ? '安防' : sensor1.category) : '-',
                            sensor2?.category ? (sensor2.category === 'industry' ? '工业' : sensor2.category === 'security' ? '安防' : sensor2.category) : '-'
                        )}
                        {renderComparisonRow('简介', 
                            <span className="text-xs text-app-gray-light line-clamp-3">{sensor1?.description}</span>, 
                            <span className="text-xs text-app-gray-light line-clamp-3">{sensor2?.description}</span>
                        )}
                    </div>
                </div>
            )}

            {!sensor1 && !sensor2 && (
                <div className="text-center py-20 text-app-gray-dark">
                    请在上方选择两款传感器开始对比
                </div>
            )}
        </div>
    );
}

export default CompareView;
