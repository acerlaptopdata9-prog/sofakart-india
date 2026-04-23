import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Product {
    id: ProductId;
    name: string;
    createdAt: Timestamp;
    description: string;
    stockCount: bigint;
    updatedAt: Timestamp;
    style: Style;
    weightKg: number;
    warrantyYears: bigint;
    category: Category;
    rating: number;
    priceInr: bigint;
    reviewCount: bigint;
    dimensions: Dimensions;
    careInstructions: string;
    material: Material;
    images: Array<ExternalBlob>;
}
export interface CartItem {
    productId: ProductId;
    quantity: bigint;
}
export type Timestamp = bigint;
export interface PromoCode {
    expiresAt?: Timestamp;
    code: string;
    discountPercent: bigint;
    isActive: boolean;
    maxDiscountInr?: bigint;
    minOrderInr: bigint;
}
export interface Address {
    city: string;
    fullName: string;
    line1: string;
    line2?: string;
    state: IndianState;
    isDefault: boolean;
    phone: string;
    pincode: string;
}
export type CartId = string;
export interface MonthlyRevenue {
    month: bigint;
    revenueInr: bigint;
    year: bigint;
    orderCount: bigint;
}
export interface OrderStatusBreakdown {
    shipped: bigint;
    cancelled: bigint;
    outForDelivery: bigint;
    delivered: bigint;
    confirmed: bigint;
    processing: bigint;
}
export interface OrderItem {
    productId: ProductId;
    productName: string;
    quantity: bigint;
    priceInr: bigint;
}
export interface ProductStat {
    revenueInr: bigint;
    productId: ProductId;
    productName: string;
    unitsSold: bigint;
}
export interface OrderItemInput {
    productId: ProductId;
    quantity: bigint;
}
export interface OrderInput {
    deliveryAddress: Address;
    paymentMethod: PaymentMethod;
    promoCode?: string;
    items: Array<OrderItemInput>;
}
export type PromoValidation = {
    __kind__: "valid";
    valid: {
        discountPercent: bigint;
        discountInr: bigint;
    };
} | {
    __kind__: "invalid";
    invalid: string;
};
export interface InventoryAlert {
    productId: ProductId;
    productName: string;
    stockCount: bigint;
}
export interface Cart {
    updatedAt: Timestamp;
    items: Array<CartItem>;
}
export interface CustomerSummary {
    totalSpentInr: bigint;
    lastOrderAt: Timestamp;
    userId: UserId;
    orderCount: bigint;
}
export interface ProductInput {
    name: string;
    description: string;
    stockCount: bigint;
    style: Style;
    weightKg: number;
    warrantyYears: bigint;
    category: Category;
    priceInr: bigint;
    dimensions: Dimensions;
    careInstructions: string;
    material: Material;
    images: Array<ExternalBlob>;
}
export interface SalesAnalytics {
    totalRevenueInr: bigint;
    ordersByStatus: Array<[OrderStatus, bigint]>;
    totalOrders: bigint;
    topProducts: Array<[ProductId, bigint]>;
}
export interface PromoCodeInput {
    expiresAt?: Timestamp;
    code: string;
    discountPercent: bigint;
    maxDiscountInr?: bigint;
    minOrderInr: bigint;
}
export interface OrderStatusEntry {
    status: OrderStatus;
    note?: string;
    timestamp: Timestamp;
}
export interface Order {
    id: OrderId;
    status: OrderStatus;
    deliveryAddress: Address;
    paymentMethod: PaymentMethod;
    deliveryChargeInr: bigint;
    userId: UserId;
    createdAt: Timestamp;
    statusHistory: Array<OrderStatusEntry>;
    promoCode?: string;
    totalInr: bigint;
    updatedAt: Timestamp;
    discountInr: bigint;
    items: Array<OrderItem>;
    subtotalInr: bigint;
}
export interface SalesStats {
    totalRevenueInr: bigint;
    totalOrders: bigint;
    avgOrderValueInr: bigint;
    ordersThisMonth: bigint;
    topProducts: Array<ProductStat>;
    revenueThisMonthInr: bigint;
}
export interface ProductFilter {
    minPriceInr?: bigint;
    minRating?: number;
    maxPriceInr?: bigint;
    searchText?: string;
    style?: Style;
    category?: Category;
    material?: Material;
}
export type UserId = Principal;
export type ProductId = bigint;
export type IndianState = string;
export interface Dimensions {
    widthCm: bigint;
    heightCm: bigint;
    depthCm: bigint;
}
export type OrderId = bigint;
export interface UserProfile {
    name: string;
    createdAt: Timestamp;
    savedAddresses: Array<Address>;
    email?: string;
    updatedAt: Timestamp;
    phone?: string;
    wishlist: Array<ProductId>;
}
export enum Category {
    threeSeater = "threeSeater",
    oneSeater = "oneSeater",
    sectional = "sectional",
    twoSeater = "twoSeater",
    lShaped = "lShaped"
}
export enum Material {
    leather = "leather",
    microfiber = "microfiber",
    fabric = "fabric"
}
export enum OrderStatus {
    shipped = "shipped",
    cancelled = "cancelled",
    outForDelivery = "outForDelivery",
    delivered = "delivered",
    confirmed = "confirmed",
    processing = "processing"
}
export enum PaymentMethod {
    cod = "cod",
    emi = "emi",
    upi = "upi",
    card = "card",
    wallet = "wallet",
    netBanking = "netBanking"
}
export enum Style {
    traditional = "traditional",
    midCentury = "midCentury",
    modern = "modern",
    contemporary = "contemporary"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addDeliveryAddress(address: Address): Promise<UserProfile>;
    addToCart(cartId: CartId, productId: ProductId, quantity: bigint): Promise<Cart>;
    addToWishlist(productId: ProductId): Promise<UserProfile>;
    adminBulkUpdateOrderStatus(ids: Array<OrderId>, status: OrderStatus, note: string | null): Promise<bigint>;
    adminChangeOrderStatus(id: OrderId, status: OrderStatus, note: string | null): Promise<Order | null>;
    adminCreatePromoCode(input: PromoCodeInput): Promise<PromoCode>;
    adminDeactivatePromoCode(code: string): Promise<boolean>;
    adminGetCustomerOrders(userId: UserId): Promise<Array<Order>>;
    adminGetCustomerSummaries(): Promise<Array<CustomerSummary>>;
    adminGetLowStockAlerts(threshold: bigint): Promise<Array<InventoryAlert>>;
    adminGetOrderStatusBreakdown(): Promise<OrderStatusBreakdown>;
    adminGetRevenueByMonth(): Promise<Array<MonthlyRevenue>>;
    adminGetSalesStats(): Promise<SalesStats>;
    adminListAllOrders(): Promise<Array<Order>>;
    adminListInventory(): Promise<Array<Product>>;
    adminListOrders(): Promise<Array<Order>>;
    adminListOrdersByStatus(status: OrderStatus): Promise<Array<Order>>;
    adminListPromoCodes(): Promise<Array<PromoCode>>;
    adminSetStock(id: ProductId, newStock: bigint): Promise<Product | null>;
    adminUpdateOrderStatus(id: OrderId, status: OrderStatus, note: string | null): Promise<Order | null>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    cancelMyOrder(id: OrderId): Promise<Order | null>;
    clearCart(cartId: CartId): Promise<void>;
    createProduct(input: ProductInput): Promise<Product>;
    deleteProduct(id: ProductId): Promise<boolean>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCart(cartId: CartId): Promise<Cart>;
    getMyOrder(id: OrderId): Promise<Order | null>;
    getMyOrders(): Promise<Array<Order>>;
    getProduct(id: ProductId): Promise<Product | null>;
    getSalesAnalytics(): Promise<SalesAnalytics>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listProducts(filter: ProductFilter | null): Promise<Array<Product>>;
    placeOrder(input: OrderInput): Promise<Order | null>;
    removeDeliveryAddress(index: bigint): Promise<UserProfile>;
    removeFromCart(cartId: CartId, productId: ProductId): Promise<Cart>;
    removeFromWishlist(productId: ProductId): Promise<UserProfile>;
    saveCallerUserProfile(name: string, email: string | null, phone: string | null): Promise<UserProfile>;
    updateCartItem(cartId: CartId, productId: ProductId, quantity: bigint): Promise<Cart>;
    updateProduct(id: ProductId, input: ProductInput): Promise<Product | null>;
    updateProductStock(id: ProductId, newStock: bigint): Promise<boolean>;
    validatePromoCode(code: string, cartSubtotalInr: bigint): Promise<PromoValidation>;
}
