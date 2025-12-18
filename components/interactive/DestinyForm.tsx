"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LifeQuery, LifeQuerySchema } from "@/lib/schema";
import { Loader2, Sparkles, MapPin, Calendar, User, KeyRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";

export default function DestinyForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, watch, setValue, handleSubmit, formState: { errors } } = useForm<LifeQuery>({
    resolver: zodResolver(LifeQuerySchema),
    defaultValues: { gender: "male", token: "" }
  });

  const currentGender = watch("gender");

  const onSubmit = async (data: LifeQuery) => {
    setIsSubmitting(true);
    const params = new URLSearchParams();
    Object.entries(data).forEach(([key, value]) => params.append(key, value as string));

    // 模拟仪式感延迟
    setTimeout(() => {
      router.push(`/report?${params.toString()}`);
    }, 800);
  };

  // 通用输入框样式封装
  const inputWrapperClass = "relative group bg-white/5 rounded-lg transition-colors hover:bg-white/10 focus-within:bg-ink-950/80 focus-within:ring-1 focus-within:ring-gold-500/50";
  const inputClass = "w-full bg-transparent border-none text-gray-100 placeholder:text-gray-600 px-4 py-3 focus:ring-0 focus:outline-none text-sm font-medium";
  const iconClass = "absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-gold-500 transition-colors";
  const labelClass = "block text-xs text-gray-500 mb-1.5 ml-1 font-medium tracking-wide";

  return (
    <div className="w-full max-w-2xl mx-auto relative z-20">

      {/* 背景光晕装饰 */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gold-500/5 blur-3xl rounded-full pointer-events-none" />

      {/* 主卡片 */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="relative bg-ink-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl overflow-hidden"
      >
        {/* 顶部装饰线 */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500/50 to-transparent opacity-50" />

        <div className="space-y-6">

          {/* 第一行：姓名 + 性别 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 姓名 */}
            <div>
              <label className={clsx(labelClass, "text-left block")}>阁下尊姓大名</label>
              <div className={inputWrapperClass}>
                <User size={16} className={iconClass} />
                <input
                  {...register("name")}
                  className={clsx(inputClass, "pl-10")}
                  placeholder="请输入姓名"
                  autoComplete="off"
                />
              </div>
              {errors.name && <p className="text-red-400 text-xs mt-1 ml-1 text-left">{errors.name.message}</p>}
            </div>

            {/* 性别选择 (Tab 样式替代 Select) */}
            <div>
              <label className={clsx(labelClass, "text-left block")}>命造乾坤</label>
              <div className="flex bg-white/5 rounded-lg p-1 h-[46px]">
                <button
                  type="button"
                  onClick={() => setValue("gender", "male")}
                  className={clsx(
                    "flex-1 rounded-md text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2",
                    currentGender === "male"
                      ? "bg-gradient-to-br from-blue-900/80 to-ink-900 text-blue-200 shadow-inner border border-blue-500/30"
                      : "text-gray-500 hover:text-gray-300"
                  )}
                >
                  <span className={clsx("w-1.5 h-1.5 rounded-full", currentGender === "male" ? "bg-blue-400" : "bg-gray-600")} />
                  乾造 (男)
                </button>
                <button
                  type="button"
                  onClick={() => setValue("gender", "female")}
                  className={clsx(
                    "flex-1 rounded-md text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2",
                    currentGender === "female"
                      ? "bg-gradient-to-br from-rose-900/80 to-ink-900 text-rose-200 shadow-inner border border-rose-500/30"
                      : "text-gray-500 hover:text-gray-300"
                  )}
                >
                  <span className={clsx("w-1.5 h-1.5 rounded-full", currentGender === "female" ? "bg-rose-400" : "bg-gray-600")} />
                  坤造 (女)
                </button>
              </div>
            </div>
          </div>

          {/* 第二行：日期 + 时间 */}
          <div>
            <label className={clsx(labelClass, "text-left block")}>落地生辰 (公历)</label>
            <div className="flex gap-3">
              <div className={clsx(inputWrapperClass, "flex-[2]")}>
                <Calendar size={16} className={iconClass} />
                <input
                  type="date"
                  {...register("birthDate")}
                  className={clsx(inputClass, "pl-10 py-[11px] appearance-none [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:opacity-50 cursor-pointer")}
                />
              </div>
              <div className={clsx(inputWrapperClass, "flex-1 min-w-[100px]")}>
                <select
                  {...register("birthTime")}
                  className={clsx(inputClass, "appearance-none cursor-pointer text-center")}
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <option key={i} value={i * 2} className="bg-ink-900 text-gray-200">
                      {['子 (23-01)', '丑 (01-03)', '寅 (03-05)', '卯 (05-07)', '辰 (07-09)', '巳 (09-11)', '午 (11-13)', '未 (13-15)', '申 (15-17)', '酉 (17-19)', '戌 (19-21)', '亥 (21-23)'][i]}
                    </option>
                  ))}
                </select>
                {/* 自定义箭头 */}
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
            {errors.birthDate && <p className="text-red-400 text-xs mt-1 ml-1 text-left">{errors.birthDate.message}</p>}
          </div>

          {/* 第三行：出生地 */}
          <div>
            <label className={clsx(labelClass, "text-left block")}>降生地点</label>
            <div className={inputWrapperClass}>
              <MapPin size={16} className={iconClass} />
              <input
                {...register("birthPlace")}
                className={clsx(inputClass, "pl-10")}
                placeholder="例如：中国 · 北京"
              />
            </div>
            {errors.birthPlace && <p className="text-red-400 text-xs mt-1 ml-1 text-left">{errors.birthPlace.message}</p>}
          </div>

          {/* 密码，使用密码走系统api */}
          <div>
            <label className={clsx(labelClass, "text-left block")}>天机密钥</label>
            <div className={inputWrapperClass}>
              <KeyRound size={16} className={iconClass} />
              <input
                {...register("token")}
                className={clsx(inputClass, "pl-10")}
                placeholder="例如：sk-xxx"
              />
            </div>
            <p className="text-left text-[10px] text-gray-600 mt-4 font-serif">
              * 使用密钥可直接起卦，否则自定义配置，获取密钥请联系管理员
            </p>
          </div>

          {/* 提交按钮 */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="relative w-full overflow-hidden group rounded-lg p-[1px] focus:outline-none focus:ring-2 focus:ring-gold-500/50"
            >
              {/* 按钮边框流光动画 */}
              <span className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)] group-hover:bg-[conic-gradient(from_90deg_at_50%_50%,#FFD700_0%,#d4af37_50%,#FFD700_100%)] opacity-70" />

              {/* 按钮主体 */}
              <span className="relative flex h-full w-full items-center justify-center rounded-lg bg-ink-950 px-8 py-4 text-sm font-bold text-white backdrop-blur-3xl transition-all group-hover:bg-ink-900 group-hover:text-gold-400">
                {isSubmitting ? (
                  <Loader2 className="animate-spin mr-2" />
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 text-gold-500 group-hover:animate-pulse" />
                    启动天机推演
                  </>
                )}
              </span>
            </button>
            <p className="text-center text-[10px] text-gray-600 mt-4 font-serif">
              * 数据仅用于即时演算，系统将严格遵守天道保密协议
            </p>
          </div>

        </div>
      </form>

    </div>
  );
}