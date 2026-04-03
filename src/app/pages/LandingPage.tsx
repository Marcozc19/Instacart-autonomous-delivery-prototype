import { ShoppingCart, Store } from 'lucide-react';
import { useNavigate } from 'react-router';

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-md mx-auto min-h-screen flex flex-col">
        {/* Header */}
        <header className="bg-green-700 text-white px-6 pt-14 pb-10 text-center">
          <div className="text-5xl mb-4">🤖</div>
          <h1 className="text-2xl text-white mb-1">Instacart</h1>
          <p className="text-green-200 text-sm">Robot-powered grocery delivery</p>
        </header>

        {/* Flow selection */}
        <main className="flex-1 px-4 py-8">
          <p className="text-sm text-gray-500 text-center mb-6">Select your experience to get started</p>

          <div className="space-y-4">
            {/* Customer */}
            <button
              onClick={() => navigate('/store')}
              className="w-full bg-white border-2 border-gray-200 rounded-2xl p-5 text-left flex items-center gap-4 hover:border-green-500 active:bg-gray-50 transition-colors group"
            >
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-green-600 transition-colors">
                <ShoppingCart className="w-7 h-7 text-green-600 group-hover:text-white transition-colors" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-gray-900 mb-0.5">I'm a Customer</div>
                <div className="text-sm text-gray-500">Browse, shop, and order groceries</div>
              </div>
              <span className="text-gray-300 text-2xl leading-none">›</span>
            </button>

            {/* Store Staff */}
            <button
              onClick={() => navigate('/retailer')}
              className="w-full bg-white border-2 border-gray-200 rounded-2xl p-5 text-left flex items-center gap-4 hover:border-orange-400 active:bg-gray-50 transition-colors group"
            >
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 transition-colors">
                <Store className="w-7 h-7 text-orange-500 group-hover:text-white transition-colors" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-gray-900 mb-0.5">I'm Store Staff</div>
                <div className="text-sm text-gray-500">Load orders into the delivery robot</div>
              </div>
              <span className="text-gray-300 text-2xl leading-none">›</span>
            </button>
          </div>
        </main>

        <footer className="pb-8 text-center text-xs text-gray-400">
          Powered by Instacart
        </footer>
      </div>
    </div>
  );
}
