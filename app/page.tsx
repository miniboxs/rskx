import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PhilosophySection from "@/components/home/PhilosophySection";
import FaqSection from "@/components/home/FaqSection";
import DestinyForm from "@/components/interactive/DestinyForm";
import TenDimensionsSection from "@/components/home/TenDimensionsSection";
import HeroBackground from "@/components/home/HeroBackground"; // 引入新组件

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1 min-h-screen bg-ink-950">

        {/* Hero Section */}
        {/* 注意：去掉了 overflow-hidden (或者确保背景在最底层)，确保 SVG 完整显示 */}
        <section className="relative min-h-[90vh] flex flex-col items-center justify-start text-center pt-32 overflow-hidden">
          {/* --- 背景层 (若隐若现的动态八卦) --- */}
          <HeroBackground />

          {/* --- 内容层 (z-10 确保在八卦图之上) --- */}
          <div className="relative z-10 w-full max-w-5xl mx-auto space-y-10 px-4">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold-500/20 bg-gold-500/5 text-gold-400 text-xs tracking-[0.2em] uppercase backdrop-blur-sm animate-fade-in-up">
              <span className="w-1.5 h-1.5 rounded-full bg-cinnabar animate-pulse"></span>
              The Code of Destiny
            </div>

            {/* 标题 */}
            <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-paper via-paper to-gray-600 font-serif leading-[1.2] animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              命里有时终须有<br />
              <span className="text-gold-500 italic relative inline-block">
                运势
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-cinnabar opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" /></svg>
              </span>
              莫向迷途求
            </h1>

            {/* 副标题 */}
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-serif leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              不要让困惑吞噬了您的潜能。我们剥离了封建迷信的外衣，
              运用古老数术与现代算法，为您绘制一幅长达百年的
              <span className="text-paper border-b border-gold-500/30 mx-1">人生 K 线图</span>。
              <br className="hidden md:block" />
              知进退，明得失，懂取舍。
            </p>

            {/* 表单区域 */}
            <div className="animate-fade-in-up pt-4" style={{ animationDelay: '0.3s' }}>
              <DestinyForm />
            </div>

            <p className="text-xs text-gray-600 mt-8 font-serif">
              * 已有 12,394 位缘主通过本站洞悉天机
            </p>
          </div>
        </section>

        {/* 十维模型 (接在 Hero 下面) */}
        <TenDimensionsSection />

        <PhilosophySection />

        <FaqSection />

        <Footer />
      </main>
    </>
  );
}