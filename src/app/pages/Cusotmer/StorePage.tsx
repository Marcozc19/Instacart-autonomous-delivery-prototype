import { ShoppingCart, Menu, MapPin, Search, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useCart } from '../../context/CartContext';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';

interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  originalPrice?: number;
  sponsored?: boolean;
  inStock: boolean;
  organic?: boolean;
}

export function StorePage() {
  const navigate = useNavigate();
  const { addItem, getTotalItems, getSubtotal } = useCart();
  const totalItems = getTotalItems();

  const freshFruit: Product[] = [
    {
      id: 'rasp',
      name: "Driscoll's Organic Raspberries",
      price: 6.99,
      unit: '6 oz',
      image: 'https://images.unsplash.com/photo-1757812447944-13bf97703f49?w=400',
      sponsored: true,
      inStock: true,
      organic: true,
    },
    {
      id: 'banana',
      name: 'Banana',
      price: 0.38,
      unit: 'each (est.)',
      image: 'https://images.unsplash.com/photo-1542062837-627a059e547f?w=400',
      inStock: true,
    },
    {
      id: 'strawberry',
      name: "Driscoll's Strawberries",
      price: 4.99,
      unit: '16 oz',
      image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400',
      inStock: true,
      organic: true,
    },
    {
      id: 'blueberry',
      name: 'Blueberries',
      price: 5.49,
      unit: '11 oz',
      image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400',
      inStock: true,
    },
    {
      id: 'mango',
      name: 'Ataulfo Mango',
      price: 1.29,
      unit: 'each',
      image: 'https://images.unsplash.com/photo-1605027990121-cbae9e0642df?w=400',
      inStock: true,
    },
    {
      id: 'apple',
      name: 'Honeycrisp Apple',
      price: 1.79,
      unit: 'each',
      image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400',
      inStock: true,
      organic: true,
    },
  ];

  const bestSellers: Product[] = [
    {
      id: 'eggs',
      name: 'Vital Farms Pasture-Raised Eggs',
      price: 8.99,
      unit: '12 ct',
      image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400',
      inStock: true,
    },
    {
      id: 'avocado',
      name: 'Organic Hass Avocado',
      price: 1.49,
      unit: 'each',
      image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400',
      inStock: true,
      organic: true,
    },
    {
      id: 'milk',
      name: 'Organic Valley Whole Milk',
      price: 6.49,
      unit: '½ gal',
      image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400',
      inStock: true,
      organic: true,
    },
    {
      id: 'coke',
      name: 'Diet Coke Soda',
      price: 11.99,
      unit: '12 x 12 oz',
      image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf5ff5?w=400',
      inStock: true,
    },
    {
      id: 'bread',
      name: 'Dave\'s Killer Bread',
      price: 5.99,
      unit: '27 oz',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
      sponsored: true,
      inStock: true,
    },
    {
      id: 'turkey',
      name: 'Jennie-O Fresh Whole Turkey',
      price: 7.99,
      unit: '16 oz',
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400',
      sponsored: true,
      inStock: true,
    },
  ];

  const freshVegetables: Product[] = [
    {
      id: 'cucumber',
      name: 'Cucumber',
      price: 1.49,
      unit: '1 ct',
      image: 'https://images.unsplash.com/photo-1725369865895-0dd4566c8864?w=400',
      inStock: true,
    },
    {
      id: 'asparagus',
      name: 'Asparagus',
      price: 3.99,
      unit: '1 bunch',
      image: 'https://images.unsplash.com/photo-1603309288666-421bc2a729db?w=400',
      inStock: true,
    },
    {
      id: 'broccoli',
      name: 'Broccoli Crown',
      price: 2.49,
      unit: '1 ct',
      image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400',
      inStock: true,
    },
    {
      id: 'spinach',
      name: 'Organic Baby Spinach',
      price: 4.49,
      unit: '5 oz',
      image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400',
      inStock: true,
      organic: true,
    },
    {
      id: 'bellpepper',
      name: 'Red Bell Pepper',
      price: 1.99,
      unit: 'each',
      image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400',
      inStock: true,
    },
    {
      id: 'tomato',
      name: 'Cherry Tomatoes',
      price: 3.99,
      unit: '10 oz',
      image: 'https://images.unsplash.com/photo-1561155707-78d9df5bba07?w=400',
      inStock: true,
      organic: true,
    },
  ];

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      quantity: 1,
      image: product.image,
      unit: product.unit,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-md mx-auto bg-white min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-green-700 text-white">
          <div className="px-4 py-3 flex items-center justify-between">
            <button className="p-2 -ml-2" onClick={() => navigate('/')}>
              <Menu className="w-6 h-6 text-white" />
            </button>
            
            <div className="text-center">
              <div className="text-sm uppercase tracking-wider">Sprouts</div>
              <div className="text-xs">Farmers Market</div>
            </div>

            <button 
              className="relative p-2 -mr-2"
              onClick={() => navigate('/cart')}
            >
              <ShoppingCart className="w-6 h-6 text-white" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-green-700 text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          <div className="px-4 pb-3 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="search"
                placeholder='Try "show me gluten-free ideas"'
                className="w-full pl-10 pr-4 py-3 bg-white rounded-lg text-sm text-gray-900"
              />
            </div>
          </div>
        </header>

        {/* Info banner */}
        <div className="px-4 py-3 bg-orange-50 border-b border-orange-100 text-sm text-gray-700">
          In-store prices • 8% service fee (minimums apply) →
        </div>

        {/* Delivery Toggle */}
        <div className="px-4 py-3 flex items-center gap-3 bg-white border-b border-gray-200">
          <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-gray-300 shadow-sm">
            <ShoppingCart className="w-4 h-4" />
            <span className="text-sm">Delivery</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-gray-600">
            <span className="text-sm">Pickup</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-gray-600">
            <span className="text-sm">In-Store</span>
          </button>
        </div>

        {/* Delivery time */}
        <div className="px-4 py-2 border-b border-gray-200">
          <div className="flex items-center gap-2 text-sm">
            <span>🚗</span>
            <span>Today, 10am</span>
          </div>
        </div>

        {/* Products */}
        <main className="px-4 pb-24">
          {/* Fresh Fruit */}
          <section className="py-4">
            <div className="flex items-center justify-between mb-4">
              <h2>Fresh Fruit</h2>
              <button className="text-sm text-blue-600">View more &gt;</button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {freshFruit.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={() => handleAddToCart(product)}
                />
              ))}
            </div>
          </section>

          {/* Best Sellers */}
          <section className="py-4">
            <div className="flex items-center justify-between mb-4">
              <h2>Best Sellers</h2>
              <button className="text-sm text-blue-600">View more &gt;</button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {bestSellers.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={() => handleAddToCart(product)}
                />
              ))}
            </div>
          </section>

          {/* Fresh Vegetables */}
          <section className="py-4">
            <div className="flex items-center justify-between mb-4">
              <h2>Fresh Vegetables</h2>
              <button className="text-sm text-blue-600">View more &gt;</button>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {freshVegetables.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={() => handleAddToCart(product)}
                />
              ))}
            </div>
          </section>
        </main>

        {/* Free delivery banner */}
        <div className="fixed bottom-0 left-0 right-0 bg-green-700 text-white max-w-md mx-auto">
          <button 
            onClick={() => navigate('/cart')}
            className="w-full px-6 py-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="bg-white text-green-700 w-10 h-10 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-sm">{totalItems} items</div>
                <div className="text-xs opacity-90">View cart</div>
              </div>
            </div>
            <div className="text-right">
              <div>Spend ${(35 - getSubtotal()).toFixed(2)} for free delivery</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: () => void }) {
  return (
    <div className="relative">
      {product.sponsored && (
        <div className="text-xs text-gray-500 mb-1">Sponsored</div>
      )}
      <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden mb-2">
        {product.organic && (
          <div className="absolute top-2 left-2 bg-white px-2 py-0.5 rounded text-xs flex items-center gap-1">
            <span className="text-green-600">✓</span>
            <span>Organic</span>
          </div>
        )}
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <button
          onClick={onAdd}
          className="absolute bottom-2 right-2 w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center hover:bg-green-700"
        >
          +
        </button>
      </div>
      <div className="text-sm">
        <div className="text-green-600 mb-1">${product.price.toFixed(2)}</div>
        <div className="text-gray-900 line-clamp-2 leading-tight mb-1">
          {product.name}
        </div>
        <div className="text-xs text-gray-500">{product.unit}</div>
        {product.inStock && (
          <div className="text-xs text-green-600 flex items-center gap-1 mt-1">
            <span>✓</span>
            <span>Many in stock</span>
          </div>
        )}
      </div>
    </div>
  );
}