import { useData } from '../context/DataContext';

function Header() {
    const { setShowAddForm, viewMode, setViewMode, activeModule, setActiveModule } = useData();

    const modules = [
        { id: 'master-list', label: '参数大表' },
        { id: 'categories', label: '应用分类' },
        { id: 'versus', label: '对比引擎' },
        { id: 'glossary', label: '技术术语库' }
    ];

    return (
        <header className="glass-card sticky top-0 z-30 border-b border-white/10">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo and Title */}
                    <div className="flex items-center space-x-4 cursor-pointer" onClick={() => setActiveModule('master-list')}>
                        <div className="w-10 h-10 bg-gradient-to-br from-app-white to-app-gray-light rounded-lg flex items-center justify-center">
                            <span className="text-xl font-bold text-app-black">S</span>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold gradient-text">Sony IMX</h1>
                            <p className="text-xs text-app-gray-light">图像传感器展示平台</p>
                        </div>
                    </div>

                    {/* Navigation Modules */}
                    <div className="flex items-center space-x-1 bg-white/5 p-1 rounded-lg">
                        {modules.map(module => (
                            <button
                                key={module.id}
                                onClick={() => setActiveModule(module.id)}
                                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                                    activeModule === module.id 
                                        ? 'bg-white/10 text-white shadow-sm' 
                                        : 'text-app-gray-light hover:text-white hover:bg-white/5'
                                }`}
                            >
                                {module.label}
                            </button>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-4">
                        {/* View Mode Toggle - Only show in Master List or Categories */}
                        {(activeModule === 'master-list' || activeModule === 'categories') && (
                            <div className="flex items-center space-x-1 glass-card p-1">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-1.5 rounded transition-colors ${viewMode === 'grid' ? 'bg-white/20' : 'hover:bg-white/10'}`}
                                    title="网格视图"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                    </svg>
                                </button>
                                <button
                                    onClick={() => setViewMode('table')}
                                    className={`p-1.5 rounded transition-colors ${viewMode === 'table' ? 'bg-white/20' : 'hover:bg-white/10'}`}
                                    title="表格视图"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                    </svg>
                                </button>
                                <button
                                    onClick={() => setViewMode('matrix')}
                                    className={`p-1.5 rounded transition-colors ${viewMode === 'matrix' ? 'bg-white/20' : 'hover:bg-white/10'}`}
                                    title="矩阵视图"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z" />
                                    </svg>
                                </button>
                            </div>
                        )}

                        <button
                            onClick={() => setShowAddForm(true)}
                            className="btn-primary flex items-center space-x-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            <span>添加传感器</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
