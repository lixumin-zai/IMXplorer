import React from 'react';

function GlossaryView() {
    const terms = [
        {
            title: 'STARVIS / STARVIS 2',
            category: 'Security / Surveillance',
            description: 'STARVIS 是索尼为安防应用开发的背照式 CMOS 图像传感器技术。',
            details: [
                'STARVIS: 具有每 1µm² 2000 mV 或以上（彩色产品在 706 cd/m² 光源成像时，F5.6，1s 积累当量）的高感光度特性，并在可见光和近红外光区域实现高画质。',
                'STARVIS 2: 在 STARVIS 的基础上进一步进化，实现了更宽的动态范围（单次曝光动态范围提升 8dB 以上）和更高的灵敏度，同时抑制了近红外区域的感光度下降。'
            ]
        },
        {
            title: 'Pregius / Pregius S',
            category: 'Industrial',
            description: 'Pregius 是索尼为工业应用开发的全局快门 CMOS 图像传感器技术。',
            details: [
                'Pregius: 采用基于 CCD 的低噪声电路结构的全局快门像素技术，能够捕捉无失真的高速运动物体图像。',
                'Pregius S: 第四代及以后的技术，采用背照式像素结构，在保持全局快门功能的同时，实现了更小的像素尺寸（2.74µm）和更高的分辨率，同时保持了高灵敏度。'
            ]
        },
        {
            title: 'Exmor / Exmor R / Exmor RS / Exmor T',
            category: 'Mobile / Camera',
            description: 'Exmor 是索尼 CMOS 传感器的基础品牌，代表了高速、低噪声的特性。',
            details: [
                'Exmor: 实现了片上列并行 A/D 转换，大幅降低了噪声。',
                'Exmor R: 背照式 (Back-Illuminated) 结构，将布线层移至光电二极管下方，大幅提升了进光量和灵敏度。',
                'Exmor RS: 堆栈式 (Stacked) 结构，将像素层和电路层堆叠，实现了更快的读出速度和更多的功能集成（如 DRAM）。',
                'Exmor T: 下一代双层晶体管像素堆栈技术 (Two-Layer Transistor Pixel)，将光电二极管和像素晶体管分层堆叠，大幅提升了饱和信号量（满井容量）和动态范围，显著降低了噪点。'
            ]
        },
        {
            title: 'LYTIA',
            category: 'Mobile',
            description: 'LYTIA 是索尼半导体解决方案公司于 2022 年推出的移动设备图像传感器新品牌。',
            details: [
                '旨在提供超越想象的创意体验。',
                'LYTIA 品牌通过简单的命名规则（如 LYT-900, LYT-800 等）来区分不同等级的产品。',
                '通常采用最新的堆栈式或双层晶体管技术，专为智能手机摄影优化。'
            ]
        },
        {
            title: 'Global Shutter vs Rolling Shutter',
            category: 'General',
            description: '快门方式的区别。',
            details: [
                'Rolling Shutter (卷帘快门): 逐行曝光和读取。在拍摄高速运动物体时可能会产生“果冻效应”（图像扭曲）。大多数消费级传感器（Exmor R/RS）采用此方式。',
                'Global Shutter (全局快门): 所有像素同时曝光和读取。能够完美冻结高速运动物体，无畸变。工业级传感器（Pregius）通常采用此方式。'
            ]
        },
        {
            title: 'SLVS-EC',
            category: 'Interface',
            description: 'Scalable Low Voltage Signaling with Embedded Clock',
            details: [
                '索尼开发的专有高速接口标准，用于连接图像传感器和处理芯片。',
                '相比传统的 MIPI 或 Sub-LVDS，SLVS-EC 能够提供更高的数据带宽，支持更高分辨率和帧率的传感器输出。'
            ]
        }
    ];

    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="glass-card p-8 bg-gradient-to-r from-blue-900/20 to-purple-900/20">
                <h2 className="text-3xl font-bold text-white mb-2">技术术语库</h2>
                <p className="text-app-gray-light">深入了解索尼图像传感器的核心技术与品牌标识。</p>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {terms.map((term, index) => (
                    <div key={index} className="glass-card p-6 hover:bg-white/5 transition-colors group">
                        <div className="flex items-start justify-between mb-4">
                            <h3 className="text-xl font-bold text-app-blue group-hover:text-app-blue-light transition-colors">
                                {term.title}
                            </h3>
                            <span className="text-xs font-medium px-2 py-1 rounded bg-white/10 text-app-gray-light">
                                {term.category}
                            </span>
                        </div>
                        <p className="text-white mb-4 font-medium">{term.description}</p>
                        <ul className="space-y-2">
                            {term.details.map((detail, idx) => (
                                <li key={idx} className="text-sm text-app-gray-light flex items-start">
                                    <span className="mr-2 text-app-blue">•</span>
                                    <span>{detail}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default GlossaryView;
