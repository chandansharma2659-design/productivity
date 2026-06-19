import {pgTable, text, timestamp, uuid} from "drizzle-orm/pg-core";
import {relations} from "drizzle-orm";

export const users = pgTable("users", {
    id: text("id").primaryKey(),
    email: text("email").notNull().unique(),
    name: text("name"),
    imageUrl: text("imageUrl"),
    createdAt: timestamp("created_at",{mode:"date"}).notNull().defaultNow(),
    updatedAt: timestamp("update_at", {mode: "date"}).notNull().defaultNow(),
       
});


export const products = pgTable("products", {
    id: uuid("id").defaultRandom().primaryKey(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    imageUrl: text("imageUrl").notNull(),
    userId: text("userId").notNull().
    references(()=>users.id, { onDelete:"cascade"}),
    createdAt: timestamp("created_at",{mode:"date"}).notNull().defaultNow(),
    updatedAt: timestamp("update_at", {mode: "date"}).notNull().defaultNow().$onUpdate(() => new Date()),

});

export const comments = pgTable("comments",{
    id: uuid("id").defaultRandom().primaryKey(),
    content: text("content").notNull(),
    userId: text("userId").notNull().
    references(()=>users.id, { onDelete:"cascade"}),
    productId: uuid("productId").notNull().
    references(()=>products.id, { onDelete:"cascade"}),
    createdAt: timestamp("created_at", {mode:"date"}).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", {mode: "date"}).notNull().defaultNow(),

});

export const loginHistory = pgTable("login_history", {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
    loginAt: timestamp("login_at", { mode: "date" }).notNull().defaultNow(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
});

export const usersRelations = relations(users, ({ many}) => ({
    products: many(products),
    comments: many(comments),
    loginHistory: many(loginHistory),
}));

export const loginHistoryRelations = relations(loginHistory, ({ one }) => ({
    user: one(users, { fields: [loginHistory.userId], references: [users.id] }),
}));


export const productsRelations = relations(products, ({ one, many}) => ({
    user: one(users, {fields: [products.userId], references: [users.id]}),
    comments: many(comments),
}));

export const commentsRelations = relations(comments, ({ one}) => ({
    user: one(users, {fields: [comments.userId], references: [users.id]}),
    product: one(products, {fields: [comments.productId], references: [products.id]}),
}));

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type comment = typeof comments.$inferSelect;
export type NewComment = typeof comments.$inferInsert;

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;

export type LoginHistory = typeof loginHistory.$inferSelect;
export type NewLoginHistory = typeof loginHistory.$inferInsert;




