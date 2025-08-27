import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Truck, Shield, Star, ArrowRight } from 'lucide-react';
import heroBanner from '@/assets/hero-banner.jpg';

interface HeroSectionProps {
  onExploreCatalog: () => void;
}

export const HeroSection = ({ onExploreCatalog }: HeroSectionProps) => {
  return (
    <section className="relative bg-gradient-hero overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBanner}
          alt="Hero Banner"
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <Badge className="mb-6 bg-success text-white px-4 py-2">
            ✨ Loja Official • Produtos Originais
          </Badge>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent leading-tight">
            Produtos Premium
            <br />
            <span className="text-foreground">Direto da Fábrica</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Descubra nossa seleção exclusiva de eletrônicos e acessórios com qualidade internacional e preços imbatíveis.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="flex items-center justify-center space-x-2">
              <Truck className="h-5 w-5 text-success" />
              <span className="text-sm font-medium">Frete Grátis Brasil</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Shield className="h-5 w-5 text-success" />
              <span className="text-sm font-medium">Garantia de Qualidade</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Star className="h-5 w-5 text-success" />
              <span className="text-sm font-medium">+10k Clientes Satisfeitos</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="text-lg px-8 py-4 h-auto"
              onClick={onExploreCatalog}
            >
              Explorar Catálogo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-4 h-auto"
            >
              Ver Ofertas do Dia
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t border-border/50">
            <p className="text-sm text-muted-foreground mb-4">
              Mais de <span className="font-semibold text-foreground">50.000+</span> produtos vendidos
            </p>
            <div className="flex justify-center items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 text-rating fill-current" />
              ))}
              <span className="ml-2 text-sm font-medium">4.8/5</span>
              <span className="ml-1 text-xs text-muted-foreground">(2.847 avaliações)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};