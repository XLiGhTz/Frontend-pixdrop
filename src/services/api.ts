import { Product } from "@/types/product";

// Pega a URL da API do arquivo .env.local ou usa um valor padrão
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface ApiResponse {
    products: Product[];
    // Adicione outras propriedades que sua API retornar, como paginação
}

/**
 * Busca a lista de produtos do backend.
 * @returns Uma promessa que resolve para a lista de produtos.
 */
export const fetchProducts = async (): Promise<Product[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Supondo que sua API retorna um objeto com uma chave "products"
        const data: ApiResponse = await response.json();
        return data.products || []; // Retorna o array de produtos

    } catch (error) {
        console.error("Falha ao buscar produtos:", error);
        // Retorna um array vazio em caso de erro para não quebrar a UI
        return [];
    }
};

// Você pode adicionar mais funções de API aqui no futuro
// ex: export const fetchProductById = async (id) => { ... };
