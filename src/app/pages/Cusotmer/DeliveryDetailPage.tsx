import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { X, ChevronDown, DoorOpen, PersonStanding } from 'lucide-react';
 
type DeliveryInstruction = 'leave_at_door' | 'meet_at_door';
 
interface DeliveryDetailsState {
  instruction?: DeliveryInstruction;
  additionalInstructions?: string;
  phoneNumber?: string;
  deliveryOption?: string;
}
 
export function DeliveryDetailsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const incoming = (location.state ?? {}) as DeliveryDetailsState;
  const isRobot = incoming.deliveryOption === 'robot';

  const [instruction, setInstruction] = useState<DeliveryInstruction>(
    isRobot ? 'meet_at_door' : (incoming.instruction ?? 'leave_at_door')
  );
  const [additionalInstructions, setAdditionalInstructions] = useState(
    incoming.additionalInstructions ?? ''
  );
  const [phoneNumber, setPhoneNumber] = useState(
    incoming.phoneNumber ?? '(332) 276-7106'
  );
  const [textOptIn, setTextOptIn] = useState(false);
 
  const handleDone = () => {
    navigate('/checkout', {
      state: { instruction, additionalInstructions, phoneNumber },
    });
  };
 
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl">
        {/* Header */}
        <header className="flex items-center gap-4 px-4 py-4 border-b border-gray-100">
          <button onClick={() => navigate(-1)} className="p-1 -ml-1">
            <X className="w-6 h-6 text-gray-900" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Delivery details</h1>
        </header>
 
        <main className="pb-28">
          {/* Address */}
          <section className="px-4 py-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xl font-bold text-gray-900">312 Montgomery St, Apt 2</div>
                <div className="text-gray-500 mt-0.5">San Francisco, CA 94104</div>
              </div>
              <button className="flex-shrink-0 px-5 py-2 rounded-full border border-gray-300 text-gray-900 text-sm font-medium bg-white">
                Change
              </button>
            </div>
          </section>
 
          {/* Static Map */}
          <section className="border-b border-gray-100">
            <div className="w-full relative overflow-hidden" style={{ height: '180px' }}>
              <svg
                viewBox="0 0 400 180"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                preserveAspectRatio="xMidYMid slice"
              >
                {/* Base background */}
                <rect width="400" height="180" fill="#ede9e3" />
 
                {/* City blocks */}
                <rect x="0" y="0" width="168" height="70" fill="#ddd8cf" />
                <rect x="232" y="0" width="168" height="70" fill="#ddd8cf" />
                <rect x="0" y="110" width="168" height="70" fill="#ddd8cf" />
                <rect x="232" y="110" width="168" height="70" fill="#ddd8cf" />
 
                {/* Horizontal main road (Scott Blvd) */}
                <rect x="0" y="73" width="400" height="34" fill="#ffffff" />
                {/* Center dashed line */}
                <line x1="0" y1="90" x2="400" y2="90" stroke="#e0dbd3" strokeWidth="1.5" strokeDasharray="12,8" />
 
                {/* Vertical road */}
                <rect x="175" y="0" width="50" height="180" fill="#ffffff" />
                <line x1="200" y1="0" x2="200" y2="180" stroke="#e0dbd3" strokeWidth="1.5" strokeDasharray="12,8" />
 
                {/* Blue vertical stripe (highway) */}
                <rect x="352" y="0" width="10" height="180" fill="#a8d4f5" />
                <rect x="354" y="0" width="6" height="180" fill="#89c0f0" />
 
                {/* Buildings left-top block */}
                <rect x="12" y="10" width="55" height="42" fill="#ccc6bc" rx="2" />
                <rect x="80" y="10" width="70" height="42" fill="#ccc6bc" rx="2" />
 
                {/* Buildings right-top block */}
                <rect x="242" y="10" width="65" height="42" fill="#ccc6bc" rx="2" />
                <rect x="320" y="10" width="22" height="42" fill="#ccc6bc" rx="2" />
 
                {/* Buildings left-bottom block */}
                <rect x="12" y="122" width="55" height="42" fill="#ccc6bc" rx="2" />
                <rect x="80" y="122" width="70" height="42" fill="#ccc6bc" rx="2" />
 
                {/* Buildings right-bottom block */}
                <rect x="242" y="122" width="65" height="42" fill="#ccc6bc" rx="2" />
                <rect x="320" y="122" width="22" height="42" fill="#ccc6bc" rx="2" />
 
                {/* Road label */}
                <text
                  x="100"
                  y="87"
                  textAnchor="middle"
                  fill="#b0a89e"
                  fontSize="8.5"
                  fontFamily="-apple-system, Helvetica, sans-serif"
                  letterSpacing="1.5"
                >
                  SCOTT BLVD
                </text>
 
                {/* Location pin */}
                <circle cx="200" cy="90" r="18" fill="white" opacity="0.3" />
                <circle cx="200" cy="90" r="14" fill="#e53e3e" />
                <circle cx="200" cy="90" r="9" fill="white" />
                <circle cx="200" cy="90" r="5" fill="#e53e3e" />
              </svg>
 
              {/* Maps attribution */}
              <div className="absolute bottom-2 left-3 flex items-center gap-2">
                <span className="text-xs text-gray-500 font-medium">🍎 Maps</span>
                <span className="text-xs text-gray-400 underline">Legal</span>
              </div>
              {/* Corner label */}
              <div className="absolute bottom-2 right-3">
                <span className="text-xs text-gray-400">SJC38 –{'\u00A0'}Santa Clara</span>
              </div>
            </div>
          </section>
 
          {/* Instructions */}
          <section className="px-4 py-5 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Instructions</h2>
 
            <div className="flex gap-3 flex-wrap mb-4">
              {!isRobot && (
                <button
                  onClick={() => setInstruction('leave_at_door')}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-colors border ${
                    instruction === 'leave_at_door'
                      ? 'bg-gray-900 text-white border-gray-900'
                      : 'bg-white text-gray-900 border-gray-300'
                  }`}
                >
                  <DoorOpen className="w-4 h-4" />
                  Leave at the door
                </button>
              )}
              <button
                onClick={() => setInstruction('meet_at_door')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-colors border ${
                  instruction === 'meet_at_door'
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-900 border-gray-300'
                }`}
              >
                <PersonStanding className="w-4 h-4" />
                Meet at the door
              </button>
            </div>
 
            <textarea
              placeholder="Additional instructions"
              value={additionalInstructions}
              onChange={(e) => setAdditionalInstructions(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-gray-300"
            />
            <p className="text-sm text-gray-500 mt-2">
              Example: "please don't ring doorbell, walk up the steps"
            </p>
          </section>
 
          {/* Mobile number */}
          <section className="px-4 py-5">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Mobile number</h2>
 
            <div className="flex border border-gray-300 rounded-xl overflow-hidden">
              <button className="flex items-center gap-1 px-3 py-3 bg-white border-r border-gray-300 text-sm text-gray-900 flex-shrink-0">
                <span>+1</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
              </button>
              <div className="flex-1 px-3 py-3">
                <div className="text-xs text-gray-400 mb-0.5">Phone number</div>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full text-gray-900 text-sm focus:outline-none bg-transparent"
                />
              </div>
            </div>
 
            {/* SMS opt-in */}
            <div className="flex items-start gap-3 mt-5">
              <input
                type="checkbox"
                id="textOptIn"
                checked={textOptIn}
                onChange={(e) => setTextOptIn(e.target.checked)}
                className="mt-0.5 w-5 h-5 border-2 border-gray-400 rounded cursor-pointer flex-shrink-0"
              />
              <label htmlFor="textOptIn" className="text-sm text-gray-900 cursor-pointer leading-snug">
                <span className="font-semibold">Text me about deals &amp; promotions</span>
                <br />
                You agree to (i) receive text messages, including autodialers; and (ii) our{' '}
                <a href="#" className="underline">Terms</a>,{' '}
                <a href="#" className="underline">SMS</a>, and{' '}
                <a href="#" className="underline">Privacy</a> Policies.
                {' '}Msg and Data rates may apply. Text STOP to opt-out. Text HELP for Help.
              </label>
            </div>
          </section>
        </main>
 
        {/* Done button */}
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white p-4 border-t border-gray-100">
          <button
            onClick={handleDone}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-full text-base font-semibold transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}