import { NextResponse } from "next/server";
import { db } from "@/db";
import { rskxCodesTable } from "@/db/schema";

export async function GET(req: Request) {

    const { searchParams } = new URL(req.url);
    const code = searchParams.get('pwd')

    if (!code) {
        return await NextResponse.json({ msg: 'Authentication failed' }, { status: 401 });
    }

    if (code !== process.env.ADMIN_PASSWORD) {
        return await NextResponse.json({ msg: '密码错误' }, { status: 401 });
    }

    const result = await db.select().from(rskxCodesTable)

    return await NextResponse.json(result);
}