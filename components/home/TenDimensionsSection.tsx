"use client";

import clsx from "clsx";
import { useMemo } from "react";
import Link from "next/link";

// 数据保持不变，文案已经很完美了
const DIMENSIONS = [
    {
        id: 1, title: "一命 · 初始代码", sub: "The Source Code",
        desc: "命者，先天之定数也。在我们的算法中，这是您的「只读存储器 (ROM)」。它由出生那一刻的天体引力波（四柱八字）决定，构成了您人生 K 线的基准轴，决定了振幅的上下限。"
    },
    {
        id: 2, title: "二运 · 趋势波动", sub: "Market Trend",
        desc: "运者，后天之起伏也。犹如 K 线图中的 MA 均线系统。命是车，运是路。即使是超跑，行于泥泞沼泽亦难行。我们精准计算大运流年的每一次「金叉」与「死叉」。"
    },
    {
        id: 3, title: "三风水 · 环境参数", sub: "Environment Variables",
        desc: "风水并非迷信，而是磁场物理学。它是您所处时空的「环境参数配置」。居家朝向、办公方位，系统通过出生地经纬度，修正地磁偏角对您运势的加权影响。"
    },
    {
        id: 4, title: "四积阴德 · 隐形资产", sub: "Hidden Assets",
        desc: "阴德即量子纠缠层面的善意回馈。在算法模型中，这是一项特殊的「隐藏加分系数」。虽不可见，但在关键的「黑天鹅」事件中，往往能触发熔断保护机制。"
    },
    {
        id: 5, title: "五读书 · 算法迭代", sub: "Algorithm Update",
        desc: "读书是唯一能主动重构大脑神经网络的方式。通过摄入高维信息，您可以重写底层的认知逻辑。在人生 K 线图中，读书能有效提高「支撑位」的高度。"
    },
    {
        id: 6, title: "六名 · 符号咒语", sub: "Symbolic Call",
        desc: "名字是被人呼唤最多的咒语。声波的频率共振会持续影响潜意识。好的 ID 能带来正向的声场反馈。我们分析汉字的音律五行，判断其谐振指数。"
    },
    {
        id: 7, title: "七相 · 数据面板", sub: "Display Interface",
        desc: "相由心生，脸是灵魂的显示器。面部微表情与骨相结构，折射了当下的气运状态。气色红润则 K 线翻红，印堂发黑则破位下行。这是最直观的技术指标。"
    },
    {
        id: 8, title: "八敬神 · 敬畏之心", sub: "Reverence",
        desc: "敬神非迷信，而是保持对未知的敬畏，降低决策中的傲慢（Hubris）风险。在博弈论中，保持敬畏之心的玩家，往往能活得比激进派更久。"
    },
    {
        id: 9, title: "九交贵人 · 节点互联", sub: "Node Networking",
        desc: "贵人是您人生网络中的「超级节点」。链接一个超级节点，能瞬间提升您的网络权重。系统将分析您流年中的「天乙贵人」出现时机，助您完成阶层跃迁。"
    },
    {
        id: 10, title: "十养生 · 续航能力", sub: "Battery Life",
        desc: "身体是革命的本钱，也是算力的物理载体。若硬件损坏，再好的软件也无法运行。养生即是维护服务器稳定性，确保您能撑到牛市到来的那一天。"
    },
];

