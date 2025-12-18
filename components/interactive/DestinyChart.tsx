// components/report/StockKLineChart.tsx
"use client";

import { useEffect, useState, useMemo } from "react";
import { KlinePoint } from "@/lib/schema";
import {
    ComposedChart,
    Bar,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    ReferenceLine
} from "recharts";

// 1. 计算移动平均线 (MA)
const calculateMA = (dayCount: number, data: KlinePoint[]) => {
    return data.map((item, index) => {
        if (index < dayCount - 1) {
            return { ...item, [`MA${dayCount}`]: null };
        }
        const sum = data.slice(index - dayCount + 1, index + 1).reduce((a, b) => a + b.close, 0);
        return { ...item, [`MA${dayCount}`]: sum / dayCount };
    });
};

// 2. 自定义蜡烛图形状
const CandlestickShape = (props: any) => {
    const { x, y, width, height, payload } = props;
    const { open, close, high, low } = payload;

    // 判定涨跌 (红涨绿跌)
    const isRising = close >= open;
    const color = isRising ? "#ef4444" : "#22c55e"; // red-500 : green-500

    // 修正高度，避免高度为0看不见
    const bodyHeight = Math.max(Math.abs(open - close), 1);
    // 坐标系Y轴向下为正，所以 y 应该是 high (数值大) 对应的像素位置 还是 low? 
    // Recharts 会处理 y，但 Bar 的 height 是 body 的高度。

    // 我们需要手动计算 Wick (影线) 的坐标
    // 注意：props 中的 y 是 Bar 顶部的坐标 (即 max(open, close))
    // props 中的 height 是 Bar 的高度
    // 我们需要根据 scale 转换 high 和 low。
    // 但在 Custom Shape 中，直接操作像素比较麻烦，最简单的 Hack 是：
    // 利用 Bar 绘制 Body，利用 Line 绘制 Wick？不，这里必须画 SVG。

    // Recharts 传递给 shape 的 props 包含坐标转换后的值吗？
    // 通常 Bar 的 y 和 height 是基于 dataKey 计算的。
    // 为了画出完整的蜡烛，我们需要 High 和 Low 的像素坐标。
    // 这在 Recharts 自定义 Shape 里比较难获取 YAxis 的 scale 函数。

    // *** 替代方案 ***: 
    // 使用 ErrorBar? 不好控制颜色。
    // 使用 "BoxPlot" 逻辑? 
    // 最稳妥方案：只画 Body (Bar)，然后用一根 Line (Composed) 画 High/Low? 
    // 或者：手动计算。
    // 这里我们简化：为了视觉效果，我们在 Bar 内部画 SVG path。
    // 我们依然需要知道 High/Low 的像素位置。
    // 由于 Recharts 没暴露 scale 给 shape，我们用更巧妙的组合图表法：
    // Bar (Range) 对应 Body
    // ErrorBar 对应 Shadow? 

    // *** 最终方案 (Visual Hack) ***:
    // 使用 ComposedChart。
    // 1. Bar: dataKey=[min(open, close), max(open, close)] 绘制实体。
    // 2. ErrorBar: 绘制影线。
    // 但是 ErrorBar 只能一种颜色。

    // 所以，还是回归 SVG path。虽然拿不到 scale，但我们可以利用 props.y (top) 和 props.height。
    // 假设我们把 Bar 的 dataKey 设为 [low, high]，那么 Bar 会覆盖整个影线范围。
    // 然后我们在 Shape 里画 Body。

    const yBottom = y + height; // 低点像素
    const yTop = y;             // 高点像素

    // 整个 Bar 代表 High 到 Low 的范围
    // 此时我们需要计算 Open 和 Close 在这个范围内的相对位置
    const range = high - low;
    if (range === 0) return null;

    const closeY = yTop + (high - close) / range * height;
    const openY = yTop + (high - open) / range * height;

    const bodyTop = Math.min(openY, closeY);
    const bodyBottom = Math.max(openY, closeY);
    const bodyH = Math.max(bodyBottom - bodyTop, 1); // 最小1px

    // 中心线 X
    const cx = x + width / 2;

    return (
        <g>
            {/* 上影线 + 下影线 (其实就是一根贯穿 high low 的线) */}
            <line x1={cx} y1={yTop} x2={cx} y2={yBottom} stroke={color} strokeWidth={1} />
            {/* 实体 Body */}
            <rect
                x={x}
                y={bodyTop}
                width={width}
                height={bodyH}
                fill={isRising ? "#0a0a0a" : color} // 阳线空心(背景色)或者实心，这里选实心好看点，或者仿股票软件：红是空心，绿是实心？
                stroke={color}
                strokeWidth={1.5}
            />
        </g>
    );
};

