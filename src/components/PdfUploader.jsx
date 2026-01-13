import { useState } from 'react';

function PdfUploader({ onDataExtracted }) {
    const [isDragging, setIsDragging] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file && file.type === 'application/pdf') {
            setSelectedFile(file);
        }
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    return (
        <div className="space-y-4">
            {/* Upload Area */}
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`glass-card border-2 border-dashed p-12 text-center transition-all ${isDragging ? 'border-white/50 bg-white/10' : 'border-white/20'
                    }`}
            >
                <input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="pdf-upload"
                />
                <label htmlFor="pdf-upload" className="cursor-pointer">
                    <svg className="w-16 h-16 mx-auto mb-4 text-app-gray-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p className="text-lg mb-2">拖拽PDF文件到此处或点击选择</p>
                    <p className="text-sm text-app-gray-light">支持 .pdf 格式文件</p>
                </label>
            </div>

            {/* Selected File */}
            {selectedFile && (
                <div className="glass-card p-4 flex items-center justify-between">
                    <div className="flex items-center">
                        <svg className="w-8 h-8 mr-3 text-app-gray-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                        <div>
                            <p className="font-semibold">{selectedFile.name}</p>
                            <p className="text-sm text-app-gray-light">{(selectedFile.size / 1024).toFixed(2)} KB</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setSelectedFile(null)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            )}

            {/* Coming Soon Notice */}
            <div className="glass-card p-4 bg-app-gray-dark/50">
                <div className="flex items-start">
                    <svg className="w-5 h-5 mr-2 mt-0.5 text-app-gray-light flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                        <p className="text-sm font-semibold mb-1">功能开发中</p>
                        <p className="text-sm text-app-gray-light">PDF自动解析功能即将推出。目前请使用手动输入方式添加传感器信息。</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PdfUploader;
