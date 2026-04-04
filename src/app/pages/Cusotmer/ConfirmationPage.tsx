import { X, ChevronRight, Search } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router';
import { useCart } from '../../context/CartContext';

export function ConfirmationPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isRobotDelivery = searchParams.get('delivery') === 'robot';
  const { getTotalItems, clearCart } = useCart();

  const handleNewOrder = () => {
    clearCart();
    navigate('/store');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-md mx-auto bg-white min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3">
          <div className="flex items-center justify-between">
            <button onClick={() => navigate('/')} className="p-2 -ml-2">
              <X className="w-6 h-6" />
            </button>
            <div className="text-center">
              <div className="text-sm uppercase tracking-wider">Sprouts</div>
              <div className="text-xs">Farmers Market</div>
            </div>
            <button className="text-blue-600 text-sm px-2">Help</button>
          </div>
        </header>

        <main className="pb-8">
          {/* Confirmation message */}
          <section className="px-4 py-6">
            <h1 className="text-2xl mb-2">Your order is confirmed</h1>
            <div className="text-gray-600 mb-6">Arriving tomorrow between 8am - 11am</div>
            
            {/* Progress bar */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mb-2">
                  <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1 h-0.5 bg-gray-300 mx-2"></div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mb-2">
                  <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                    <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1 h-0.5 bg-gray-300 mx-2"></div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mb-2">
                  <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1 h-0.5 bg-gray-300 mx-2"></div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mb-2">
                  <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                  </svg>
                </div>
              </div>
            </div>

            <button className="w-full text-left text-blue-600 flex items-center justify-between py-3 border-b border-gray-200">
              <span>Add, edit, or view items({getTotalItems()})</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </section>

          {/* Delivery details */}
          <section className="px-4 py-4 border-t border-gray-200">
            <button className="w-full text-left flex items-center justify-between">
              <div className="flex-1">
                <h3 className="mb-2">Delivery details</h3>
                <div className="text-sm text-gray-600">
                  University Drive,1226 · Leave at my door if I am not around · Please don't ring the doorbell, just leave it at the door, thank you!
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </button>
          </section>

          {/* Gift for Alex */}
          <section className="px-4 py-4 border-t border-gray-200">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <h3 className="mb-1">Gift for Alex</h3>
                <div className="text-sm text-gray-600 mb-1">(650)213-7379</div>
                <div className="text-sm text-gray-600">Enjoy!</div>
                <div className="text-sm text-gray-900 mt-2">Sam Lee</div>
              </div>
              <div className="w-16 h-16 bg-red-100 rounded overflow-hidden flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=200" 
                  alt="Gift"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </section>

          {/* Invite friends */}
          <section className="px-4 py-4 border-t border-gray-200 bg-yellow-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-xl">$</span>
                </div>
                <div>
                  <div className="text-gray-900 mb-1">Invite friends, earn money!</div>
                  <div className="text-sm">
                    <span className="bg-yellow-300 px-1">$10 for you, $10 for a friend</span>
                  </div>
                </div>
              </div>
              <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm">
                Invite
              </button>
            </div>
          </section>

          {/* Receipt */}
          <section className="px-4 py-4 border-t border-gray-200">
            <button className="w-full text-left flex items-center justify-between">
              <div>
                <h3 className="mb-1">Receipt</h3>
                <div className="text-sm text-gray-600">Paid with MasterCard</div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </section>

          {/* Continue shopping */}
          <section className="px-4 py-4 border-t border-gray-200">
            <div className="mb-3">
              <h3 className="mb-1">You've still got time to shop</h3>
              <div className="text-sm text-gray-600">Add items until your shopper checks out</div>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="search"
                placeholder="Search Sprouts Farmers Market"
                className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-lg text-sm"
              />
            </div>
          </section>

          {/* Pairs well */}
          <section className="px-4 py-4 border-t border-gray-200">
            <h3 className="mb-4">Pairs well with your order</h3>
            <div className="h-32 bg-gray-200 rounded-lg"></div>
          </section>

          {/* Start new order */}
          <section className="px-4 py-4">
            {isRobotDelivery ? (
              <button
                onClick={() => navigate('/robot-tracking')}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg transition-colors"
              >
                Track your delivery →
              </button>
            ) : (
              <button
                onClick={handleNewOrder}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg transition-colors"
              >
                Start New Order
              </button>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}