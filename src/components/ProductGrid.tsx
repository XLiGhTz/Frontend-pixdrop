import { useQuery } from "@tanstack/react-query";
import { ProductCard } from "./ProductCard";
import { Product } from "@/types/product";
import { useState } from "react";
import { ProductModal } from "./ProductModal";
import { fetchProducts } from "@/services/api"; // Importa a nova função da API
import { Skeleton } from "./ui/skeleton"; // Componente para o estado de loading

export default function ProductGrid() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Hook do React Query para buscar os produtos
  const { data: products, isLoading, error } = useQuery<Product[]>({
    queryKey: ['products'], // Chave única para esta query
    queryFn: fetchProducts, // Função que será executada para buscar os dados
  });

  const handleCardClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  // Estado de Carregando (Loading)
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="flex flex-col space-y-3">
            <Skeleton className="h-[200px] w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[200px]" />
              <Skeleton className="h-4 w-[150px]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Estado de Erro
  if (error) {
    return (
      <div className="text-center py-10 text-red-500">
        <p>Ocorreu um erro ao carregar os produtos.</p>
        <p>Por favor, verifique se o servidor backend está rodando.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products?.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onClick={() => handleCardClick(product)}
          />
        ))}
      </div>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}
