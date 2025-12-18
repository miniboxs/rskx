import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const rskxCodesTable = sqliteTable("rskx_codes_table", {
  // 1. 推荐使用 integer 作为主键
  id: integer('id').primaryKey({ autoIncrement: true }),

  code: text('code').notNull().unique(),
  
  nums: integer('nums').notNull().default(5),

  // 2. 修复时间字段
  // mode: 'timestamp' 会在数据库存数字，取出来自动转 JS Date 对象
  createdAt: integer('created_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch() * 1000)`), // 数据库层面的默认值 (可选)
    // 或者用 JS 层面的默认值： .$defaultFn(() => new Date()),

  updatedAt: integer('updated_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch() * 1000)`)
    .$onUpdate(() => new Date()), // 🔥 关键：每次更新数据时，自动更新此字段
});
