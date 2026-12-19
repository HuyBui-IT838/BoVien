export type ProductCategoryId =
  | 'all'
  | 'bo-vien-gan'
  | 'bo-vien-nac'
  | 'combo'
  | 'an-kem';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  compareAtPrice?: number;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategoryId, 'all'>;
  shortDesc: string;
  fullDesc: string;
  badge?: string;
  /** Đường dẫn ảnh thật, VD: './images/bo-vien-gan.jpg'. Để trống '' sẽ hiện khung ảnh mẫu. */
  image: string;
  /** Gợi ý tên file khi người dùng muốn thay ảnh thật */
  placeholderFile: string;
  placeholderRatio: string;
  ingredients: string;
  storage: string;
  cookingTip: string;
  variants: ProductVariant[];
}

export interface CartItem {
  key: string; // `${productId}__${variantId}`
  productId: string;
  variantId: string;
  productName: string;
  variantLabel: string;
  price: number;
  quantity: number;
  placeholderFile: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  tag: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
