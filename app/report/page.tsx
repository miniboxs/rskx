// app/report/page.tsx
"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { KlinePoint, DeepAnalysisType, AnalyzeResponse } from "@/lib/schema";
import StockKLineChart from "@/components/interactive/DestinyChart";
import DeepAnalysisSection from "@/components/interactive/DeepAnalysisSection";
import Header from "@/components/layout/Header";
import { ArrowLeft, RefreshCw, Share2, Sparkles, Zap } from "lucide-react";
import clsx from "clsx";
import toast, { Toaster } from 'react-hot-toast';

function LoadingView() {
    return (
        <div className="min-h-screen bg-ink-950 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5"></div>
            <div className="w-20 h-20 border-4 border-gold-500/30 border-t-gold-500 rounded-full animate-spin mb-6" />
            <h2 className="text-xl font-serif text-gold-500 animate-pulse">正在链接太虚算力矩阵...</h2>
        </div>
    );
}

function ReportContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    // 数据状态
    const [klineData, setKlineData] = useState<KlinePoint[]>([]);
    const [elements, setElements] = useState<string>("");
    const [analysis, setAnalysis] = useState<string>("");
    const [deepAnalysis, setDeepAnalysis] = useState<DeepAnalysisType | null>(null);

    const [status, setStatus] = useState<"connecting" | "complete" | "error">("connecting");
    const [loadingStep, setLoadingStep] = useState("正在链接太虚算力矩阵...");
    const hasFetched = useRef(false);

    useEffect(() => {
        if (status !== "connecting") return;

        const steps = [
            "正在链接太虚算力矩阵...",
            "解析先天八字元代码...",
            "回溯六十甲子流年...",
            "推演多维命运切片...",
            "生成人生 K 线图谱..."
        ];
        let stepIndex = 0;
        const interval = setInterval(() => {
            stepIndex++;
            if (stepIndex < steps.length) {
                setLoadingStep(steps[stepIndex]);
            }
        }, 1500);
        return () => clearInterval(interval);
    }, [status]);

    useEffect(() => {
        if (!searchParams.get("name") || hasFetched.current) return;
        hasFetched.current = true;

        const fetchData = async () => {
            try {
                const query = {
                    name: searchParams.get("name"),
                    gender: searchParams.get("gender"),
                    birthDate: searchParams.get("birthDate"),
                    birthTime: searchParams.get("birthTime"),
                    birthPlace: searchParams.get("birthPlace"),
                    token: searchParams.get("token"),
                };

                // 读取配置
                const savedSettings = localStorage.getItem("destiny_core_settings");
                const headers: Record<string, string> = {
                    "Content-Type": "application/json"
                };
                if (savedSettings) {
                    const { apiUrl, apiKey, model } = JSON.parse(savedSettings);
                    if (apiUrl) headers["x-custom-api-url"] = apiUrl;
                    if (apiKey) headers["x-custom-api-key"] = apiKey;
                    if (model) headers["x-custom-model"] = model;
                }

                const response = await fetch("/api/analyze", {
                    method: "POST",
                    headers: headers,
                    body: JSON.stringify(query),
                });

                if (
                    response.status === 403 ||
                    response.status === 401 ||
                    response.status === 400 ||
                    response.status === 500
                ) {
                    const error = await response.json();
                    toast.error(error.msg);
                    throw new Error('403 Forbidden');
                }

                if (!response.ok) {
                    const error = await response.json().catch(() => ({ msg: "请求失败" }));
                    toast.error(error.msg || "天机连接中断");
                    throw new Error(error.msg || "Fetch failed");
                }

                const data: AnalyzeResponse = await response.json();

                setKlineData(data.klineData || []);
                setElements(data.elements || "");
                setAnalysis(data.analysis || "");
                setDeepAnalysis(data.deepAnalysis || null);

                setStatus("complete");

            } catch (error) {
                console.error(error);
                setStatus("error");
            }
        };

        fetchData();
    }, [searchParams]);

    // Loading 界面
    if (status === "connecting") {
        return (
            <div className="min-h-screen bg-ink-950 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5"></div>
                <div className="w-24 h-24 border-2 border-gold-500/20 border-t-gold-500 rounded-full animate-spin mb-8 relative flex items-center justify-center">
                    <div className="w-16 h-16 border-2 border-gold-500/10 border-b-gold-500/50 rounded-full animate-spin-slow-reverse"></div>
                </div>
                <h2 className="text-xl font-serif text-gold-500 tracking-widest animate-pulse">
                    {loadingStep}
                </h2>
                <p className="text-xs text-gray-600 mt-4 font-mono">
                    Running /usr/bin/destiny_calc --json --force
                </p>
            </div>
        );
    }

    // Error 界面
    if (status === "error") {
        return (
            <div className="min-h-screen bg-ink-950 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-5"></div>
                <div className="relative w-24 h-24 mb-8">
                    <div className="absolute inset-0 border-2 border-red-500/20 border-t-red-500 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Zap className="w-10 h-10 text-red-500 animate-pulse" />
                    </div>
                </div>
                <h2 className="text-xl font-serif text-gold-500 tracking-widest animate-pulse">
                    天机连接中断
                </h2>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050505] text-gray-300 font-sans selection:bg-gold-900 selection:text-gold-500">
            <Header />

            <main className="pt-24 pb-20 px-4 md:px-8 max-w-[1600px] mx-auto">
                {/* 顶部工具栏 */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 border-b border-gray-800 pb-4 gap-4">
                    <div className="flex items-center gap-4">
                        <button onClick={() => router.push('/')} className="hover:text-gold-500 transition-colors">
                            <ArrowLeft size={20} />
                        </button>
                        <div>
                            <h1 className="text-xl font-bold text-gray-100 flex items-center gap-2">
                                {searchParams.get("name")}
                                <span className={clsx("text-xs px-2 py-0.5 rounded", searchParams.get("gender") === 'male' ? 'bg-blue-900/30 text-blue-400' : 'bg-rose-900/30 text-rose-400')}>
                                    {searchParams.get("gender") === 'male' ? '乾造' : '坤造'}
                                </span>
                            </h1>
                            <div className="flex items-center gap-2 text-xs mt-1 font-mono">
                                <span className="text-gray-500">CODE:</span>
                                {elements ? (
                                    <span className="text-gold-400 animate-fade-in">{elements}</span>
                                ) : (
                                    <span className="w-24 h-4 bg-gray-800 rounded animate-pulse"></span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button onClick={() => window.location.reload()} className="p-2 hover:bg-gray-800 rounded text-gray-400 hover:text-white transition">
                            <RefreshCw size={18} />
                        </button>
                        <button className="flex items-center gap-2 bg-gold-600/10 text-gold-500 px-4 py-2 rounded hover:bg-gold-600/20 transition border border-gold-500/20 text-sm font-bold">
                            <Share2 size={16} />
                            <span className="hidden md:inline">泄露天机</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[500px] mb-8">

                    {/* 左侧：K线主图 (占3列) */}
                    <div className="lg:col-span-3 bg-[#0a0a0a] border border-gray-800 rounded-lg overflow-hidden flex flex-col relative shadow-2xl h-[450px] lg:h-auto">
                        <div className="h-10 border-b border-gray-800 flex items-center px-4 bg-[#111] text-xs font-mono justify-between">
                            <div className="flex gap-4">
                                <span className="text-gold-500 font-bold flex items-center gap-2">
                                    <Zap size={14} /> LIFELINE (100Y)
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-gray-500"></span>
                                <span className="text-gray-500">MARKET CLOSED</span>
                            </div>
                        </div>

                        <div className="flex-1 w-full h-full relative">
                            {klineData && klineData.length > 0 ? (
                                <StockKLineChart data={klineData} />
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-600 text-sm font-mono">
                                    WAITING FOR SIGNAL...
                                </div>
                            )}
                        </div>
                    </div>

                    {/* 右侧：分析面板 (纯文本+统计) */}
                    <div className="flex flex-col gap-4">
                        {/* 大师判词 */}
                        <div className="flex-1 bg-[#0a0a0a] border border-gray-800 rounded-lg p-5 overflow-y-auto custom-scrollbar relative min-h-[300px]">
                            <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-2">
                                <Sparkles size={16} className="text-gold-500" />
                                <h3 className="text-gold-500 font-bold text-sm uppercase tracking-wider">大师判词</h3>
                            </div>

                            <div className="text-sm leading-7 text-gray-300 font-serif text-justify whitespace-pre-wrap animate-fade-in">
                                {analysis}
                            </div>
                        </div>

                        {/* 极值概览 */}
                        {klineData && klineData.length > 0 && (
                            <div className="bg-[#0a0a0a] border border-gray-800 rounded-lg p-5 flex flex-col gap-4 animate-fade-in-up">
                                <div className="flex justify-between items-end border-b border-gray-800 pb-2">
                                    <span className="text-xs text-gray-500">人生巅峰 (HIGH)</span>
                                    <span className="text-xl font-mono text-red-500 font-bold">
                                        {Math.max(...klineData.map(d => d.high ?? 50))}
                                    </span>
                                </div>
                                <div className="flex justify-between items-end">
                                    <span className="text-xs text-gray-500">人生低谷 (LOW)</span>
                                    <span className="text-xl font-mono text-green-500 font-bold">
                                        {Math.min(...klineData.map(d => d.low ?? 50))}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* --- 第二部分：底部通栏 (天时地利人和) --- */}
                {/* 传递 deepAnalysis 数据给子组件 */}
                {status === "complete" && deepAnalysis && (
                    <div className="mt-12 animate-fade-in-up">
                        <DeepAnalysisSection data={deepAnalysis} />
                    </div>
                )}

            </main>
        </div>
    );
}

// --- 3. 默认导出 ---
export default function ReportPage() {
    return (
        <Suspense fallback={<LoadingView />}>
            <ReportContent />
            <Toaster />
        </Suspense>
    );
}