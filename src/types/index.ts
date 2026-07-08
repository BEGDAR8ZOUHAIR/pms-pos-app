/**
 * Domain types shared across the app.
 * Kept separate from API DTOs so the UI layer never depends
 * directly on the shape returned by dummyjson.
 */

export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  thumbnail: string;
}

/** Raw shape returned by https://dummyjson.com/products */
export interface ProductDTO {
  id: number;
  title: string;
  price: number;
  category: string;
  thumbnail: string;
  [key: string]: unknown;
}

export interface ProductsResponseDTO {
  products: ProductDTO[];
  total: number;
  skip: number;
  limit: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type RootStackParamList = {
  ProductList: undefined;
  Cart: undefined;
};
