import { db } from "./index";
import { desc, eq } from "drizzle-orm";
import { users, products, comments, loginHistory, type NewUser, type NewComment, type NewProduct, type NewLoginHistory } from "./schema";

export const createUser = async (data: NewUser) => {
    const [user] = await db.insert(users).values(data).returning();
    return user;
};

export const getUserById = async (id: string) => {
    return db.query.users.findFirst({
        where: eq(users.id, id)
    });
};

export const updateUser = async (id: string, data: Partial<NewUser>) => {
    const existingUser = await getUserById(id);
    if (!existingUser) {
        throw new Error(`User with id ${id} not found`);
    }
    const [user] = await db.update(users).set(data).where(eq(users.id, id)).returning();
    return user;
};

export const upsertUser = async (data: NewUser) => {
    const [ user ] = await db.insert(users)
    .values(data)
    .onConflictDoUpdate({
        target: users.id,
        set: data,
    })
    .returning();
    return user;
};

export const recordLoginHistory = async (data: NewLoginHistory) => {
    const [entry] = await db.insert(loginHistory).values(data).returning();
    return entry;
};

export const getLoginHistoryByUserId = async (userId: string) => {
    return db.query.loginHistory.findMany({
        where: eq(loginHistory.userId, userId),
        orderBy: (loginHistory, { desc }) => [desc(loginHistory.loginAt)],
    });
};



// Product queries

export const createProduct = async (data: NewProduct) => {
    const [product] = await db.insert(products).values(data).returning();
    return product;
};

export const getAllProducts = async (data: Partial<NewProduct>) => {
    return db.query.products.findMany({
        with: {user: true},
        orderBy: (products, {desc}) => [desc(products.createdAt)],
    });
};  

export const getProductById = async (id: string) => {
    return db.query.products.findFirst({
        where: eq(products.id, id),
        with: {
            user: true,
            comments: {
                with: { user: true },
                orderBy: (comments, { desc }) => [desc(comments.createdAt)],
            },
        }
    });
};

export const getProductsByUserId = async (userId: string) => {
    return db.query.products.findMany({
        where: eq(products.userId, userId),
        with: { user: true },
        orderBy: (products, { desc}) => [desc(products.createdAt)],
    });
};

export const updateProduct = async (id: string, data: Partial<NewProduct>) => {
    const existingProduct = await getProductById(id);
    if (!existingProduct) {
        throw new Error(`Product with id ${id} not found`);
    }
    const [product] = await db.update(products).set(data).where(eq(products.id, id)).returning();
    return product;
};

export const deleteProduct = async (id: string) => {
    await db.delete(products).where(eq(products.id, id));
};

// Comment queries

export const createComment = async (data: NewComment) => {
    const [comment] = await db.insert(comments).values(data).returning();
    return comment;
};

export const deleteComment = async (id: string) => {
    const existingComment = await getCommentsById(id);
    if (!existingComment) {
        throw new Error(`Comment with id ${id} not found`);
    }
    await db.delete(comments).where(eq(comments.id, id));
};

export const getCommentsById = async (id: string) => {
    return db.query.comments.findFirst({
        where: eq(comments.id, id),
        with: { user: true },
    });
};


