// lib/schema.ts

import { z } from "zod";

export const LifeQuerySchema = z.object({
  name: z.string().min(2, "请输入真实姓名"),
  gender: z.enum(["male", "female"]),
  birthDate: z.string().refine((val) => !isNaN(Date.parse(val)), "请输入有效日期"),
  birthTime: z.string().min(1, "请选择出生时辰"),
  birthPlace: z.string().min(2, "请输入出生地点"),
  token: z.string().optional(),
});

export const filterLifeQuerySchema = LifeQuerySchema.omit({ token: true });

export type LifeQuery = z.infer<typeof LifeQuerySchema>;

export const SettingsSchema = z.object({
  apiUrl: z.string()
    .trim()
    .min(1, "API 地址不能为空") // 👈 核心修改：禁止为空
    .url("请输入有效的 URL (例如 https://api.openai.com/v1)"),

  apiKey: z.string()
    .trim()
    .min(1, "API Key 不能为空") // 👈 核心修改：禁止为空
    .startsWith("sk-", { message: "通常以 sk- 开头" }), // 增加一个简单的格式检查，可选

  model: z.string()
    .trim()
    .min(1, "模型名称不能为空"), // 👈 核心修改：禁止为空
});

export type SettingsType = z.infer<typeof SettingsSchema>;

export type KlinePoint = {
  age: number;
  year: number;
  open: number;
  close: number;
  high: number;
  low: number;
  event: string;      // 关键事件
  suggestion: string; // 趋吉避凶建议
};

export type AnalyzeResponse = {
  klineData: KlinePoint[];
  analysis: string;
  elements: string;
  deepAnalysis: DeepAnalysisType;
};

// 类型定义补充
export type DeepAnalysisType = {
  heaven: {
    constellation: string;
    trend: string;
    warning: string;
  };
  earth: {
    luckyElement: string;
    wealthDirection: string;
    romanceDirection: string;
    avoidDirection: string;
    advice: string;
  };
  human: {
    nobleman: string;
    villainChar: string;
    conflict: string;
    resolution: string;
  };
  fortune: {
    turningPoints: number[];
    summary: string;
  };
}