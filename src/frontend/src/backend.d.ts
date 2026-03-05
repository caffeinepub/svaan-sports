import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ImageMeta {
    id: bigint;
    fileName: string;
    productId: bigint;
    blobId: Uint8Array;
    uploadedAt: bigint;
}
export interface Inquiry {
    id: bigint;
    name: string;
    email: string;
    company: string;
    message: string;
    timestamp: bigint;
    productInterest: string;
}
export interface UserProfile {
    name: string;
}
export interface Product {
    id: bigint;
    destination: string;
    name: string;
    createdAt: bigint;
    origin: string;
    description: string;
    isActive: boolean;
    category: string;
    price: number;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProduct(name: string, category: string, description: string, origin: string, destination: string, price: number): Promise<void>;
    addProductImage(productId: bigint, blobId: Uint8Array, fileName: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteImage(id: bigint): Promise<void>;
    deleteInquiry(id: bigint): Promise<void>;
    deleteProduct(id: bigint): Promise<void>;
    getAllActiveProducts(): Promise<Array<Product>>;
    getAllInquiries(): Promise<Array<Inquiry>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getImagesByProduct(productId: bigint): Promise<Array<ImageMeta>>;
    getProductById(id: bigint): Promise<Product | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitInquiry(name: string, company: string, email: string, message: string, productInterest: string): Promise<void>;
    updateProduct(id: bigint, name: string, category: string, description: string, origin: string, destination: string, price: number): Promise<void>;
}
