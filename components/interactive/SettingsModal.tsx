"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SettingsSchema, SettingsType } from "@/lib/schema";
import { X, Save, RotateCcw, Settings, Server, Key, Cpu, AlertCircle } from "lucide-react";
import clsx from "clsx";
import toast from 'react-hot-toast';

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
    const [isSaved, setIsSaved] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors }, // 获取错误状态
    } = useForm<SettingsType>({
        resolver: zodResolver(SettingsSchema),
        defaultValues: {
            apiUrl: "",
            apiKey: "",
            model: "",
        },
        mode: "onSubmit", // 点击提交时才触发校验
    });

    // 打开时回显数据
    useEffect(() => {
        if (isOpen) {
            const storedSettings = localStorage.getItem("destiny_core_settings");
            if (storedSettings) {
                try {
                    const parsed = JSON.parse(storedSettings);
                    setValue("apiUrl", parsed.apiUrl);
                    setValue("apiKey", parsed.apiKey);
                    setValue("model", parsed.model);
                } catch (e) {
                    console.error("Failed to parse settings", e);
                }
            }
        }
    }, [isOpen, setValue]);

    // 只有校验通过(valid)才会执行这个函数
    const onSubmit = (data: SettingsType) => {
        localStorage.setItem("destiny_core_settings", JSON.stringify(data));
        setIsSaved(true);
        toast.success("操作成功!");
        setTimeout(() => {
            setIsSaved(false);
            onClose();
        }, 2000);
    };

    const handleReset = () => {
        localStorage.removeItem("destiny_core_settings");
        reset({ apiUrl: "", apiKey: "", model: "" });
    };

    if (!isOpen) return null;

    // 样式定义
    const inputBaseClass = "w-full bg-black/50 border rounded px-3 py-2 text-sm text-gold-100 placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-gold-500/20 font-mono transition-all";
    const labelClass = "text-xs text-gold-500/70 mb-1.5 flex items-center gap-2 uppercase tracking-wider";
    // 错误提示组件
    const ErrorMsg = ({ msg }: { msg?: string }) => {
        if (!msg) return null;
        return (
            <div className="flex items-center gap-1 text-[10px] text-red-400 mt-1.5 animate-pulse">
                <AlertCircle size={10} />
                <span>{msg}</span>
            </div>
        );
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" onClick={onClose} />

            <div className="relative w-full max-w-md bg-[#0a0a0a] border border-gold-500/30 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden">
                <div className="h-1 w-full bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-50" />

                {/* handleSubmit 会在调用 onSubmit 之前自动进行 Zod 校验 */}
                <form onSubmit={handleSubmit(onSubmit)} className="p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-gold-500 flex items-center gap-2">
                            <Settings className="w-5 h-5 animate-spin-slow" />
                            <span>系统核心配置</span>
                        </h3>
                        <button type="button" onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="space-y-5">
                        {/* API URL */}
                        <div>
                            <label className={labelClass}><Server size={14} /> API Endpoint</label>
                            <input
                                {...register("apiUrl")}
                                placeholder="https://api.openai.com/v1"
                                className={clsx(inputBaseClass, errors.apiUrl ? "border-red-500/50" : "border-gold-500/20")}
                            />
                            <ErrorMsg msg={errors.apiUrl?.message} />
                        </div>

                        {/* API Key */}
                        <div>
                            <label className={labelClass}><Key size={14} /> Auth Key</label>
                            <input
                                type="password"
                                {...register("apiKey")}
                                placeholder="sk-..."
                                className={clsx(inputBaseClass, errors.apiKey ? "border-red-500/50" : "border-gold-500/20")}
                            />
                            <ErrorMsg msg={errors.apiKey?.message} />
                        </div>

                        {/* Model */}
                        <div>
                            <label className={labelClass}><Cpu size={14} /> Model Name</label>
                            <input
                                {...register("model")}
                                placeholder="gemini-2.5-pro"
                                className={clsx(inputBaseClass, errors.model ? "border-red-500/50" : "border-gold-500/20")}
                            />
                            <ErrorMsg msg={errors.model?.message} />
                        </div>
                    </div>

                    <div className="mt-8 flex gap-3">
                        <button
                            type="button"
                            onClick={handleReset}
                            className="px-4 py-2 rounded border border-gray-800 text-gray-400 text-xs hover:bg-gray-800 hover:text-white transition-colors flex items-center gap-2"
                        >
                            <RotateCcw size={14} />
                            重置
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2 rounded bg-gold-600/10 border border-gold-500/50 text-gold-500 text-sm font-bold hover:bg-gold-600 hover:text-black transition-all flex items-center justify-center gap-2"
                        >
                            <Save size={16} />
                            {isSaved ? "已保存" : "保存配置"}
                        </button>
                    </div>
                </form>
                <div className="text-center text-xs text-gray-500 mb-4">没有配置文件？<a href="https://poixe.com/i/fdiuhm" className="text-gold-500 hover:underline" target="_blank">点我</a> </div>
            </div>
        </div>
    );
}