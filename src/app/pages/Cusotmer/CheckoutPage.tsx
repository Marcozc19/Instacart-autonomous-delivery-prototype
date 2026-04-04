import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { CheckoutHeader } from '../../components/CheckoutHeader';
import { DeliveryAddress } from '../../components/DeliveryAddress';
import { MembershipToggle } from '../../components/MembershipToggle';
import { DeliveryOptions, DeliveryOptionType } from '../../components/DeliveryOptions';
import { OrderSummary } from '../../components/OrderSummary';
import { PaymentMethod } from '../../components/PaymentMethod';
import { useCart } from '../../context/CartContext';

export function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const returnedState = (location.state ?? {}) as { instruction?: string; additionalInstructions?: string; phoneNumber?: string };
  const { getTotalItems, getSubtotal } = useCart();
  const [hasMembership, setHasMembership] = useState(false);
  const [deliveryOption, setDeliveryOption] = useState<DeliveryOptionType>('robot');
  const [deliveryInstruction, setDeliveryInstruction] = useState(returnedState.instruction ?? 'leave_at_door');

  const itemsTotal = getSubtotal();
  const deliveryFee = hasMembership ? 0 : 1.99;
  const itemsOriginal = itemsTotal * 1.2;
  const serviceFee = 2.49;
  const taxes = itemsTotal * 0.08;
  const deliveryOriginal = 7.99;

  const subtotal = itemsTotal + deliveryFee + serviceFee + taxes;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl">
        <CheckoutHeader onBack={() => navigate('/cart')} />
        
        <main className="pb-24">
          <DeliveryAddress
            address="312 Montgomery St, Apt 2, San Francisco, CA"
            instructions={deliveryOption === 'robot' || deliveryInstruction === 'meet_at_door' ? 'Meet at the door' : 'Leave at the door'}
            onEdit={() => navigate('/delivery-detail', { state: { ...returnedState, instruction: deliveryInstruction, deliveryOption } })}
          />

          <MembershipToggle 
            isEnabled={hasMembership}
            onToggle={setHasMembership}
          />

          <DeliveryOptions 
            selected={deliveryOption}
            onSelect={setDeliveryOption}
            hasMembership={hasMembership}
          />

          <OrderSummary 
            itemCount={getTotalItems()}
            itemsTotal={itemsTotal}
            itemsOriginal={itemsOriginal}
            deliveryFee={deliveryFee}
            deliveryOriginal={deliveryOriginal}
            serviceFee={serviceFee}
            taxes={taxes}
            subtotal={subtotal}
            isScheduled={deliveryOption === 'scheduled'}
          />

          <PaymentMethod 
            method="apple-pay"
            onEdit={() => console.log('Edit payment')}
          />

          <div className="p-4 text-xs text-gray-600">
            By clicking the button below, you agree to the{' '}
            <a href="#" className="text-blue-600 underline">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="text-blue-600 underline">Privacy Policy</a>.
          </div>
        </main>

        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 max-w-md mx-auto">
          <button 
            onClick={() => navigate(deliveryOption === 'robot' ? '/confirmation?delivery=robot' : '/confirmation')}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-full transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
