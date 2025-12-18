import { LuoPanSvg, StarMapSvg } from "@/components/ui/TaoistVisuals";
import { Scroll, Wind, Map } from "lucide-react";

export default function PhilosophySection() {
    return (
        <section id="philosophy" className="py-24 space-y-32 container mx-auto px-4 overflow-hidden">

            {/* 模块一：天时 (左图右文) - 强调时间与命运的关联 */}
            <div className="flex flex-col md:flex-row items-center gap-16">
                <div className="w-full md:w-1/2 relative min-h-[400px] bg-ink-900/30 rounded-full flex items-center justify-center border border-gold-500/10">
                    <StarMapSvg />
                    <div className="absolute inset-0 bg-radial-gradient from-transparent to-ink-950/80 pointer-events-none" />
                </div>
                <div className="w-full md:w-1/2 space-y-6">
                    <div className="flex items-center gap-2 text-gold-500 text-sm tracking-widest uppercase">
                        <Scroll size={16} />
                        <span>Astronomy & Timing</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-paper leading-tight">
                        夫运者，<br /><span className="text-gold-500">天地之气数也</span>
                    </h2>
                    <p className="text-gray-400 leading-relaxed font-serif text-justify">
                        每一个人的出生时刻，都对应着太空中星辰的特定排列。这不是迷信，而是引力场与宇宙射线对生命初始状态的印刻。
                        我们不创造命运，我们只是通过庞大的历史数据模型，解读您出生那一刻被赋予的“出厂设置”。
                        从紫微垣到二十八星宿，时间不仅是流动的刻度，更是吉凶的坐标。
                    </p>
                    <div className="pt-4 border-l-2 border-gold-500/30 pl-4">
                        <p className="text-sm text-gray-500 italic">“君子俟时而动，顺势而为。”</p>
                    </div>
                </div>
            </div>

            {/* 模块二：地利 (右图左文) - 强调环境与磁场 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-16">
                <div className="w-full md:w-1/2 relative min-h-[400px] flex items-center justify-center">
                    <div className="absolute inset-0 bg-gold-500/5 blur-[100px] rounded-full" />
                    <LuoPanSvg />
                </div>
                <div className="w-full md:w-1/2 space-y-6 md:text-right">
                    <div className="flex items-center gap-2 text-gold-500 text-sm tracking-widest uppercase justify-end">
                        <span>Geography & Field</span>
                        <Map size={16} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-paper leading-tight">
                        地理堪舆，<br /><span className="text-cinnabar">不仅是方位</span>
                    </h2>
                    <p className="text-gray-400 leading-relaxed font-serif text-justify md:text-right">
                        相同的八字，生于江南水乡与塞北漠地，人生轨迹截然不同。
                        本系统独创引入“真太阳时”校正与地磁偏角计算。
                        我们分析的不仅是您的生辰，更结合了出生地的经纬度磁场。
                        风水不是玄虚的鬼神，而是环境心理学与地球物理学的古老智慧。
                        找准您的能量洼地，方能藏风聚气。
                    </p>
                    <div className="pt-4 border-r-2 border-gold-500/30 pr-4 flex justify-end">
                        <p className="text-sm text-gray-500 italic">“地势坤，君子以厚德载物。”</p>
                    </div>
                </div>
            </div>

            {/* 模块三：人和 (K线图隐喻) - 强调趋吉避凶 */}
            <div className="flex flex-col md:flex-row items-center gap-16">
                <div className="w-full md:w-1/2 relative group">
                    {/* 抽象的 K 线走势示意图 SVG */}
                    <svg viewBox="0 0 400 200" className="w-full text-gold-500 drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]">
                        <path d="M0,150 C50,150 50,100 100,100 C150,100 150,180 200,180 C250,180 250,20 300,20 C350,20 350,80 400,80" fill="none" stroke="currentColor" strokeWidth="2" className="animate-[dash_5s_linear_infinite]" strokeDasharray="400" />
                        <circle cx="300" cy="20" r="4" fill="#aa381e" className="animate-ping" />
                    </svg>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                        <span className="block text-4xl font-bold text-white mb-2">82.5</span>
                        <span className="text-xs text-gold-500 uppercase tracking-widest">Life Index</span>
                    </div>
                </div>
                <div className="w-full md:w-1/2 space-y-6">
                    <div className="flex items-center gap-2 text-gold-500 text-sm tracking-widest uppercase">
                        <Wind size={16} />
                        <span>Humanity & Choice</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-paper leading-tight">
                        知命而不信命<br />方为<span className="text-gold-500">上上签</span>
                    </h2>
                    <p className="text-gray-400 leading-relaxed font-serif text-justify">
                        为什么有人少年得志，有人大器晚成？
                        人生就像 K 线图，有波峰必有波谷。大多数人的痛苦，源于在运势低谷时盲目冲刺，在运势巅峰时畏缩不前。
                        我们将复杂的命理流年，量化为可视化的趋势线。
                        不是为了宿命论式的盲从，而是为了让您在“运去”时韬光养晦，在“运来”时扶摇直上。
                    </p>
                </div>
            </div>

        </section>
    );
}