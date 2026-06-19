import api from "./axios";

type SyncUserPayload = {
    email: string;
    name: string;
    imageUrl: string;
};

export const syncUser = async(userData: SyncUserPayload) => {
    const { data } = await api.post("/user/sync", userData);
    return data;
};

export const getAllProducts = async () => {
    const { data } = await api.get("/products");
    return data;
};

export const getProductById = async (id: string) => {
    const { data } = await api.get(`/products/${id}`);
    return data;
};
    
export const getMyProduct = async () => {
    const { data } = await api.get("/products/my");
    return data;
};

type ProductPayload = {
    [key: string]: any;
};

export const createProduct = async (productData: ProductPayload) => {
    const { data } = await api.post("/products", productData);
    return data;
};

export const updateProduct = async ({ id, ...productData }: { id: string; [key: string]: any }) => {
    const { data } = await api.put(`/products/${id}`, productData);
    return data;
};

export const deleteProduct = async ({ id }: { id: string }) => {
    const { data } = await api.delete(`/products/${id}`);
    return data;
};

//comments

export const deleteComment = async (commentId: string) => {
    const { data } = await api.delete(`/comments/${commentId}`);
    return data;
};

export const createComment = async ({ productId, content }: { productId: string; content: string }) => {
    const { data } = await api.post(`/comments/${productId}`, { content });
    return data;
};