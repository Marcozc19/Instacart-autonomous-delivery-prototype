import { StepTracker } from './StepTracker';

interface Props {
  onNavigate: (step: number) => void;
}

const ORDER_ITEMS = [
  { icon: '🥛', name: 'Organic Oat Milk', qty: '1 × 32 fl oz' },
  { icon: '🍌', name: 'Organic Bananas', qty: '1 bunch' },
  { icon: '💊', name: 'Advil Liqui-Gels', qty: '1 × 20 count' },
  { icon: '🍫', name: 'Dark Chocolate Bar', qty: '1 × 3.5 oz' },
];

const STEPS = [
  { label: ['Order', 'received'], emoji: '✓', state: 'done' as const },
  { label: ['Items', 'picked'], emoji: '✓', state: 'done' as const },
  { label: ['Robot', 'arriving'], emoji: '🤖', state: 'active' as const },
  { label: ['Loaded &', 'departed'], emoji: '📦', state: 'pending' as const },
];

export default function RetailerWaitingScreen({ onNavigate }: Props) {
  return (
    <>
      {/* Scrollable content */}
      <div className="pb-32 px-4 space-y-4 pt-4">

        {/* Status header */}
        <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-4">
          <div className="inline-flex items-center gap-1.5 bg-green-100 text-green-700 text-xs font-medium px-2.5 py-1 rounded-full mb-3">
            <span>🤖</span>
            <span>Robot en route to store</span>
          </div>
          <div className="text-2xl font-medium text-gray-900 mb-1">
            Arriving in <span className="text-green-600">8 min</span>
          </div>
          <div className="text-sm text-gray-500">Order #IC-4829 · 4 items ready for pickup</div>
        </div>

        {/* Step tracker */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <StepTracker steps={STEPS} />
        </div>

        {/* ETA card */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm px-4 py-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
            🤖
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900">
              Robot arriving in <span className="text-orange-500">8 min</span>
            </div>
            <div className="text-xs text-gray-500 mt-0.5">Stand by at Robot Bay B2 — east entrance</div>
          </div>
        </div>

        {/* Items to load */}
        <div>
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 px-1">
            Picked items · ready to load
          </div>
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm divide-y divide-gray-100">
            {ORDER_ITEMS.map((item) => (
              <div key={item.name} className="flex items-center gap-3 px-4 py-3">
                <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-gray-900">{item.name}</div>
                  <div className="text-xs text-gray-500">{item.qty}</div>
                </div>
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-xs flex-shrink-0">
                  ✓
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer card */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm px-4 py-4">
          <div className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">Delivering to</div>
          <div className="text-sm font-medium text-gray-900">Marco R. · Apt 2, 312 Montgomery St</div>
          <div className="text-xs text-gray-500 mt-0.5">0.8 mi · Est. delivery 12 min after pickup</div>
        </div>
      </div>

      {/* Fixed bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 px-4 py-4">
        <button
          onClick={() => onNavigate(1)}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-full text-sm transition-colors"
        >
          Robot arrived — proceed ›
        </button>
        <p className="text-xs text-center text-gray-400 mt-2">
          You'll be notified when the robot arrives at the store
        </p>
      </div>
    </>
  );
}
