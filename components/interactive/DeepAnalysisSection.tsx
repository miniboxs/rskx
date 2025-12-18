// components/interactive/DeepAnalysisSection.tsx

"use client";

import { Compass, Moon, Users, Unlock, AlertTriangle, Sparkles, MapPin, UserCheck, UserX, ShieldCheck } from "lucide-react";
import { DeepAnalysisType } from "@/lib/schema";

export default function DeepAnalysisSection({ data }: { data: DeepAnalysisType }) {
    if (!data) return null;

    return (
        <div className="mt-8 space-y-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>

            {/* 分隔符 */}
            <div className="flex items-center gap-4 py-4">
                <div className="h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent flex-1" />
                <span className="text-gold-500 text-xs font-bold tracking-[0.3em] uppercase flex items-center gap-2">
                    <Unlock size={12} /> 维度深度解析
                </span>
                <div className="h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent flex-1" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                {/* 1. 天时 - 星宿与节气 */}
                <div className="bg-[#0f0f10] border border-gray-800 rounded-lg p-5 group hover:border-purple-500/30 transition-colors relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-purple-900/10 blur-[40px] rounded-full pointer-events-none"></div>

                    <div className="flex items-center gap-3 mb-4 text-purple-400">
                        <Moon size={18} />
                        <h4 className="font-bold text-sm">天时 · 星野垂象</h4>
                    </div>

                    <p className="text-sm text-gray-300 leading-relaxed mb-4">
                        命盘对应二十八宿之<span className="text-purple-200 font-bold mx-1">{data.heaven.constellation}</span>分野。
                        当前大运流转，正值<span className="text-purple-200 mx-1">{data.heaven.trend}</span>。
                    </p>

                    <div className="bg-purple-900/10 border border-purple-500/20 rounded p-3 text-xs text-purple-300 flex items-start gap-2">
                        <AlertTriangle size={14} className="mt-0.5 shrink-0" />
                        <span><span className="font-bold">天机警示：</span>{data.heaven.warning}</span>
                    </div>
                </div>

                {/* 2. 地利 - 方位与磁场 */}
                <div className="bg-[#0f0f10] border border-gray-800 rounded-lg p-5 group hover:border-emerald-500/30 transition-colors relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-900/10 blur-[40px] rounded-full pointer-events-none"></div>

                    <div className="flex items-center gap-3 mb-4 text-emerald-400">
                        <Compass size={18} />
                        <h4 className="font-bold text-sm">地利 · 堪舆磁场</h4>
                    </div>

                    <p className="text-sm text-gray-300 mb-4">
                        喜用<span className="text-emerald-200 font-bold mx-1">{data.earth.luckyElement}</span>。
                        {data.earth.advice}
                    </p>

                    <div className="space-y-2 bg-black/20 p-3 rounded border border-gray-800/50">
                        <div className="flex justify-between text-xs items-center">
                            <span className="text-gray-500 flex items-center gap-1"><Sparkles size={10} /> 本命财位</span>
                            <span className="text-emerald-300 font-mono font-bold">{data.earth.wealthDirection}</span>
                        </div>
                        <div className="flex justify-between text-xs items-center">
                            <span className="text-gray-500 flex items-center gap-1"><MapPin size={10} /> 桃花吉位</span>
                            <span className="text-emerald-300 font-mono font-bold">{data.earth.romanceDirection}</span>
                        </div>
                        <div className="flex justify-between text-xs items-center border-t border-gray-800/50 pt-2 mt-2">
                            <span className="text-gray-500 flex items-center gap-1"><ShieldCheck size={10} /> 煞气规避</span>
                            <span className="text-red-400/80 font-mono font-bold">{data.earth.avoidDirection}</span>
                        </div>
                    </div>
                </div>

                {/* 3. 人和 - 贵人与刑克 */}
                <div className="bg-[#0f0f10] border border-gray-800 rounded-lg p-5 group hover:border-rose-500/30 transition-colors relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-rose-900/10 blur-[40px] rounded-full pointer-events-none"></div>

                    <div className="flex items-center gap-3 mb-4 text-rose-400">
                        <Users size={18} />
                        <h4 className="font-bold text-sm">人和 · 刑冲合害</h4>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-start gap-3">
                            <div className="mt-1 bg-rose-900/20 p-1.5 rounded text-rose-400">
                                <UserX size={14} />
                            </div>
                            <div>
                                <h5 className="text-xs text-gray-500 mb-0.5">格局隐患</h5>
                                <p className="text-sm text-gray-300">{data.human.conflict}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="mt-1 bg-rose-900/20 p-1.5 rounded text-rose-400">
                                <UserCheck size={14} />
                            </div>
                            <div>
                                <h5 className="text-xs text-gray-500 mb-0.5">识人断相</h5>
                                <p className="text-sm text-gray-300">
                                    贵人属相：<span className="text-rose-200">{data.human.nobleman}</span><br />
                                    防备特征：<span className="text-gray-400">{data.human.villainChar}</span>
                                </p>
                            </div>
                        </div>

                        <div className="bg-rose-950/30 border border-rose-900/30 rounded p-2 text-xs text-rose-300/80 mt-2">
                            <span className="font-bold">化解：</span>{data.human.resolution}
                        </div>
                    </div>
                </div>

            </div>

            {/* 底部：锦囊妙计 (替代原本的广告位) */}
            <div className="relative rounded-xl overflow-hidden p-[1px] group">
                {/* 边框流光 - 依然保留，作为高亮效果 */}
                <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#000_0%,#d4af37_50%,#000_100%)] opacity-20 group-hover:opacity-40 transition-opacity" />

                <div className="relative bg-[#080808] rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-6 border border-gold-900/20">
                    <div className="flex-1 space-y-2">
                        <h3 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-yellow-600 flex items-center gap-2">
                            <Sparkles size={18} className="text-gold-500" />
                            流年锦囊已开启
                        </h3>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            天机推演显示，您在
                            {data.fortune.turningPoints.map((age, i) => (
                                <span key={age} className="text-gold-200 font-mono text-base mx-1 font-bold border-b border-gold-500/30">
                                    {age}岁
                                    {i < data.fortune.turningPoints.length - 1 && "、"}
                                </span>
                            ))}
                            将迎来人生重大转折。
                        </p>
                        <p className="text-xs text-gray-500 italic border-l-2 border-gold-500/30 pl-3 py-1">
                            “{data.fortune.summary}”
                        </p>
                    </div>

                    <div className="shrink-0 text-right hidden md:block">
                        <div className="text-[10px] text-gray-600 font-mono mb-1">DATA VERIFIED</div>
                        <div className="text-gold-500/40 text-2xl font-black tracking-widest">DESTINY</div>
                    </div>
                </div>
            </div>
        </div>
    );
}