// Tooltip 组件
const StockTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        const isUp = data.close >= data.open;
        return (
            <div className="bg-[#111]/90 border border-gray-700 p-3 rounded text-xs font-mono shadow-xl backdrop-blur-sm z-50">
                <p className="text-gray-400 mb-1">{data.year}年 ({data.age}岁)</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    <span className="text-gray-500">开盘:</span> <span className={isUp ? "text-red-500" : "text-green-500"}>{data.open.toFixed(1)}</span>
                    <span className="text-gray-500">收盘:</span> <span className={isUp ? "text-red-500" : "text-green-500"}>{data.close.toFixed(1)}</span>
                    <span className="text-gray-500">最高:</span> <span className="text-red-400">{data.high.toFixed(1)}</span>
                    <span className="text-gray-500">最低:</span> <span className="text-green-400">{data.low.toFixed(1)}</span>
                </div>
                <div className="mt-2 pt-2 border-t border-gray-800 text-gold-500">
                    事件: {data.event}
                </div>
                <div className="text-gray-400 mt-1">
                    建议: {data.suggestion}
                </div>
            </div>
        );
    }
    return null;
};

export default function StockKLineChart({ data }: { data: KlinePoint[] }) {
    // 状态：用于控制“实时加载”动画
    const [displayedData, setDisplayedData] = useState<KlinePoint[]>([]);

    // 预处理数据：计算均线
    const fullData = useMemo(() => {
        const withMA5 = calculateMA(5, data);
        const withMA10 = calculateMA(10, withMA5); // 这里简单叠加
        return withMA10;
    }, [data]);

    // 动画逻辑：模拟Ticker
    useEffect(() => {
        setDisplayedData([]); // 重置
        let index = 0;
        const interval = setInterval(() => {
            if (index >= fullData.length) {
                clearInterval(interval);
                return;
            }
            // 每次增加 1-3 个点，模拟速度变化
            const step = index < 20 ? 1 : 2;
            setDisplayedData(prev => fullData.slice(0, index + step));
            index += step;
        }, 50); // 50ms 刷新一次

        return () => clearInterval(interval);
    }, [fullData]);

    return (
        <div className="w-full h-full min-h-[400px] select-none cursor-crosshair">
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={displayedData} margin={{ top: 20, right: 30, bottom: 20, left: 0 }}>
                    <defs>
                        <linearGradient id="bgGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#111" stopOpacity={0.1} />
                            <stop offset="95%" stopColor="#111" stopOpacity={0} />
                        </linearGradient>
                    </defs>

                    <CartesianGrid stroke="#222" strokeDasharray="3 3" vertical={false} />

                    <XAxis
                        dataKey="age"
                        tick={{ fill: '#555', fontSize: 10 }}
                        axisLine={{ stroke: '#333' }}
                        interval={9}
                        tickFormatter={(val) => `${val}岁`}
                    />

                    <YAxis
                        domain={['dataMin - 5', 'dataMax + 5']}
                        orientation="right"
                        tick={{ fill: '#555', fontSize: 10 }}
                        axisLine={false}
                        mirror={true} // 把刻度放到图表里面
                    />

                    <Tooltip content={<StockTooltip />} isAnimationActive={false} />

                    <ReferenceLine y={60} stroke="#333" strokeDasharray="3 3" label={{ position: 'left', value: '及格线', fill: '#333', fontSize: 10 }} />

                    {/* 均线 MA5 */}
                    <Line
                        type="monotone"
                        dataKey="MA5"
                        stroke="#fff"
                        strokeWidth={1}
                        dot={false}
                        isAnimationActive={false} // 关闭Recharts自带动画，使用我们的Ticker动画
                    />

                    {/* 均线 MA10 */}
                    <Line
                        type="monotone"
                        dataKey="MA10"
                        stroke="#eab308"
                        strokeWidth={1}
                        dot={false}
                        isAnimationActive={false}
                    />

                    {/* 蜡烛图本体 
                        技巧：Bar 的 dataKey 设为 [low, high] 以占据整个垂直空间
                        然后用 Custom Shape 画出真正的 Open/Close Body
                    */}
                    <Bar
                        dataKey={(item) => [item.low, item.high]} // 传入数组，Bar 就会画在这个区间
                        shape={<CandlestickShape />}
                        isAnimationActive={false}
                    />

                </ComposedChart>
            </ResponsiveContainer>
        </div>
    );
}