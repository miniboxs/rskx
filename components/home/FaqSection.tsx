export default function FaqSection() {
    const faqs = [
        {
            q: "算命结果会因为我的现状而改变吗？",
            a: "“命”是先天蓝图，“运”是后天轨迹。K线图推演的是基于先天八字的能量起伏趋势。就像天气预报预测会下雨（命），但您可以选择带伞或不出门（运）。我们的系统帮助您预知“天气”，从而做出最优的决策，改变结果。"
        },
        {
            q: "为什么需要出生地的经纬度？",
            a: "中国古代计时以“真太阳时”为准。北京时间的12点，在乌鲁木齐和在上海对应的太阳角度截然不同。为了精准排盘，我们必须通过您的出生经纬度，将钟表时间校正为当地真实的太阳时间，误差控制在分钟级。"
        },
        {
            q: "这套系统属于哪一派系？子平还是紫微？",
            a: "本系统以《三命通会》的子平八字法为骨架，融合《紫微斗数》的星盘神煞体系为血肉。既看五行生克的宏观强弱，也看流年神煞的微观吉凶，是数术界集大成的算法融合。"
        },
        {
            q: "若算出运势不好，有化解之法吗？",
            a: "K线图中的“低谷”并非绝路，而是提示您“蛰伏”的信号。在运势低分年份，系统会给出风水布局建议（如通过颜色、方位调整磁场）以及行为建议（如宜进修、忌投资）。知险而避，即为化解。"
        }
    ];

    return (
        <section id="faq" className="py-24 bg-ink-900/30 border-t border-gold-500/10">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-serif text-gold-500 mb-4">问道解惑</h2>
                    <p className="text-gray-500">心中有疑，方能求真</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {faqs.map((item, i) => (
                        <div key={i} className="bg-ink-950 border border-gold-500/10 p-6 rounded-lg hover:border-gold-500/30 transition-colors group">
                            <h3 className="text-paper font-bold mb-3 flex items-start gap-3">
                                <span className="text-gold-500/50 font-serif italic text-xl">Q.</span>
                                {item.q}
                            </h3>
                            <p className="text-gray-500 text-sm leading-relaxed pl-8 border-l border-gold-500/10 group-hover:border-gold-500/30 transition-colors">
                                {item.a}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}