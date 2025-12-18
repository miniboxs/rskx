"use client";

import clsx from "clsx";

export default function HeroBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">

            {/* 1. 原有的顶部极光 (保持氛围色) */}
            <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-jade/10 blur-[120px] rounded-full mix-blend-screen" />

            {/* 2. 动态八卦阵容器 */}
            <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] md:w-[1000px] md:h-[1000px] opacity-[0.03]">
                <svg viewBox="0 0 1000 1000" className="w-full h-full">
                    <defs>
                        {/* 定义渐变，让八卦图更有质感 */}
                        <radialGradient id="bagua-grad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                            <stop offset="0%" stopColor="#fff" stopOpacity="0" />
                            <stop offset="80%" stopColor="#d4af37" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
                        </radialGradient>
                    </defs>

                    {/* --- 外圈：先天八卦方位 (顺时针极慢旋转) --- */}
                    <g className="origin-center animate-[spin_120s_linear_infinite]">
                        {/* 装饰环 */}
                        <circle cx="500" cy="500" r="480" fill="none" stroke="url(#bagua-grad)" strokeWidth="1" strokeDasharray="10 10" opacity="0.5" />
                        <circle cx="500" cy="500" r="450" fill="none" stroke="#d4af37" strokeWidth="1" opacity="0.3" />

                        {/* 八卦爻线生成 (使用简单的矩形模拟三爻) */}
                        {Array.from({ length: 8 }).map((_, i) => {
                            const rotation = i * 45;
                            return (
                                <g key={i} transform={`rotate(${rotation} 500 500)`}>
                                    {/* 爻线组：推送到圆周边缘 */}
                                    <g transform="translate(500, 60)">
                                        {/* 上爻 */}
                                        <rect x="-40" y="0" width="80" height="8" fill="currentColor" className="text-gray-200" rx="2" />
                                        {/* 中爻 (随机断开模拟阴阳，为了视觉效果固定几种模式) */}
                                        {i % 2 === 0 ? (
                                            <rect x="-40" y="15" width="80" height="8" fill="currentColor" className="text-gray-200" rx="2" />
                                        ) : (
                                            <>
                                                <rect x="-40" y="15" width="35" height="8" fill="currentColor" className="text-gray-200" rx="2" />
                                                <rect x="5" y="15" width="35" height="8" fill="currentColor" className="text-gray-200" rx="2" />
                                            </>
                                        )}
                                        {/* 下爻 */}
                                        {i % 3 === 0 ? (
                                            <>
                                                <rect x="-40" y="30" width="35" height="8" fill="currentColor" className="text-gray-200" rx="2" />
                                                <rect x="5" y="30" width="35" height="8" fill="currentColor" className="text-gray-200" rx="2" />
                                            </>
                                        ) : (
                                            <rect x="-40" y="30" width="80" height="8" fill="currentColor" className="text-gray-200" rx="2" />
                                        )}
                                    </g>
                                </g>
                            );
                        })}
                    </g>

                    {/* --- 中圈：天干地支刻度 (逆时针慢转) --- */}
                    <g className="origin-center animate-[spin_60s_linear_infinite_reverse]">
                        <circle cx="500" cy="500" r="350" fill="none" stroke="#d4af37" strokeWidth="1" strokeDasharray="4 6" opacity="0.4" />
                        {/* 简单的刻度线 */}
                        {Array.from({ length: 60 }).map((_, i) => (
                            <line
                                key={i}
                                x1="500" y1="180" x2="500" y2="200"
                                stroke="currentColor"
                                className="text-gray-400"
                                transform={`rotate(${i * 6} 500 500)`}
                            />
                        ))}
                    </g>

                    {/* --- 内圈：太极双鱼 (顺时针中速转) --- */}
                    <g className="origin-center animate-[spin_20s_linear_infinite]">
                        <circle cx="500" cy="500" r="150" fill="none" stroke="currentColor" className="text-gold-500" strokeWidth="2" opacity="0.3" />
                        {/* 抽象太极 S 线 */}
                        <path d="M500,350 A75,75 0 0 1 500,500 A75,75 0 0 0 500,650" fill="none" stroke="currentColor" className="text-gray-300" strokeWidth="2" />
                        <path d="M500,350 A150,150 0 0 0 500,650" fill="none" stroke="currentColor" className="text-gray-300" strokeWidth="1" strokeDasharray="5 5" opacity="0.5" />
                        <circle cx="500" cy="425" r="15" fill="currentColor" className="text-gray-500" opacity="0.5" />
                        <circle cx="500" cy="575" r="15" fill="none" stroke="currentColor" className="text-gray-500" strokeWidth="2" opacity="0.5" />
                    </g>

                </svg>
            </div>

            {/* 3. 底部遮罩：让八卦图底部淡出，与页面自然融合 */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-ink-950 to-transparent" />
        </div>
    );
}