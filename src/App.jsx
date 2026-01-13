import { useState } from 'react'
import Header from './components/Header'
import ProductGrid from './components/ProductGrid'
import TableView from './components/TableView'
import MatrixView from './components/MatrixView'
import ProductDetail from './components/ProductDetail'
import DataEntryForm from './components/DataEntryForm'
import FilterBar from './components/FilterBar'
import CompareView from './components/CompareView'
import GlossaryView from './components/GlossaryView'
import CategoriesView from './components/CategoriesView'
import { useData } from './context/DataContext'

function App() {
    const { selectedSensor, showAddForm, viewMode, isLoading, activeModule } = useData();

    return (
        <div className="min-h-screen bg-app-black">
            {/* Header */}
            <Header />

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                {/* Only show Filter Bar in Master List */}
                {activeModule === 'master-list' && <FilterBar />}

                {/* Loading State */}
                {isLoading ? (
                    <div className="text-center py-20">
                        <div className="glass-card inline-block px-12 py-8">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                            <p className="text-xl text-app-gray-light">加载中...</p>
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Modules */}
                        {activeModule === 'master-list' && (
                            <>
                                {viewMode === 'grid' && <ProductGrid />}
                                {viewMode === 'table' && <TableView />}
                                {viewMode === 'matrix' && <MatrixView />}
                            </>
                        )}
                        
                        {activeModule === 'categories' && <CategoriesView />}
                        
                        {activeModule === 'versus' && <CompareView />}
                        
                        {activeModule === 'glossary' && <GlossaryView />}
                    </>
                )}
            </main>

            {/* Product Detail Modal */}
            {selectedSensor && <ProductDetail />}

            {/* Data Entry Form Modal */}
            {showAddForm && <DataEntryForm />}
        </div>
    )
}

export default App
