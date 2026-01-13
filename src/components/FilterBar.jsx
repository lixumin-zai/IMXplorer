import { useData } from '../context/DataContext';

function FilterBar() {
    const { filters, setFilters, getUniqueValues } = useData();

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const clearFilters = () => {
        setFilters({
            search: '',
            sensorSize: '',
            interface: '',
            shutterType: '',
            minPrice: '',
            maxPrice: '',
            sortBy: 'model'
        });
    };

    const sensorSizes = getUniqueValues('sensorSize');
    const interfaces = getUniqueValues('interface');
    const shutterTypes = getUniqueValues('shutterType');

    return (
        <div className="mb-8 space-y-4">
            {/* Search and Sort Row */}
            <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="flex-1">
                    <input
                        type="text"
                        placeholder="搜索传感器型号、名称..."
                        value={filters.search}
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                        className="input-glass w-full"
                    />
                </div>

                {/* Sort */}
                <select
                    value={filters.sortBy}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                    className="input-glass md:w-48"
                >
                    <option value="model">按型号排序</option>
                    <option value="price">按价格排序</option>
                    <option value="resolution">按分辨率排序</option>
                    <option value="frameRate">按帧率排序</option>
                </select>
            </div>

            {/* Filter Row */}
            <div className="flex flex-wrap gap-4">
                {/* Sensor Size */}
                <select
                    value={filters.sensorSize}
                    onChange={(e) => handleFilterChange('sensorSize', e.target.value)}
                    className="input-glass"
                >
                    <option value="">所有尺寸</option>
                    {sensorSizes.map(size => (
                        <option key={size} value={size}>{size}</option>
                    ))}
                </select>

                {/* Interface */}
                <select
                    value={filters.interface}
                    onChange={(e) => handleFilterChange('interface', e.target.value)}
                    className="input-glass"
                >
                    <option value="">所有接口</option>
                    {interfaces.map(iface => (
                        <option key={iface} value={iface}>{iface}</option>
                    ))}
                </select>

                {/* Shutter Type */}
                <select
                    value={filters.shutterType}
                    onChange={(e) => handleFilterChange('shutterType', e.target.value)}
                    className="input-glass"
                >
                    <option value="">所有快门类型</option>
                    {shutterTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                    ))}
                </select>

                {/* Price Range */}
                <input
                    type="number"
                    placeholder="最低价格"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                    className="input-glass w-32"
                />
                <input
                    type="number"
                    placeholder="最高价格"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                    className="input-glass w-32"
                />

                {/* Clear Filters */}
                <button
                    onClick={clearFilters}
                    className="btn-secondary"
                >
                    清除筛选
                </button>
            </div>
        </div>
    );
}

export default FilterBar;
