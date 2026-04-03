import { ChevronDown, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useCart } from '../../context/CartContext';
import { useState } from 'react';

export function CheckoutDetailsPage() {
  const navigate = useNavigate();
  const { getSubtotal, getTotalItems } = useCart();
  const [mobileNumber, setMobileNumber] = useState('');
  const [hasCostcoMembership, setHasCostcoMembership] = useState(false);

  const itemsTotal = getSubtotal();
  const deliveryFee = 0;
  const serviceFee = itemsTotal * 0.05;
  const taxes = itemsTotal * 0.08;
  const creditDiscount = -5.00;
  const instacartPlus = 2.01;

  const subtotal = itemsTotal + deliveryFee + serviceFee + taxes + creditDiscount;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-md mx-auto bg-white min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="text-sm uppercase tracking-wider">Sprouts</div>
              <div className="text-xs">Farmers Market</div>
            </div>
          </div>
        </header>

        <main className="pb-32">
          {/* Delivery to */}
          <section className="px-4 py-4 border-b border-gray-200">
            <button className="w-full flex items-center justify-between text-left">
              <div>
                <div className="text-sm text-gray-500 mb-1">Delivery to</div>
                <div className="text-gray-900">
                  387 E Brokaw Rd<br />
                  San Jose, CA 95112
                </div>
              </div>
              <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </button>
          </section>

          {/* Delivery Instructions */}
          <section className="px-4 py-4 border-b border-gray-200">
            <button className="w-full flex items-center justify-between text-left">
              <div>
                <div className="text-gray-900 mb-1">Delivery instructions</div>
                <div className="text-sm text-gray-500">Leave at my door if I'm not around</div>
              </div>
              <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </button>
          </section>

          {/* Choose delivery time */}
          <section className="px-4 py-4 border-b border-gray-200">
            <div className="w-full flex items-center justify-between">
              <div className="flex-1">
                <div className="text-gray-900 mb-1">Choose delivery time</div>
                <div className="text-sm text-gray-500 mb-2">
                  $27 off Instacart+<br />
                  <span className="text-xs">Schedule delivery • Nov 10 for $99 for Instacart+ or $199 for your first order</span>
                </div>
                <button className="bg-purple-600 text-white px-4 py-1.5 rounded-full text-sm">
                  Try free
                </button>
              </div>
              <button className="flex-shrink-0 p-2 -mr-2">
                <ChevronDown className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </section>

          {/* Delivery windows */}
          <section className="px-4 py-4 border-b border-gray-200 space-y-3">
            <DeliveryWindow label="Priority" time="5:15pm-6:15pm" price="Free" icon="⚡" selected />
            <DeliveryWindow label="Standard" time="5:40pm-6:40pm" price="Free" />
            <DeliveryWindow label="Choose 2-hour window" time="Starting 10am tomorrow" price="Free" />
            <DeliveryWindow label="Choose 3-hour window" time="Starting 10am tomorrow" price="$2.29" />
          </section>

          {/* Save with Costco */}
          <section className="px-4 py-4 border-b border-gray-200">
            <button className="w-full flex items-center justify-between text-left">
              <div>
                <div className="text-gray-900 mb-1">Save w/ a Costco Membership</div>
              </div>
              <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </button>
          </section>

          {/* Mobile number */}
          <section className="px-4 py-4 border-b border-gray-200">
            <div className="w-full flex items-start justify-between">
              <div className="flex-1">
                <div className="text-gray-900 mb-2">Mobile number</div>
                <input
                  type="tel"
                  placeholder="Enter mobile number"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <button className="flex-shrink-0 p-2 -mr-2 mt-6">
                <ChevronDown className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </section>

          {/* Payment */}
          <section className="px-4 py-4 border-b border-gray-200">
            <button className="w-full flex items-center justify-between text-left">
              <div>
                <div className="text-gray-900">Payment</div>
              </div>
              <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </button>
          </section>

          {/* Make it a gift */}
          <section className="px-4 py-4 border-b border-gray-200">
            <button className="w-full flex items-center justify-between text-left">
              <div>
                <div className="text-gray-900">Make it a gift</div>
              </div>
              <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </button>
          </section>

          {/* All set? */}
          <section className="px-4 py-4 bg-gray-50 border-b border-gray-200">
            <div className="text-sm text-gray-600 text-center">
              All set? Just one step left.
            </div>
          </section>

          {/* Loyalty Rewards */}
          <section className="px-4 py-4 border-b border-gray-200">
            <div className="mb-4">
              <h3 className="text-gray-900 mb-1">Loyalty Rewards</h3>
            </div>
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🛒</span>
              </div>
              <div className="flex-1">
                <div className="text-sm mb-1">
                  <span className="text-blue-600 underline">Card Number</span>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="flex-shrink-0 mt-1">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-900 mb-1">
                  100% satisfaction guarantee.
                </div>
                <div className="text-xs text-gray-600">
                  Place your order with peace of mind.
                </div>
              </div>
            </div>
          </section>

          {/* Item subtotal */}
          <section className="px-4 py-4 border-b border-gray-200">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Item subtotal</span>
                <span className="text-gray-900">${itemsTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Service fee</span>
                <span className="text-gray-900">${serviceFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Estimated taxes and fees</span>
                <span className="text-gray-900">${taxes.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>You've got FREE delivery!</span>
                <span>FREE</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Credit/Discount applied</span>
                <span>-${Math.abs(creditDiscount).toFixed(2)}</span>
              </div>
            </div>
          </section>

          {/* Instacart+ */}
          <section className="px-4 py-4 border-b border-gray-200 bg-purple-50">
            <div className="mb-3">
              <h3 className="text-gray-900 mb-1">$27 off Instacart+</h3>
              <div className="text-sm text-gray-600">
                Get Instacart+ for $99 for unlimited $0 delivery fees on orders over $35. Offer valid for new members only.
              </div>
            </div>
            <button className="text-sm text-purple-600 underline">Join Instacart+</button>
          </section>

          {/* Subtotal */}
          <section className="px-4 py-4 bg-gray-50">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-gray-900">Subtotal</h3>
              <span className="text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="text-sm text-red-600">
              Pay in 4 installments of $20.33 with{' '}
              <span className="underline">Klarna</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">
              You saved $5.08
            </div>
            <div className="text-xs text-blue-600 mt-2">
              If you forgot anything, you can add items until the shopper checks out.
            </div>
          </section>
        </main>

        {/* Bottom button */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto">
          <div className="p-4">
            <button
              onClick={() => navigate('/confirmation')}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg transition-colors"
            >
              Add promo code or gift card
            </button>
          </div>
          <div className="px-4 pb-4">
            <div className="text-xs text-gray-500 text-center mb-2">
              Your incidental cart is temporarily authorized for $8.16 including an additional authorization for substitutions and items priced by weight.{' '}
              <a href="#" className="text-blue-600 underline">Learn more</a>
            </div>
            <div className="text-xs text-gray-500 text-center">
              By placing your order, you agree that you are of legal age to purchase tobacco or alcohol and will provide a valid government-issued ID showing proof of age when your order is delivered. Prices may vary from in-store pricing.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DeliveryWindow({ 
  label, 
  time, 
  price, 
  icon, 
  selected 
}: { 
  label: string; 
  time: string; 
  price: string; 
  icon?: string; 
  selected?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between p-3 rounded-lg border-2 ${
      selected ? 'border-gray-900 bg-white' : 'border-gray-300 bg-white'
    }`}>
      <div className="flex items-center gap-3">
        {icon && <span className="text-xl">{icon}</span>}
        <div>
          <div className="text-gray-900">{label}</div>
          <div className="text-sm text-gray-500">{time}</div>
        </div>
      </div>
      <div className="text-gray-900">{price}</div>
    </div>
  );
}