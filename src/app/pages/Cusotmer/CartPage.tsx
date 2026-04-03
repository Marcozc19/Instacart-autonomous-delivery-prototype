import { X, Plus, Gift, Minus, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useCart } from '../../context/CartContext';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { Switch } from '../../components/ui/switch';
import { useState } from 'react';

export function CartPage() {
  const navigate = useNavigate();
  const { items, addItem, updateQuantity, removeItem, getSubtotal, getTotalItems } = useCart();
  const [makeGift, setMakeGift] = useState(false);
  
  const subtotal = getSubtotal();
  const totalItems = getTotalItems();

  const suggestedProducts = [
    {
      id: 'fudge-pops',
      name: 'Fudgesicle Original Fudge Pops No Sugar Added',
      price: 7.99,
      originalPrice: 8.69,
      image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400',
      savings: 1.50,
    },
    {
      id: 'blueberry',
      name: 'Blueberries',
      price: 5.49,
      originalPrice: 7.49,
      image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400',
      savings: 1.50,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto bg-white min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <button onClick={() => navigate('/store')} className="p-2 -ml-2">
              <X className="w-6 h-6" />
            </button>
            <div className="w-12 h-12 bg-green-700 rounded-full flex items-center justify-center">
              <span className="text-white text-xs uppercase tracking-wide">S</span>
            </div>
            <div className="w-10" />
          </div>
          <div className="text-center">
            <div>Sprouts Farmers Market</div>
            <div className="text-xs text-gray-500">Personal</div>
          </div>
        </header>

        <main className="pb-32">
          {/* Store header */}
          <div className="px-4 py-4 border-b border-gray-200 flex items-start gap-3">
            <div className="w-12 h-12 bg-green-700 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-white text-lg font-medium">S</span>
            </div>
            <div className="flex-1">
              <div className="text-gray-900 mb-1">Sprouts</div>
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <span className="text-green-600">⚡</span>
                <span>Delivery by 12-25-12:35pm</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-gray-900">${subtotal.toFixed(2)}</div>
            </div>
          </div>

{/* Cart items */}
          <div className="divide-y divide-gray-200">
            {items.map((item) => (
              <div key={item.id} className="px-4 py-4">
                <div className="flex gap-3">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-gray-900 mb-1">{item.name}</div>
                    <div className="text-xs text-gray-500 mb-2">{item.unit}</div>
                    <button className="flex items-center gap-1 text-sm text-gray-600">
                      <Plus className="w-4 h-4" />
                      <span>Add instructions</span>
                    </button>
                  </div>
                  <div className="text-right flex flex-col items-end justify-between">
                    <div className="flex items-center gap-2 mb-2">
                      <button
                        onClick={() => item.quantity === 1 ? removeItem(item.id) : updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-400"
                      >
                        {item.quantity === 1 ? <Trash2 className="w-4 h-4 text-red-500" /> : <Minus className="w-4 h-4" />}
                      </button>
                      <span className="w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-400"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-gray-900">${(item.price * item.quantity).toFixed(2)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Make order a gift */}
          <div className="px-4 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-gray-600" />
              <span className="text-gray-900">Make this order a gift</span>
            </div>
            <Switch checked={makeGift} onCheckedChange={setMakeGift} />
          </div>

          {/* Suggested items */}
          <div className="px-4 py-4 border-t border-gray-200">
            <h3 className="mb-4">Suggested items</h3>
            <div className="grid grid-cols-2 gap-4">
              {suggestedProducts.map((product) => {
                const inCart = items.some((i) => i.id === product.id);
                return (
                <div key={product.id} className="relative">
                  <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden mb-2">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => !inCart && addItem({ id: product.id, name: product.name, price: product.price, originalPrice: product.originalPrice, quantity: 1, image: product.image })}
                      className={`absolute bottom-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-colors
                        ${inCart ? 'bg-gray-300 text-white cursor-default' : 'bg-green-600 hover:bg-green-700 text-white'}`}
                    >
                      {inCart ? '✓' : '+'}
                    </button>
                  </div>
                  <div className="text-sm">
                    <div className="text-green-600 mb-1">
                      <span className="mr-2">${product.price.toFixed(2)}</span>
                      <span className="text-xs text-gray-400 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    </div>
                    <div className="text-gray-900 line-clamp-2 leading-tight mb-1">
                      {product.name}
                    </div>
                    <div className="text-xs text-gray-500">18 oz</div>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-xs text-green-600">✓</span>
                      <span className="text-xs text-gray-600">Saved ${product.savings.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </main>

        {/* Bottom bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto">
          {subtotal < 10 ? (
            <div className="px-6 py-4">
              <div className="w-full bg-gray-100 text-gray-400 py-4 flex items-center justify-between px-6 rounded-lg cursor-not-allowed">
                <span>Go to checkout</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <p className="text-center text-sm text-red-500 mt-2">
                ${(10 - subtotal).toFixed(2)} away from the $10.00 minimum
              </p>
            </div>
          ) : (
            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 flex items-center justify-between px-6 transition-colors"
            >
              <span>Go to checkout</span>
              <span>${subtotal.toFixed(2)}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}