// --- 新增：SVG 工厂组件 ---
// 根据 ID 返回对应的抽象意境 SVG
const DimensionSvg = ({ id }: { id: number }) => {
    // 通用样式：默认深灰，父级 hover 时变金，带过渡动画
    const pathClass = "stroke-gray-700 group-hover:stroke-gold-500/80 transition-colors duration-700 ease-in-out";
    const fillClass = "fill-gray-800/20 group-hover:fill-gold-500/10 transition-colors duration-700 ease-in-out";
    // 核心发光点样式
    const coreClass = "fill-gray-800 group-hover:fill-gold-400 transition-colors duration-700 animate-pulse";

    // 定义发光滤镜 (Defs)
    const SvgDefs = () => (
        <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
            <linearGradient id="cyber-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.1" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0.3" />
            </linearGradient>
        </defs>
    );

    const content = useMemo(() => {
        switch (id) {
            case 1: // 一命 (Source Code): 同心圆 + DNA螺旋 + 核心点
                return (
                    <g filter="url(#glow)">
                        <circle cx="100" cy="100" r="80" className={pathClass} strokeWidth="1" fill="none" strokeDasharray="4 4" />
                        <circle cx="100" cy="100" r="50" className={pathClass} strokeWidth="2" fill="none" />
                        <circle cx="100" cy="100" r="20" className={fillClass} />
                        {/* 抽象 DNA 链 */}
                        <path d="M60,60 Q80,100 60,140 M140,60 Q120,100 140,140" className={pathClass} fill="none" strokeWidth="2" />
                        <circle cx="100" cy="100" r="6" className={coreClass} />
                        {/* 二进制装饰 */}
                        <text x="90" y="170" className="fill-gray-700 group-hover:fill-gold-500 text-[10px] font-mono transition-colors">0101 1010</text>
                    </g>
                );
            case 2: // 二运 (Trends): 波浪线 + 上升箭头
                return (
                    <g filter="url(#glow)">
                        {/* 背景网格 */}
                        <path d="M20,50 L180,50 M20,100 L180,100 M20,150 L180,150" className="stroke-gray-800/50 group-hover:stroke-gold-900/30 transition-colors" strokeWidth="1" />
                        {/* 波动趋势线 */}
                        <path d="M20,120 C60,140 80,60 120,90 S160,40 180,20" className={pathClass} fill="none" strokeWidth="3" />
                        {/* 另一条趋势线 */}
                        <path d="M20,140 C50,150 90,110 130,130 S170,80 180,70" className={pathClass} fill="none" opacity="0.5" strokeWidth="1.5" strokeDasharray="5,5" />
                        {/* 上升箭头 */}
                        <path d="M160,40 L180,20 M180,20 L180,50" className={pathClass} fill="none" strokeWidth="3" strokeLinecap="round" />
                    </g>
                );
            case 3: // 三风水 (Environment): 罗盘 + 八卦
                return (
                    <g filter="url(#glow)">
                        <circle cx="100" cy="100" r="70" className={pathClass} strokeWidth="1.5" fill="none" />
                        {/* 八卦简易符号 (乾坤离坎) */}
                        <path d="M90,20 L110,20 M90,25 L110,25 M90,30 L110,30" className={pathClass} strokeWidth="2" /> {/* 乾 */}
                        <path d="M90,180 L98,180 M102,180 L110,180 M90,175 L98,175 M102,175 L110,175 M90,170 L98,170 M102,170 L110,170" className={pathClass} strokeWidth="2" /> {/* 坤 */}
                        {/* 指南针指针 */}
                        <path d="M100,60 L110,100 L100,140 L90,100 Z" className={fillClass} stroke="none" />
                        <path d="M100,60 L100,140" className={pathClass} strokeWidth="1" />
                        <circle cx="100" cy="100" r="5" className={coreClass} />
                    </g>
                );
            case 4: // 四积阴德 (Hidden Assets): 发光的种子/能量球
                return (
                    <g filter="url(#glow)">
                        {/* 外部保护层 */}
                        <path d="M100,20 C50,20 20,60 20,100 C20,150 60,180 100,180 C140,180 180,150 180,100 C180,60 150,20 100,20 Z" className={pathClass} fill="none" strokeWidth="1" opacity="0.5" />
                        {/* 内部核心能量 */}
                        <circle cx="100" cy="100" r="30" className={fillClass} />
                        <circle cx="100" cy="100" r="15" className={coreClass} filter="url(#glow)" />
                        {/* 向外辐射的光芒 */}
                        <path d="M100,60 L100,40 M100,140 L100,160 M60,100 L40,100 M140,100 L160,100" className={pathClass} strokeWidth="2" strokeLinecap="round" />
                    </g>
                );
            case 5: // 五读书 (Update): 打开的书 + 上升的数据流
                return (
                    <g filter="url(#glow)">
                        {/* 书本轮廓 */}
                        <path d="M40,140 L80,160 L160,140 L120,120 Z M40,140 L40,100 L80,120 L80,160 M160,140 L160,100 L120,80 L80,100" className={pathClass} fill="none" strokeWidth="2" strokeLinejoin="round" />
                        {/* 上升的数据流 */}
                        <path d="M80,100 L80,40" className={pathClass} strokeWidth="2" strokeDasharray="4 2" />
                        <path d="M120,80 L120,20" className={pathClass} strokeWidth="2" strokeDasharray="4 2" />
                        <circle cx="80" cy="30" r="4" className={coreClass} />
                        <circle cx="120" cy="10" r="4" className={coreClass} />
                    </g>
                );
            case 6: // 六名 (Symbolic Call): 印章 + 声波
                return (
                    <g filter="url(#glow)">
                        {/* 印章方框 */}
                        <rect x="60" y="60" width="80" height="80" rx="4" className={pathClass} fill="none" strokeWidth="3" />
                        {/* 抽象汉字结构 (类似一个'名'字或符咒) */}
                        <path d="M80,80 L120,80 M100,80 L100,120 M80,120 L120,120 M90,90 L110,110" className={pathClass} fill="none" strokeWidth="2" />
                        {/* 向外扩散的声波 */}
                        <path d="M150,100 A 50 50 0 0 1 150 140" className={pathClass} fill="none" strokeWidth="1.5" opacity="0.6" />
                        <path d="M165,90 A 70 70 0 0 1 165 150" className={pathClass} fill="none" strokeWidth="1.5" opacity="0.3" />
                    </g>
                );
            case 7: // 七相 (Display Interface): 人脸扫描 + 数据点
                return (
                    <g filter="url(#glow)">
                        {/* 人脸轮廓 */}
                        <path d="M60,80 C60,40 140,40 140,80 C140,130 120,160 100,170 C80,160 60,130 60,80 Z" className={pathClass} fill="none" strokeWidth="2" />
                        {/* 扫描线 */}
                        <line x1="40" y1="100" x2="160" y2="100" className="stroke-gold-500/50 group-hover:stroke-gold-500 transition-colors duration-700" strokeWidth="2" />
                        {/* 关键数据点 (眉心, 颧骨) */}
                        <circle cx="100" cy="70" r="4" className={coreClass} />
                        <circle cx="80" cy="110" r="3" className={coreClass} />
                        <circle cx="120" cy="110" r="3" className={coreClass} />
                    </g>
                );
            case 8: // 八敬神 (Reverence): 祭坛 + 升起的烟气
                return (
                    <g filter="url(#glow)">
                        {/* 祭坛基座 */}
                        <path d="M40,160 L160,160 L140,120 L60,120 Z" className={pathClass} fill="none" strokeWidth="2" />
                        <rect x="70" y="110" width="60" height="10" className={pathClass} fill="none" />
                        {/* 升起的烟气 (抽象线条) */}
                        <path d="M100,110 C80,80 120,80 100,50 C90,35 110,30 100,10" className={pathClass} fill="none" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
                        <circle cx="100" cy="20" r="5" className={coreClass} filter="url(#glow)" />
                    </g>
                );
            case 9: // 九交贵人 (Networking): 节点网络
                return (
                    <g filter="url(#glow)">
                        {/* 连线 */}
                        <line x1="100" y1="100" x2="50" y2="50" className={pathClass} strokeWidth="1" />
                        <line x1="100" y1="100" x2="150" y2="40" className={pathClass} strokeWidth="1" />
                        <line x1="100" y1="100" x2="160" y2="120" className={pathClass} strokeWidth="1" />
                        <line x1="100" y1="100" x2="60" y2="160" className={pathClass} strokeWidth="1" />
                        {/* 周围小节点 */}
                        <circle cx="50" cy="50" r="8" className={fillClass} />
                        <circle cx="150" cy="40" r="6" className={fillClass} />
                        <circle cx="160" cy="120" r="7" className={fillClass} />
                        <circle cx="60" cy="160" r="5" className={fillClass} />
                        {/* 中心大节点 (超级节点) */}
                        <circle cx="100" cy="100" r="15" className={coreClass} filter="url(#glow)" />
                        <circle cx="100" cy="100" r="25" className={pathClass} fill="none" strokeWidth="1.5" strokeDasharray="3 3" />
                    </g>
                );
            case 10: // 十养生 (Battery Life): 能量核心 + 循环
                return (
                    <g filter="url(#glow)">
                        {/* 外部循环箭头 */}
                        <path d="M100,20 A80,80 0 0 1 180,100" className={pathClass} fill="none" strokeWidth="2" strokeDasharray="10 5" markerEnd="url(#arrowhead)" />
                        <path d="M100,180 A80,80 0 0 1 20,100" className={pathClass} fill="none" strokeWidth="2" strokeDasharray="10 5" markerEnd="url(#arrowhead)" />

                        {/* 核心能量块 (类似电池) */}
                        <rect x="70" y="60" width="60" height="80" rx="8" className={pathClass} fill="none" strokeWidth="3" />
                        <rect x="85" y="45" width="30" height="15" rx="2" className={pathClass} fill="none" strokeWidth="3" />
                        {/* 能量液面 */}
                        <rect x="75" y="90" width="50" height="45" rx="4" className={fillClass} />
                        <circle cx="100" cy="112.5" r="8" className={coreClass} />
                    </g>
                );
            default: return null;
        }
    }, [id]);

    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" className="w-full h-full p-8 md:p-12">
            <SvgDefs />
            {content}
        </svg>
    );
};


