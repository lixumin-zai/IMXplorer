import { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};

// Sample data structure for an IMX sensor
const createSampleData = () => [
    {
        id: '1',
        model: 'IMX283',
        name: 'IMX283CQJ',
        resolution: '20.48MP',
        resolutionValue: 20.48,
        pixelSize: '2.4 × 2.4 μm',
        sensorSize: '1"',
        sensorType: 'CMOS',
        frameRate: '26.7 fps',
        frameRateValue: 26.7,
        interface: 'SLVS-EC',
        shutterType: 'Global Shutter',
        dynamicRange: '76 dB',
        price: 0,
        features: [
            'Pregius S™ 第5代全局快门技术',
            '超低功耗设计',
            '高灵敏度、低噪声',
            '适用于工业检测、机器视觉',
            '1英寸大底传感器',
            'SLVS-EC 高速接口'
        ],
        applications: ['工业检测', '机器视觉', '自动化'],
        image: null,
        description: 'IMX283是索尼推出的第5代Pregius S系列全局快门CMOS图像传感器，具有2048万像素分辨率和出色的低光性能。',
        createdAt: new Date().toISOString()
    }
];

export const DataProvider = ({ children }) => {
    const [sensors, setSensors] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Load data from data.json on mount
    useEffect(() => {
        const loadData = async () => {
            try {
                // Always fetch fresh data from data.json to ensure updates are reflected
                // We can use a versioning system in localStorage if we really need caching,
                // but for now, ensuring data freshness is more important.
                const response = await fetch('/data.json');
                if (response.ok) {
                    const data = await response.json();
                    setSensors(data.sensors || []);
                    // Update localStorage with fresh data
                    localStorage.setItem('sony-imx-sensors', JSON.stringify(data.sensors || []));
                } else {
                    // Fallback to localStorage if fetch fails
                    const savedData = localStorage.getItem('sony-imx-sensors');
                    if (savedData) {
                        setSensors(JSON.parse(savedData));
                    } else {
                        // Fallback to sample data
                        const sampleData = createSampleData();
                        setSensors(sampleData);
                    }
                }
            } catch (error) {
                console.error('Error loading data:', error);
                // Try fallback to localStorage
                const savedData = localStorage.getItem('sony-imx-sensors');
                if (savedData) {
                    setSensors(JSON.parse(savedData));
                } else {
                    const sampleData = createSampleData();
                    setSensors(sampleData);
                }
            } finally {
                setIsLoading(false);
            }
        };

        loadData();
    }, []);

    const [filters, setFilters] = useState({
        search: '',
        sensorSize: '',
        interface: '',
        shutterType: '',
        minPrice: '',
        maxPrice: '',
        sortBy: 'model' // model, price, resolution, frameRate
    });


    const [selectedSensor, setSelectedSensor] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [viewMode, setViewMode] = useState('grid'); // 'grid', 'table', 'matrix'
    const [activeModule, setActiveModule] = useState('master-list'); // 'master-list', 'categories', 'versus', 'glossary'

    // Save to localStorage whenever sensors change
    useEffect(() => {
        localStorage.setItem('sony-imx-sensors', JSON.stringify(sensors));
    }, [sensors]);

    // Add new sensor
    const addSensor = (sensorData) => {
        const newSensor = {
            ...sensorData,
            id: Date.now().toString(),
            createdAt: new Date().toISOString()
        };
        setSensors(prev => [...prev, newSensor]);
    };

    // Update sensor
    const updateSensor = (id, sensorData) => {
        setSensors(prev => prev.map(sensor =>
            sensor.id === id ? { ...sensor, ...sensorData } : sensor
        ));
    };

    // Delete sensor
    const deleteSensor = (id) => {
        setSensors(prev => prev.filter(sensor => sensor.id !== id));
    };

    // Filter and sort sensors
    const getFilteredSensors = () => {
        let filtered = [...sensors];

        // Apply search filter
        if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            filtered = filtered.filter(sensor =>
                sensor.model.toLowerCase().includes(searchLower) ||
                sensor.name.toLowerCase().includes(searchLower) ||
                sensor.category?.toLowerCase().includes(searchLower) ||
                sensor.description?.toLowerCase().includes(searchLower)
            );
        }

        // Apply sensor size filter
        if (filters.sensorSize) {
            filtered = filtered.filter(sensor => sensor.sensorSize === filters.sensorSize);
        }

        // Apply interface filter
        if (filters.interface) {
            filtered = filtered.filter(sensor => sensor.interface === filters.interface);
        }

        // Apply shutter type filter
        if (filters.shutterType) {
            filtered = filtered.filter(sensor => sensor.shutterType === filters.shutterType);
        }

        // Apply price range filter
        if (filters.minPrice !== '') {
            filtered = filtered.filter(sensor => sensor.price >= Number(filters.minPrice));
        }
        if (filters.maxPrice !== '') {
            filtered = filtered.filter(sensor => sensor.price <= Number(filters.maxPrice));
        }

        // Apply sorting
        filtered.sort((a, b) => {
            switch (filters.sortBy) {
                case 'model':
                    return a.model.localeCompare(b.model);
                case 'price':
                    return b.price - a.price;
                case 'resolution':
                    return b.resolutionValue - a.resolutionValue;
                case 'frameRate':
                    return b.frameRateValue - a.frameRateValue;
                default:
                    return 0;
            }
        });

        return filtered;
    };

    // Get unique values for filters
    const getUniqueValues = (key) => {
        return [...new Set(sensors.map(sensor => sensor[key]))].filter(Boolean);
    };

    const value = {
        sensors,
        filteredSensors: getFilteredSensors(),
        filters,
        setFilters,
        selectedSensor,
        setSelectedSensor,
        showAddForm,
        setShowAddForm,
        viewMode,
        setViewMode,
        activeModule,
        setActiveModule,
        isLoading,
        addSensor,
        updateSensor,
        deleteSensor,
        getUniqueValues
    };

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
