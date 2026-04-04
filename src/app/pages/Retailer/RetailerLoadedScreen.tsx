import { useNavigate } from 'react-router';

interface Props {
  onNavigate: (step: number) => void;
}

const STATS = [
  { label: 'Order', value: '#IC-4829' },
  { label: 'Items loaded', value: '4 of 4' },
  { label: 'Customer', value: 'Marco R.' },
  { label: 'Destination', value: '312 Montgomery St' },
  { label: 'Est. delivery', value: '12 min' },
  { label: 'Robot ID', value: 'BOT-07 · Sprouts SJ' },
];

export default function RetailerLoadedScreen({ onNavigate }: Props) {
  const navigate = useNavigate();

  return (
    <div className="pb-8 px-4 pt-6 space-y-4">

      {/* Success hero */}
      <div className="flex flex-col items-center text-center py-4">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mb-4">
          ✅
        </div>
        <h2 className="text-2xl font-medium text-gray-900 mb-2">Order loaded!</h2>
        <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
          The robot is on its way. It will return to base automatically after delivery.
        </p>
      </div>

      {/* Departed badge */}
      <div className="flex items-center justify-center gap-2 bg-green-50 border border-green-100 rounded-full py-2.5 px-5">
        <span className="text-lg">🤖</span>
        <span className="text-sm text-green-700 font-medium">Robot departed · en route to customer</span>
      </div>

      {/* Handoff summary */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
          <span>📦</span>
          <span className="text-sm font-medium text-gray-700">Handoff Summary</span>
        </div>
        <div className="divide-y divide-gray-100">
          {STATS.map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between px-4 py-3">
              <span className="text-sm text-gray-500">{label}</span>
              <span className="text-sm font-medium text-gray-900">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Back to dashboard */}
      <button
        onClick={() => navigate('/')}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-full text-sm transition-colors"
      >
        Back to Dashboard
      </button>
    </div>
  );
}