export default function TenDimensionsSection() {
    return (
        <section id="ten-dimensions" className="py-24 bg-ink-950 relative overflow-hidden">
            {/* 背景纹理 - 替换为纯 CSS 噪点或保持微弱图案 */}
            <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')] pointer-events-none mix-blend-overlay"></div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

                {/* 头部标题 (保持不变) */}
                <div className="text-center mb-24 animate-fade-in-up">
                    <div className="inline-block px-3 py-1 mb-4 border border-gold-500/30 rounded-full bg-gold-500/5 text-gold-400 text-xs tracking-[0.3em]">
                        THE TEN DIMENSIONS
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-paper via-gray-200 to-gray-500 font-serif mb-6">
                        全维参数 · <span className="text-gold-500">推演逻辑</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
                        凡夫畏果，菩萨畏因。
                        <br />
                        我们的算法不仅看「果」（K线走势），更深究其「因」。
                        <br />
                        融合古籍《增广贤文》之十维智慧，重构人生数据模型。
                    </p>
                </div>

                {/* 十大维度列表 - Z型布局 */}
                <div className="space-y-0">
                    {DIMENSIONS.map((item, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <div
                                key={item.id}
                                // 增加 scroll-mt-24 确保锚点定位准确
                                className={clsx(
                                    "flex flex-col items-center gap-10 md:gap-20 py-20 border-b border-gold-500/5 last:border-0 group scroll-mt-32",
                                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                                )}
                            >
                                {/* SVG 图片区域 - 核心改动 */}
                                {/* 使用 group-hover 来控制 SVG 内部的状态 */}
                                <div className="w-full md:w-1/2 relative h-[320px] md:h-[420px] flex items-center justify-center rounded-3xl overflow-hidden bg-[#0a0a0a] border border-gray-800/50 group-hover:border-gold-500/40 transition-all duration-700 shadow-2xl shadow-black/50 group-hover:shadow-gold-900/20">

                                    {/* 背景光效 (Hover时激活) */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-gold-500/0 via-transparent to-gold-500/0 group-hover:from-gold-500/5 group-hover:to-gold-900/10 transition-all duration-1000 opacity-0 group-hover:opacity-100" />
                                    <div className="absolute -inset-1 bg-gradient-to-r from-gold-500/20 via-transparent to-gold-500/20 blur-xl opacity-0 group-hover:opacity-30 transition-all duration-1000 group-hover:duration-200" />

                                    {/* 内嵌 SVG 组件 */}
                                    <div className="relative z-10 w-full h-full transition-transform duration-700 group-hover:scale-105">
                                        <DimensionSvg id={item.id} />
                                    </div>

                                    {/* 装饰文字 */}
                                    <div className="absolute bottom-6 left-6 z-20 flex flex-col items-start">
                                        <span className="text-7xl font-bold text-white/5 font-serif absolute -top-12 -left-4 select-none group-hover:text-gold-500/10 transition-colors">
                                            {index + 1}
                                        </span>
                                        <span className="text-gray-500 group-hover:text-gold-500/80 text-[10px] tracking-[0.2em] uppercase border border-gray-700/50 group-hover:border-gold-500/30 px-3 py-1.5 rounded-full bg-[#050505]/80 backdrop-blur-sm transition-colors">
                                            {item.sub}
                                        </span>
                                    </div>
                                </div>

                                {/* 文字区域 (保持不变) */}
                                <div className="w-full md:w-1/2 text-center md:text-left space-y-6 md:px-8">
                                    <h3 className="text-2xl md:text-4xl font-bold text-gray-100 font-serif">
                                        <span className="text-gold-600 mr-3 opacity-40 text-xl font-sans group-hover:text-gold-500 group-hover:opacity-100 transition-all">
                                            {String(index + 1).padStart(2, '0')}.
                                        </span>
                                        {item.title.split(' · ')[0]}
                                        <span className="text-gold-800 mx-2 group-hover:text-gold-500 transition-colors">·</span>
                                        <span className="text-gray-400 font-light text-xl md:text-2xl group-hover:text-gray-200 transition-colors">{item.title.split(' · ')[1]}</span>
                                    </h3>

                                    <div className="w-12 h-0.5 bg-gray-800 mx-auto md:mx-0 group-hover:w-24 group-hover:bg-gold-500/50 transition-all duration-700"></div>

                                    <p className="text-gray-400 leading-8 font-light text-base md:text-lg">
                                        {item.desc}
                                    </p>

                                    <div className="pt-6 opacity-50 group-hover:opacity-100 transition-opacity duration-700 transform translate-y-4 group-hover:translate-y-0">
                                        <span className="inline-flex items-center gap-2 text-xs text-gold-600 border-b border-gold-600/30 pb-1 cursor-pointer hover:text-gold-400 hover:border-gold-400 transition-all uppercase tracking-wider">
                                            <Link href={'/'}>Start Analysis &rarr;</Link>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}