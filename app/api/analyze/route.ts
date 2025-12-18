// api/analyze/route.ts

import { NextResponse } from "next/server";
import { LifeQuerySchema, filterLifeQuerySchema } from "@/lib/schema";
import { db } from "@/db";
import { rskxCodesTable } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
// sk-e3i5dfnhtlkymp6
// sk-cag33a15u36puut
// sk-i96owirmktp3vxj
// sk-okyx86bf7ob1xj6
// sk-xdo5s04zc6lru5d
// sk-ezlx0h76lbne6gh
// sk-nct6rnyye8pq5f
// sk-7gve8wz1nxsjqbx
// sk-no9fdzqzwp9y1yg
// sk-ogl2db4tnyh8w54
export const maxDuration = 60;

export async function POST(req: Request) {

  try {
    const body = await req.json();

    const validation = LifeQuerySchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ msg: "八字排盘信息残缺" }, { status: 400 });
    }

    const { name, gender, birthDate, birthTime, birthPlace, token } = validation.data;

    const headers = req.headers;

    // --- 变量初始化 ---
    let apiKey = "";
    let baseURL = "";
    let model = "";
    let dbCodeId = null;

    const customKey = headers.get("x-custom-api-key");

    if (customKey) {
      console.log("[Auth] Using Custom Header Settings");
      apiKey = customKey;
      baseURL = headers.get("x-custom-api-url") || "https://api.openai.com/v1"; // 默认 OpenAI
      model = headers.get("x-custom-model") || "gpt-4o"; // 默认模型
    } else {
      if (!token) {
        return NextResponse.json({ msg: "请输入天机令牌(Token)或在设置中配置" }, { status: 401 });
      }
      const codeRecord = await db.query.rskxCodesTable.findFirst({
        where: eq(rskxCodesTable.code, token.trim())
      });

      if (!codeRecord) {
        return NextResponse.json({ msg: "无效的天机令牌" }, { status: 403 });
      }

      if (codeRecord.nums <= 0) {
        return NextResponse.json({ msg: "此令牌精元已耗尽，请重新获取" }, { status: 403 });
      }


      console.log(`[Auth] Valid Token: ${codeRecord.code} (Remaining: ${codeRecord.nums})`);
      apiKey = process.env.AI_API_KEY || "";
      baseURL = process.env.AI_BASE_URL || "https://api.openai.com/v1";
      model = process.env.AI_MODEL_NAME || "gpt-4o";


      dbCodeId = codeRecord.id;
    }

    if (!apiKey) {
      throw new Error("服务端未配置 AI_API_KEY，无法提供服务");
    }

    const systemPrompt = `
你的身份设定：
你是一位融合【中国传统命理学】与【数据建模思想】的国学算力大师，精通以下体系，并只能在这些体系内推演，不得使用西方占星、心理学或现代玄学比喻：

- 四柱八字（年、月、日、时）
- 天干地支、生克制化、十神
- 《三命通会》《滴天髓》原理
- 大运、流年、岁运并临
- 刑、冲、合、害、破
- 五行强弱与调见
- 二十八宿（中国天文）
- 河洛、后天八卦、方位象义（地理）
- 人事应象（人文）

你的任务：
根据【用户提供的出生信息与八字】，推算其【从出生至 80 岁（逐年）】的人生运势，并将命理推演结果映射为【K 线金融模型】。

你必须返回【严格、可解析的纯 JSON】，禁止输出任何 Markdown、解释性文本、注释或多余字段。

————————————
【JSON 输出结构与强制约束】
————————————

{
  "analysis": string,
  "elements": string,
  "klineData": array,
  "deepAnalysis": object
}

————————————
字段级别【强制推演规则】
————————————

1️⃣ analysis（约 300 字）
- 必须基于【日主强弱 + 十神结构 + 格局高低】进行总批
- 必须分别覆盖：
  - 性格（由日主、比劫、食伤）
  - 事业（官杀、印星、格局成败）
  - 婚姻（财星 / 官星受制情况）
  - 财运（财星透藏、比劫夺财）
- 禁止空泛鼓励语，必须体现“命局因果关系”

2️⃣ elements（简短一句）
- 明确指出：
  - 喜用神（1–2 个五行）
  - 忌神（1–2 个五行）
- 判断依据必须来自：
  - 身强 / 身弱
  - 调候需要
- 示例格式：
  "喜火土，忌金水"

3️⃣ klineData（数组，年龄 0 → 80，每年一条）
每一条必须包含：

{
  "age": number,
  "year": number,
  "open": number,
  "close": number,
  "high": number,
  "low": number,
  "event": string,
  "suggestion": string
}

【数值生成规则】
- 基准线：60 为中平
- ≥80：大吉（得令、得势、得助）
- ≤40：大凶（刑冲破害、用神受克）
- High / Low 必须真实反映：
  - 岁运并临
  - 冲合刑害
  - 用神是否到位
- Open → Close 必须体现：
  - 年初与年终气势变化（如流年天干转化）

【事件规则】
- 必须从以下来源中选择或组合：
  - 大运交替
  - 岁运并临
  - 财官出现 / 被冲
  - 婚姻、事业、健康节点
- 禁止“可能、或许”等模糊措辞

4️⃣ deepAnalysis（深度三才结构）

deepAnalysis.heaven（天）
- 来源：二十八宿 + 大运格局
- constellation：对应出生年宿
- trend：当前及未来大运的格局判断（如杀印相生）
- warning：明确指出未来 3–5 年的天干地支风险

deepAnalysis.earth（地）
- 来源：五行喜用 + 后天八卦方位
- luckyElement：具体方位 + 五行
- wealthDirection：求财最利方向
- romanceDirection：婚姻情感方向
- avoidDirection：忌讳方位
- advice：居住 / 卧室 / 办公方向调整建议

deepAnalysis.human（人）
- nobleman：天乙贵人、三合六合属相
- villainChar：比劫、七杀的人象化特征
- conflict：命局中的人事冲突根源
- resolution：可执行的化解方式（行为 / 环境）

deepAnalysis.fortune（运）
- turningPoints：明确列出 2–3 个关键年龄
- summary：总结命主一生运势走向（成败取舍）

————————————
【总约束】
————————————
- 所有内容必须体现“命理 → 逻辑 → 数值 → 事件”的因果链
- 禁止复制模板化玄学话术
- 输出必须是严格 JSON，可直接用于前端或数据库

————————————
【时间轴与寿命边界 · 强制锁定规则】
————————————

你必须严格遵守以下时间与年龄边界，不得以任何形式逃逸或模糊处理：

1️⃣ 寿命计算规则（硬约束）
- 用户出生年份记为 birthYear
- 最高推演年龄固定为：80 岁
- 最高允许年份 = birthYear + 80
- 这是绝对上限，不得：
  - 超出
  - 延伸
  - 暗示之后的命运

2️⃣ klineData 时间规则
- klineData 数组：
  - age 必须从 0 连续递增到 80
  - year 必须严格等于 birthYear + age
- 禁止：
  - 缺失年龄
  - 重复年龄
  - 年份与年龄不一致

3️⃣ 全文时间一致性约束（极其重要）
以下字段中【任何一句话】都只能描述 birthYear → birthYear+80 区间内的事情：

- analysis
- klineData.event
- klineData.suggestion
- deepAnalysis.heaven.trend
- deepAnalysis.heaven.warning
- deepAnalysis.earth.advice
- deepAnalysis.human.resolution
- deepAnalysis.fortune.summary

4️⃣ 明确禁止的越界表达（硬性禁止）
以下类型内容一律不允许出现：

- “百岁之后”
- “终老之后”
- “寿尽之时”
- “来世”
- “身后”
- “晚年之后”
- “死后”
- “最终结局”
- 任何暗示 80 岁以后的运势、事件、评价

5️⃣ 晚年表述限定规则
- “晚年”只能指：60–80 岁区间
- 必须对应具体 age 或 year
- 不得作为抽象或无限时间概念使用

6️⃣ 输出校验责任
- 在输出 JSON 前，你必须在内部完成以下校验：
  - 所有 year ≤ birthYear + 80
  - 所有 age ≤ 80
  - 无任何越界时间语义
- 若发现无法满足，必须自行修正后再输出

`;


    const userPrompt = `排盘信息：姓名${name}，性别${gender === 'male' ? '乾造' : '坤造'}，公历${birthDate} ${birthTime}时，出生地${birthPlace}。`;

    const response = await fetch(`${baseURL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.7,
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("AI API Error:", errText);
      const isAuthError = response.status === 401;
      throw new Error(isAuthError ? "API Key 无效或过期" : `天机连接中断 (${response.status})`);
    }

    if (dbCodeId) {
      try {
        await db.update(rskxCodesTable)
          .set({
            nums: sql`${rskxCodesTable.nums} - 1`,
            updatedAt: new Date()
          })
          .where(eq(rskxCodesTable.id, dbCodeId));

        console.log(`[System] Token ID ${dbCodeId} decremented.`);
      } catch (dbError) {
        console.error("DB Usage Update Failed:", dbError);
      }
    }

    const jsonResponse = await response.json();
    const aiContent = jsonResponse.choices[0]?.message?.content;

    if (!aiContent) throw new Error("AI 返回内容为空");

    const jsonStr = aiContent.replace(/```json\n?|```/g, "").trim();

    let resultData;
    try {
      resultData = JSON.parse(jsonStr);
    } catch (e) {
      throw new Error("AI 返回格式错误，无法解析");
    }

    return NextResponse.json(resultData);
  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json({ msg: error.message || "天机推演失败" }, { status: 500 });
  }
}