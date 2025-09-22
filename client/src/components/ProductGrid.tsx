import { useState } from 'react';
import ProductCard from './ProductCard';

// todo: remove mock functionality
const mockProducts = [
  {
    id: "1",
    name: "Premium Coral Kurta Set",
    description: "Traditional cotton kurta with matching pajama in elegant coral color",
    price: 2999,
    originalPrice: 3499,
    image: "/api/placeholder/300/400",
    category: "men",
    fabric: "Cotton"
  },
  {
    id: "2", 
    name: "Elegant Gray Kurta Set",
    description: "Premium linen kurta with contemporary styling for modern occasions",
    price: 3499,
    image: "/api/placeholder/300/400",
    category: "men",
    fabric: "Linen"
  },
  {
    id: "3",
    name: "Fresh Green Kurta",
    description: "Soft cotton kurta perfect for casual occasions in refreshing green",
    price: 2799,
    image: "/api/placeholder/300/400", 
    category: "men",
    fabric: "Cotton"
  },
  {
    id: "4",
    name: "Designer Plaid Kurta",
    description: "Contemporary plaid pattern with traditional cut in premium fabric",
    price: 3199,
    image: "/api/placeholder/300/400",
    category: "men", 
    fabric: "Silk"
  },
  {
    id: "5",
    name: "Traditional White Kurta Set",
    description: "Classic white cotton kurta with elegant embroidery details",
    price: 2599,
    image: "/api/placeholder/300/400",
    category: "men",
    fabric: "Cotton"
  },
  {
    id: "6",
    name: "Royal Blue Silk Kurta",
    description: "Luxurious silk kurta in royal blue with gold accents",
    price: 4299,
    originalPrice: 4999,
    image: "/api/placeholder/300/400",
    category: "men",
    fabric: "Silk"
  }
];

interface ProductGridProps {
  selectedCategory?: string;
  onAddToCart?: (productId: string) => void;
  onWhatsAppOrder?: (product: { id: string; name: string; price: number }) => void;
}

export default function ProductGrid({ selectedCategory = "all", onAddToCart, onWhatsAppOrder }: ProductGridProps) {
  const [filteredProducts] = useState(() => {
    if (selectedCategory === "all") return mockProducts;
    return mockProducts.filter(product => 
      product.fabric.toLowerCase() === selectedCategory.toLowerCase()
    );
  });

  return (
    <section className="py-12 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onAddToCart={onAddToCart}
              onWhatsAppOrder={onWhatsAppOrder}
            />
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg" data-testid="text-no-products">
              No products found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}