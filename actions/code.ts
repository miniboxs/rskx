"use server";

import { db } from "@/db";
import { rskxCodesTable } from "@/db/schema";
import { revalidatePath } from "next/cache";

export async function generateCodesAction(prevState: any, formData: FormData) {
    try {
        const count = parseInt(formData.get("count") as string) || 1;
        const nums = parseInt(formData.get("nums") as string) || 5;
        const password = formData.get("password") as string || "";

        if (password.trim() !== process.env.ADMIN_PASSWORD) {
            return { success: false, message: "请输入密码或密码错误" };
        }

        const prefix = "sk-";

        const newCodes = [];

        for (let i = 0; i < count; i++) {
            // 生成随机字符串：sk- + 12位随机字符
            const randomStr = Math.random().toString(36).substring(2, 14) + Math.random().toString(36).substring(2, 6);
            const code = `${prefix}${randomStr}`;

            newCodes.push({
                code: code,
                nums: nums,
            });
        }

        // 批量插入数据库
        await db.insert(rskxCodesTable).values(newCodes);

        revalidatePath("/create-code");

        return {
            success: true,
            message: `成功生成 ${count} 个兑换码`,
            codes: newCodes.map(c => c.code)
        };

    } catch (error) {
        console.error("Generate codes error:", error);
        return { success: false, message: "生成失败，请重试" };
    }
}