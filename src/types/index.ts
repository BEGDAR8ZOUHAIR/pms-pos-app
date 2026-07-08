export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  thumbnail: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type RootStackParamList = {
  ProductList: undefined;
  Cart: undefined;
};
