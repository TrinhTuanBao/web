import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ShoppingCart } from './components/ShoppingCart';
import { Product, CartItem } from './types';

const products: Product[] = [
  {
    id: 1,
    name: 'Margherita Pizza',
    description: 'Classic tomato, mozzarella, and basil',
    price: 12.99,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=400&fit=crop'
  },
  {
    id: 2,
    name: 'Cheeseburger Deluxe',
    description: 'Beef patty, cheese, lettuce, tomato',
    price: 9.99,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop'
  },
  {
    id: 3,
    name: 'Caesar Salad',
    description: 'Romaine lettuce, parmesan, croutons',
    price: 8.99,
    category: 'Salads',
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=400&fit=crop'
  },
  {
    id: 4,
    name: 'Sushi Platter',
    description: 'Assorted nigiri and maki rolls',
    price: 24.99,
    category: 'Sushi',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=400&fit=crop'
  },
  {
    id: 5,
    name: 'Pad Thai',
    description: 'Rice noodles, peanuts, vegetables',
    price: 11.99,
    category: 'Asian',
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=400&fit=crop'
  },
  {
    id: 6,
    name: 'Chicken Tacos',
    description: 'Grilled chicken, salsa, guacamole',
    price: 10.99,
    category: 'Mexican',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&h=400&fit=crop'
  },
  {
    id: 7,
    name: 'Pasta Carbonara',
    description: 'Spaghetti, bacon, cream, parmesan',
    price: 13.99,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=400&fit=crop'
  },
  {
    id: 8,
    name: 'Grilled Salmon',
    description: 'Atlantic salmon with vegetables',
    price: 18.99,
    category: 'Seafood',
    image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=400&h=400&fit=crop'
  },
  {
    id: 9,
    name: 'Chocolate Cake',
    description: 'Rich chocolate layered cake',
    price: 6.99,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop'
  },
  {
    id: 10,
    name: 'Fresh Smoothie Bowl',
    description: 'Mixed berries, granola, honey',
    price: 7.99,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=400&fit=crop'
  },
  {
    id: 11,
    name: 'Chicken Wings',
    description: 'Buffalo style with ranch dip',
    price: 11.99,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400&h=400&fit=crop'
  },
  {
    id: 12,
    name: 'Green Tea Latte',
    description: 'Matcha green tea with milk',
    price: 5.99,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1536013266990-42a069c2c0e4?w=400&h=400&fit=crop'
  }
];

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: number) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItemsCount={totalItems}
        onCartClick={() => setIsCartOpen(true)}
      />
      <Hero />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <h2 className="mb-2">Our Menu</h2>
          <p className="text-muted-foreground">Fresh and delicious food delivered to your door</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </section>

      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}