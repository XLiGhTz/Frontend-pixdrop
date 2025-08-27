import { Product } from '@/types/product';
import product1 from '@/assets/product-1.jpg';
import product2 from '@/assets/product-2.jpg';
import product3 from '@/assets/product-3.jpg';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Fones de Ouvido Wireless Premium',
    price: 149.90,
    originalPrice: 199.90,
    image: product1,
    images: [product1],
    description: 'Fones de ouvido wireless com qualidade de som premium, cancelamento de ruído ativo e bateria de longa duração. Perfeitos para música, chamadas e trabalho.',
    category: 'Eletrônicos',
    rating: 4.8,
    reviewCount: 324,
    inStock: true,
    features: [
      'Cancelamento de ruído ativo',
      'Bateria de 30 horas',
      'Carregamento rápido',
      'Resistente à água IPX5'
    ],
    shipping: {
      freeShipping: true,
      estimatedDays: '7-15 dias'
    }
  },
  {
    id: '2',
    name: 'Smartwatch Fitness Pro',
    price: 259.90,
    originalPrice: 329.90,
    image: product2,
    images: [product2],
    description: 'Smartwatch avançado com monitoramento de saúde 24/7, GPS integrado e resistência à água. Ideal para esportes e atividades do dia a dia.',
    category: 'Acessórios',
    rating: 4.7,
    reviewCount: 187,
    inStock: true,
    features: [
      'Monitor cardíaco 24/7',
      'GPS integrado',
      'Resistente à água 50m',
      'Bateria de 7 dias',
      'Múltiplos esportes'
    ],
    shipping: {
      freeShipping: true,
      estimatedDays: '7-15 dias'
    }
  },
  {
    id: '3',
    name: 'Carregador Wireless Rápido',
    price: 79.90,
    originalPrice: 99.90,
    image: product3,
    images: [product3],
    description: 'Carregador wireless ultra-rápido compatível com todos os smartphones. Design elegante e carregamento seguro com proteção contra superaquecimento.',
    category: 'Acessórios',
    rating: 4.6,
    reviewCount: 453,
    inStock: true,
    features: [
      'Carregamento rápido 15W',
      'Compatível com iPhone e Android',
      'Design ultra-fino',
      'Proteção contra superaquecimento',
      'LED indicador'
    ],
    shipping: {
      freeShipping: true,
      estimatedDays: '5-12 dias'
    }
  },
  {
    id: '4',
    name: 'Câmera de Segurança Wi-Fi',
    price: 189.90,
    originalPrice: 249.90,
    image: product1,
    description: 'Câmera de segurança inteligente com visão noturna, detecção de movimento e controle via app. Proteja sua casa com tecnologia avançada.',
    category: 'Segurança',
    rating: 4.9,
    reviewCount: 267,
    inStock: true,
    features: [
      'Resolução Full HD 1080p',
      'Visão noturna infravermelha',
      'Detecção de movimento',
      'Áudio bidirecional',
      'Armazenamento em nuvem'
    ],
    shipping: {
      freeShipping: true,
      estimatedDays: '7-15 dias'
    }
  },
  {
    id: '5',
    name: 'Power Bank 20000mAh',
    price: 99.90,
    originalPrice: 139.90,
    image: product2,
    description: 'Power bank de alta capacidade com carregamento rápido e múltiplas portas. Mantenha seus dispositivos sempre carregados onde estiver.',
    category: 'Acessórios',
    rating: 4.5,
    reviewCount: 892,
    inStock: true,
    features: [
      'Capacidade de 20000mAh',
      'Carregamento rápido PD 22.5W',
      '3 portas de saída',
      'Display LED',
      'Proteção múltipla'
    ],
    shipping: {
      freeShipping: true,
      estimatedDays: '5-12 dias'
    }
  },
  {
    id: '6',
    name: 'Suporte Veicular Magnético',
    price: 39.90,
    originalPrice: 59.90,
    image: product3,
    description: 'Suporte veicular magnético ultra-forte para smartphones. Instalação fácil e rotação 360°. Ideal para navegação GPS.',
    category: 'Acessórios',
    rating: 4.4,
    reviewCount: 1205,
    inStock: true,
    features: [
      'Fixação magnética ultra-forte',
      'Rotação 360 graus',
      'Compatível com todos os smartphones',
      'Instalação sem ferramentas',
      'Design elegante'
    ],
    shipping: {
      freeShipping: false,
      estimatedDays: '3-8 dias'
    }
  }
];