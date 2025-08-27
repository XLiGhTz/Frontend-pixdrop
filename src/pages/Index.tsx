import { useState, useMemo } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import ProductGridExternal from '@/components/ProductGrid';
import { CartSidebar } from '@/components/CartSidebar';
import { ProductModal } from '@/components/ProductModal';
import { Checkout } from '@/pages/Checkout';
import { mockProducts } from '@/data/mockProducts';
import { Product } from '@/types/product';

type ProductGridProps = {
  products: Product[];
  isLoading: boolean;
  error: Error | null;
  onProductClick: (product: Product) => void;
};

const ProductGrid: React.FC<ProductGridProps> = ({ products, isLoading, error, onProductClick }) => {
  if (isLoading) {
    return <div>Carregando produtos...</div>;
  }
  if (error) {
    return <div>Erro ao carregar produtos.</div>;
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map(product => (
        <div
          key={product.id}
          className="border rounded-lg p-4 cursor-pointer hover:shadow-lg"
          onClick={() => onProductClick(product)}
        >
          <img src={product.image} alt={product.name} className="w-full h-48 object-cover mb-4" />
          <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
          <p className="text-muted-foreground mb-2">{product.category}</p>
          <p className="text-primary font-bold">{product.price}</p>
        </div>
      ))}
    </div>
  );
};

const Index = () => {
  const [view, setView] = useState<'home' | 'checkout'>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter products based on search query
  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return mockProducts;

    return mockProducts.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleExploreCatalog = () => {
    // Scroll to products section
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  if (view === 'checkout') {
    return <Checkout onBack={() => setView('home')} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        onCartClick={() => setIsCartOpen(true)}
        onSearch={handleSearch}
      />

      <main>
        <HeroSection onExploreCatalog={handleExploreCatalog} />

        <section id="products" className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">
                {searchQuery ? `Resultados para "${searchQuery}"` : 'Produtos em Destaque'}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {searchQuery
                  ? `Encontramos ${filteredProducts.length} produto(s) para sua busca`
                  : 'Descubra nossa seleção exclusiva de produtos com qualidade internacional'
                }
              </p>
            </div>

            <ProductGrid
              products={filteredProducts}
              isLoading={false}
              error={null}
              onProductClick={handleProductClick}
            />
          </div>
        </section>
      </main>

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={() => {
          setIsCartOpen(false);
          setView('checkout');
        }}
      />

      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
};

export default Index;