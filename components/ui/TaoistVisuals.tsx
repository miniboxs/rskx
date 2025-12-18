export function LuoPanSvg() {
    return (
        <div className="relative w-full h-full flex items-center justify-center opacity-80">
            {/* 外圈：二十四山 */}
            <svg viewBox="0 0 400 400" className="w-full h-full animate-spin-slow text-gold-500/20 absolute">
                <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" strokeWidth="1" />
                <circle cx="200" cy="200" r="160" fill="none" stroke="currentColor" strokeWidth="1" />
                {Array.from({ length: 24 }).map((_, i) => (
                    <line
                        key={i}
                        x1="200" y1="40" x2="200" y2="10"
                        stroke="currentColor"
                        transform={`rotate(${i * 15} 200 200)`}
                    />
                ))}
                <path id="textPath" d="M 40,200 A 160,160 0 0,1 360,200" fill="none" />
                <text className="text-[10px] fill-current uppercase tracking-[1em]">
                    <textPath href="#textPath" startOffset="50%" textAnchor="middle">
                        Heaven Earth Man Destiny Time Space
                    </textPath>
                </text>
            </svg>

            {/* 内圈：八卦 */}
            <svg viewBox="0 0 400 400" className="w-[60%] h-[60%] animate-spin-reverse-slow text-gold-500/40 absolute">
                <circle cx="200" cy="200" r="100" fill="none" stroke="currentColor" strokeWidth="2" />
                {/* 简易卦象线条示意 */}
                {Array.from({ length: 8 }).map((_, i) => (
                    <g key={i} transform={`rotate(${i * 45} 200 200)`}>
                        <rect x="190" y="60" width="20" height="5" fill="currentColor" />
                        <rect x="190" y="70" width="20" height="5" fill="currentColor" />
                        <rect x="190" y="80" width="20" height="5" fill="currentColor" />
                    </g>
                ))}
            </svg>

            {/* 中心：太极 */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-gold-500 to-ink-900 border border-gold-500 shadow-[0_0_30px_rgba(212,175,55,0.3)] animate-pulse-slow" />
        </div>
    );
}

export function StarMapSvg() {
    // 生成随机星宿点
    const stars = Array.from({ length: 40 }).map((_, i) => ({
        cx: Math.random() * 400,
        cy: Math.random() * 400,
        r: Math.random() * 2 + 1,
        opacity: Math.random(),
        delay: Math.random() * 5
    }));

    return (
        <svg viewBox="0 0 400 400" className="w-full h-full text-gold-500">
            {/* 连线网络 */}
            <path d="M50,200 Q200,50 350,200 T200,350" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" className="opacity-20 animate-float" />
            <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="0.5" className="opacity-10" />

            {/* 星星 */}
            {stars.map((s, i) => (
                <circle
                    key={i}
                    cx={s.cx}
                    cy={s.cy}
                    r={s.r}
                    fill="currentColor"
                    opacity={s.opacity}
                    className="animate-pulse"
                    style={{ animationDelay: `${s.delay}s`, animationDuration: '3s' }}
                />
            ))}
        </svg>
    );
}