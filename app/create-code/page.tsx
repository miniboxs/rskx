"use client";

import { useActionState } from "react";
import { generateCodesAction } from "@/actions/code"; // 引入上面的 action
import { Loader2, Copy, Terminal } from "lucide-react";
import { useState } from "react";

const initialState = {
  success: false,
  message: "",
  codes: [] as string[]
};

export default function CreateCodePage() {
  const [state, formAction, isPending] = useActionState(generateCodesAction, initialState);
  const [copied, setCopied] = useState(false);
  
  const handleCopy = () => {
    if (state.codes?.length) {
      navigator.clipboard.writeText(state.codes.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-gray-300 font-sans flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-8">

        {/* 标题 */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold-500/10 border border-gold-500/30 mb-4">
            <Terminal className="w-6 h-6 text-gold-500" />
          </div>
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 font-serif">
            天机令牌铸造局
          </h1>
          <p className="text-sm text-gray-500 font-mono">
            ADMINISTRATOR ACCESS ONLY
          </p>
        </div>

        {/* 生成表单 */}
        <div className="bg-[#0a0a0a] border border-gold-500/20 rounded-xl p-8 shadow-2xl">
          <form action={formAction} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-gold-500/80 uppercase tracking-wider font-bold">生成数量</label>
                <input
                  type="number"
                  name="count"
                  defaultValue={10}
                  min={1}
                  max={100}
                  className="w-full bg-black/50 border border-gray-800 rounded px-4 py-3 text-gold-100 focus:border-gold-500/50 focus:outline-none focus:ring-1 focus:ring-gold-500/20 font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-gold-500/80 uppercase tracking-wider font-bold">可用次数 (Nums)</label>
                <input
                  type="number"
                  name="nums"
                  defaultValue={5}
                  min={1}
                  className="w-full bg-black/50 border border-gray-800 rounded px-4 py-3 text-gold-100 focus:border-gold-500/50 focus:outline-none focus:ring-1 focus:ring-gold-500/20 font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-gold-500/80 uppercase tracking-wider font-bold">管理员密码</label>
                <input
                  type="text"
                  name="password"
                  placeholder="请输入管理员密码"
                  className="w-full bg-black/50 border border-gray-800 rounded px-4 py-3 text-gold-100 focus:border-gold-500/50 focus:outline-none focus:ring-1 focus:ring-gold-500/20 font-mono"
                />
                {!state.success && <p className="text-xs text-red-500">{state.message}</p>}
              </div>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-gold-600/10 border border-gold-500/50 text-gold-500 font-bold py-3 rounded hover:bg-gold-600 hover:text-black transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? <Loader2 className="animate-spin" /> : "立即铸造"}
            </button>
          </form>
        </div>

        {/* 结果展示区 */}
        {state.success && state.codes && state.codes.length > 0 && (
          <div className="bg-[#0a0a0a] border border-gray-800 rounded-xl p-6 animate-fade-in-up">
            <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-2">
              <h3 className="text-gold-500 font-bold text-sm uppercase">铸造完成 ({state.codes.length})</h3>
              <button
                onClick={handleCopy}
                className="text-xs flex items-center gap-1 text-gray-500 hover:text-white transition-colors"
              >
                <Copy size={14} />
                {copied ? "已复制" : "复制全部"}
              </button>
            </div>
            <div className="max-h-60 overflow-y-auto custom-scrollbar bg-black/50 rounded p-4 font-mono text-xs text-gray-400 leading-relaxed">
              {state.codes.map((code, index) => (
                <div key={index} className="flex justify-between hover:bg-white/5 px-2 py-1 rounded">
                  <span>{code}</span>
                  <span className="text-green-500/50">ACTIVE</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}