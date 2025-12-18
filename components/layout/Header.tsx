'use client'

import { Compass, Menu, X, Settings } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import SettingsModal from "@/components/interactive/SettingsModal";
import { Toaster } from 'react-hot-toast';

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false); // 控制设置弹窗

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <>
            <header className="fixed top-0 left-0 w-full z-50 h-20 border-b border-gold-500/10 bg-ink-950/90 backdrop-blur-md transition-all">
                <div className="container mx-auto px-6 h-full flex items-center justify-between">
                    {/* Logo 区域 */}
                    <Link href="/" className="flex items-center gap-3 group" onClick={closeMobileMenu}>
                        <div className="relative w-10 h-10 flex items-center justify-center">
                            <Compass className="w-full h-full text-gold-500 group-hover:rotate-180 transition-transform duration-1000 ease-in-out" strokeWidth={1.5} />
                            <div className="absolute inset-0 bg-gold-500/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold tracking-[0.2em] text-gold-500 font-serif">人生K线</span>
                            <span className="text-[10px] text-gray-500 tracking-widest uppercase">Destiny Analytics</span>
                        </div>
                    </Link>

                    {/* 桌面导航 */}
                    <nav className="hidden md:flex items-center gap-10">
                        <Link
                            href="/"
                            className="group relative text-sm font-bold text-gray-400 hover:text-gold-400 transition-colors tracking-widest uppercase"
                        >
                            <span className="relative z-10">太极</span>
                            <span className="absolute -inset-2 bg-gold-500/0 group-hover:bg-gold-500/5 rounded blur-md transition-all duration-500"></span>
                        </Link>

                        <Link
                            href="/#ten-dimensions"
                            className="group relative text-sm font-bold text-gray-400 hover:text-gold-400 transition-colors tracking-widest uppercase"
                        >
                            <span className="relative z-10">十神</span>
                            <span className="absolute -top-3 -right-3 text-[9px] text-gray-600 group-hover:text-gold-500/50 transition-colors font-serif transform scale-75 opacity-0 group-hover:opacity-100 duration-500">
                                造化
                            </span>
                        </Link>

                        <Link
                            href="/#philosophy"
                            className="group relative text-sm font-bold text-gray-400 hover:text-gold-400 transition-colors tracking-widest uppercase"
                        >
                            <span className="relative z-10">玄机</span>
                            <span className="absolute -top-3 -right-3 text-[9px] text-gray-600 group-hover:text-gold-500/50 transition-colors font-serif transform scale-75 opacity-0 group-hover:opacity-100 duration-500">
                                推演
                            </span>
                        </Link>

                        <Link
                            href="/#faq"
                            className="group relative text-sm font-bold text-gray-400 hover:text-gold-400 transition-colors tracking-widest uppercase"
                        >
                            <span className="relative z-10">指迷</span>
                        </Link>
                    </nav>

                    <button
                        onClick={() => setIsSettingsOpen(true)}
                        className="text-gray-500 hover:text-gold-500 transition-colors p-2 rounded-full hover:bg-gold-500/10"
                        title="配置 API"
                    >
                        <Settings className="w-5 h-5" strokeWidth={1.5} />
                    </button>

                    {/* 移动端菜单按钮 */}
                    <button
                        onClick={toggleMobileMenu}
                        className="md:hidden relative w-10 h-10 flex items-center justify-center text-gold-500 hover:text-gold-400 transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? (
                            <X className="w-6 h-6" strokeWidth={1.5} />
                        ) : (
                            <Menu className="w-6 h-6" strokeWidth={1.5} />
                        )}
                    </button>
                </div>

                {/* 移动端导航菜单 */}
                <div
                    className={`md:hidden fixed top-20 left-0 w-full bg-ink-950/95 backdrop-blur-xl border-b border-gold-500/10 transition-all duration-500 ease-out ${isMobileMenuOpen
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 -translate-y-4 pointer-events-none"
                        }`}
                >
                    <nav className="container mx-auto px-6 py-8 flex flex-col gap-6">
                        {/* 太极 */}
                        <Link
                            href="/"
                            onClick={closeMobileMenu}
                            className="group relative flex items-center justify-between py-4 border-b border-gold-500/5 hover:border-gold-500/20 transition-all"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-2 h-2 rounded-full bg-gold-500/50 group-hover:bg-gold-500 transition-colors" />
                                <span className="text-lg font-bold text-gray-300 group-hover:text-gold-400 transition-colors tracking-widest uppercase">
                                    太极
                                </span>
                            </div>
                            <span className="text-xs text-gray-600 font-serif">万物原点</span>
                        </Link>

                        {/* 十神 */}
                        <Link
                            href="/#ten-dimensions"
                            onClick={closeMobileMenu}
                            className="group relative flex items-center justify-between py-4 border-b border-gold-500/5 hover:border-gold-500/20 transition-all"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-2 h-2 rounded-full bg-gold-500/50 group-hover:bg-gold-500 transition-colors" />
                                <span className="text-lg font-bold text-gray-300 group-hover:text-gold-400 transition-colors tracking-widest uppercase">
                                    十神
                                </span>
                            </div>
                            <span className="text-xs text-gray-600 font-serif">造化之理</span>
                        </Link>

                        {/* 玄机 */}
                        <Link
                            href="/#philosophy"
                            onClick={closeMobileMenu}
                            className="group relative flex items-center justify-between py-4 border-b border-gold-500/5 hover:border-gold-500/20 transition-all"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-2 h-2 rounded-full bg-gold-500/50 group-hover:bg-gold-500 transition-colors" />
                                <span className="text-lg font-bold text-gray-300 group-hover:text-gold-400 transition-colors tracking-widest uppercase">
                                    玄机
                                </span>
                            </div>
                            <span className="text-xs text-gray-600 font-serif">推演之术</span>
                        </Link>

                        {/* 指迷 */}
                        <Link
                            href="/#faq"
                            onClick={closeMobileMenu}
                            className="group relative flex items-center justify-between py-4 border-b border-gold-500/5 hover:border-gold-500/20 transition-all"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-2 h-2 rounded-full bg-gold-500/50 group-hover:bg-gold-500 transition-colors" />
                                <span className="text-lg font-bold text-gray-300 group-hover:text-gold-400 transition-colors tracking-widest uppercase">
                                    指迷
                                </span>
                            </div>
                            <span className="text-xs text-gray-600 font-serif">解惑答疑</span>
                        </Link>
                    </nav>

                    {/* 移动端底部装饰 */}
                    <div className="h-16 bg-gradient-to-b from-transparent to-ink-950" />
                </div>

                {/* 移动端背景遮罩 */}
                {isMobileMenuOpen && (
                    <div
                        className="md:hidden fixed inset-0 top-20 bg-black/50 backdrop-blur-sm z-[-1]"
                        onClick={closeMobileMenu}
                    />
                )}
            </header>

            {/* --- 挂载设置弹窗 --- */}
            <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
            <Toaster />
        </>
    );
}
