import axios from 'axios';
import { Product } from '@/types';

const api = axios.create({ baseURL: 'https://dummyjson.com', timeout: 8000 });

export async function fetchProducts(): Promise<Product[]> {
  const { data } = await api.get('/products', { params: { limit: 100 } });
  return data.products.map((p: any) => ({
    id: p.id,
    title: p.title,
    price: p.price,
    category: p.category,
    thumbnail: p.thumbnail,
  }));
}
