import { useData } from '../context/DataContext';

function TableView() {
    const { filteredSensors, setSelectedSensor } = useData();

    if (filteredSensors.length === 0) {
        return (
            <div className="text-center py-20">
                <div className="glass-card inline-block px-12 py-8">
                    <p className="text-xl text-app-gray-light">暂无数据</p>
                </div>
            </div>
        );
    }

    return (
        <div className="glass-card overflow-x-auto custom-scrollbar animate-fadeIn">
            <table className="w-full">
                <thead>
                    <tr className="border-b border-white/10">
                        <th className="px-4 py-3 text-left text-sm font-semibold">型号</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">快门类型</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">分辨率</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">像素</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">像素尺寸(μm)</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">帧率</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">尺寸</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">接口</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">动态范围</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">彩色/黑白</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">系列</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold">操作</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredSensors.map((sensor, index) => (
                        <tr
                            key={sensor.id}
                            className={`border-b border-white/5 hover:bg-white/5 transition-colors ${index % 2 === 0 ? 'bg-white/[0.02]' : ''
                                }`}
                        >
                            <td className="px-4 py-3">
                                <button
                                    onClick={() => setSelectedSensor(sensor)}
                                    className="text-blue-400 hover:text-blue-300 font-medium"
                                >
                                    {sensor.model}
                                </button>
                            </td>
                            <td className="px-4 py-3 text-sm">{sensor.shutterType || '-'}</td>
                            <td className="px-4 py-3 text-sm">{sensor.resolution}</td>
                            <td className="px-4 py-3 text-sm">{sensor.resolutionPixels || '-'}</td>
                            <td className="px-4 py-3 text-sm">{sensor.pixelSize}</td>
                            <td className="px-4 py-3 text-sm">{sensor.frameRate}</td>
                            <td className="px-4 py-3 text-sm">{sensor.sensorSize}</td>
                            <td className="px-4 py-3 text-sm">{sensor.interface}</td>
                            <td className="px-4 py-3 text-sm">{sensor.dynamicRange || '-'}</td>
                            <td className="px-4 py-3 text-sm">
                                <span className="px-2 py-1 bg-app-gray-dark rounded text-xs">
                                    {sensor.colorMode || 'Mono'}
                                </span>
                            </td>
                            <td className="px-4 py-3 text-sm">{sensor.series || '-'}</td>
                            <td className="px-4 py-3">
                                <button
                                    onClick={() => setSelectedSensor(sensor)}
                                    className="text-xs px-3 py-1 glass-card hover:bg-white/10 rounded transition-colors"
                                >
                                    详情
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TableView;
