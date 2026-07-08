import axios from 'axios';
import { Product, ProductDTO, ProductsResponseDTO } from '@/types';

const client = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 8000,
});

function mapDTOToProduct(dto: ProductDTO): Product {
  return {
    id: dto.id,
    title: dto.title,
    price: dto.price,
    category: dto.category,
    thumbnail: dto.thumbnail,
  };
}

/**
 * Fetches the product catalog.
 * Throws a plain Error with a user-friendly message on failure so
 * screens don't need to know about axios error shapes.
 */
export async function fetchProducts(): Promise<Product[]> {
  try {
    const { data } = await client.get<ProductsResponseDTO>('/products', {
      params: { limit: 100 },
    });
    return data.products.map(mapDTOToProduct);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        throw new Error(`Le serveur a renvoyé une erreur (${error.response.status}).`);
      }
      if (error.request) {
        throw new Error('Impossible de contacter le serveur. Vérifiez votre connexion.');
      }
    }
    throw new Error('Une erreur inattendue est survenue.');
  }
}
