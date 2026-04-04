import { ArrowLeft, MapPin, Package, Phone, ChevronRight, X } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Fragment, useState } from 'react';

const STEPS = [
  { label: 'Order placed', done: true },
  { label: 'Items picked', done: true },
  { label: 'En route', done: false, active: true },
  { label: 'Delivered', done: false, active: false },
];

export function RobotTrackingPage() {
  const navigate = useNavigate();
  const [showNotification, setShowNotification] = useState(true);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-md mx-auto min-h-screen">

        {/* iOS-style notification banner */}
        {showNotification && (
          <div className="fixed top-3 left-0 right-0 max-w-md mx-auto px-3 z-50">
            <div
              className="rounded-2xl px-3 py-3 flex items-start gap-3 shadow-2xl"
              style={{ background: 'rgba(235, 235, 240, 0.92)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}
            >
              {/* App icon */}
              <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center text-xl flex-shrink-0 shadow-sm">
                🤖
              </div>
              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Instacart</span>
                  <span className="text-xs text-gray-400 ml-2">now</span>
                </div>
                <div className="text-sm font-semibold text-gray-900 leading-snug">Your robot arrives in 2 min 🤖</div>
                <div className="text-xs text-gray-500 mt-0.5 truncate">Head to the lobby · 312 Montgomery St</div>
              </div>
              {/* Dismiss */}
              <button onClick={() => setShowNotification(false)} className="flex-shrink-0 mt-0.5">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
        )}

        {/* Header */}
        <header className="sticky top-0 z-10 bg-green-700 text-white px-4 py-3 flex items-center">
          <button onClick={() => navigate('/confirmation?delivery=robot')} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 text-center">
            <div className="text-sm uppercase tracking-wider">Sprouts</div>
            <div className="text-xs opacity-80">Farmers Market</div>
          </div>
          <div className="w-9" />
        </header>

        {/* Status + ETA */}
        <div className="bg-green-600 text-white px-4 py-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">🤖</span>
            <span className="font-medium">Robot is on the way</span>
          </div>
          <div className="text-2xl font-medium mb-0.5">Arriving by 12:18 PM</div>
          <div className="text-green-100 text-sm">About 2 min · 0.1 mi away</div>
        </div>

        {/* Step progress */}
        <div className="bg-white border-b border-gray-100 px-4 py-4">
          <div className="flex items-center">
            {STEPS.map((step, i) => (
              <Fragment key={i}>
                <div className="flex flex-col items-center" style={{ minWidth: 60 }}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs mb-1 flex-shrink-0
                    ${step.done ? 'bg-green-600 text-white' :
                      step.active ? 'bg-green-600 text-white ring-4 ring-green-100' :
                      'bg-gray-100 text-gray-400'}`}>
                    {step.done ? '✓' : step.active ? '🤖' : '○'}
                  </div>
                  <span className={`text-xs text-center leading-tight
                    ${step.active ? 'text-green-700 font-medium' : 'text-gray-400'}`}>
                    {step.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-px mb-5 ${step.done ? 'bg-green-600' : 'bg-gray-200'}`} />
                )}
              </Fragment>
            ))}
          </div>
        </div>

        {/* Map sketch */}
        <div className="relative w-full h-52 overflow-hidden" style={{ background: '#e8e4dc' }}>
          {/* Streets */}
          <div className="absolute inset-x-0 bg-white opacity-90" style={{ top: '38%', height: 28 }} />
          <div className="absolute inset-x-0 bg-white opacity-70" style={{ top: '72%', height: 18 }} />
          <div className="absolute inset-x-0 bg-white opacity-60" style={{ top: '15%', height: 14 }} />
          <div className="absolute inset-y-0 bg-white opacity-90" style={{ left: '30%', width: 24 }} />
          <div className="absolute inset-y-0 bg-white opacity-70" style={{ left: '65%', width: 18 }} />
          <div className="absolute inset-y-0 bg-white opacity-60" style={{ left: '10%', width: 14 }} />

          {/* Building blocks */}
          <div className="absolute rounded-sm" style={{ background: '#cec8bc', top: '6%', left: '2%', width: 60, height: 28 }} />
          <div className="absolute rounded-sm" style={{ background: '#d4cfc4', top: '6%', left: '14%', width: 36, height: 28 }} />
          <div className="absolute rounded-sm" style={{ background: '#cec8bc', top: '6%', left: '36%', width: 52, height: 28 }} />
          <div className="absolute rounded-sm" style={{ background: '#d4cfc4', top: '6%', left: '70%', width: 44, height: 28 }} />
          <div className="absolute rounded-sm" style={{ background: '#cec8bc', top: '56%', left: '2%', width: 50, height: 32 }} />
          <div className="absolute rounded-sm" style={{ background: '#d4cfc4', top: '56%', left: '14%', width: 34, height: 32 }} />
          <div className="absolute rounded-sm" style={{ background: '#cec8bc', top: '56%', left: '36%', width: 58, height: 32 }} />
          <div className="absolute rounded-sm" style={{ background: '#d4cfc4', top: '56%', left: '70%', width: 40, height: 32 }} />
          {/* Park block */}
          <div className="absolute rounded-sm" style={{ background: '#bdd4a8', top: '56%', left: '84%', width: 48, height: 32 }} />

          {/* SVG route line */}
          <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
            <path
              d="M 72 105 L 180 105 L 180 105 L 258 105"
              stroke="#16a34a"
              strokeWidth="3.5"
              strokeDasharray="8 5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>

          {/* Robot (current position) */}
          <div className="absolute flex flex-col items-center" style={{ left: '14%', top: '34%', transform: 'translate(-50%, -50%)' }}>
            <div className="w-9 h-9 bg-green-600 rounded-full flex items-center justify-center shadow-lg text-lg border-2 border-white">
              🤖
            </div>
            <div className="w-2 h-2 bg-green-600 rounded-full mt-0.5 opacity-60" />
          </div>

          {/* Destination pin */}
          <div className="absolute flex flex-col items-center" style={{ left: '67%', top: '28%', transform: 'translate(-50%, -50%)' }}>
            <div className="bg-white rounded-lg px-2 py-1 shadow-md border border-gray-200 text-xs font-medium text-gray-800 mb-1 whitespace-nowrap">
              312 Montgomery St
            </div>
            <div className="w-7 h-7 bg-red-500 rounded-full flex items-center justify-center shadow-md border-2 border-white">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <div className="w-2 h-2 bg-red-500 rounded-full mt-0.5 opacity-60" />
          </div>

          {/* Map attribution */}
          <div className="absolute bottom-1.5 right-2 text-xs text-gray-400 opacity-70">
            Live robot tracking
          </div>
        </div>

        {/* Robot info card */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
              🤖
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900">BOT-07 · Sprouts SJ</div>
              <div className="text-xs text-gray-500 mt-0.5">Autonomous sidewalk robot</div>
              <div className="text-xs text-green-600 mt-0.5">● Moving · 0.1 mi away</div>
            </div>
          </div>
        </div>

        {/* Delivery address */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900 mb-0.5">Delivering to</div>
              <div className="text-sm text-gray-600">312 Montgomery St, Apt 2</div>
              <div className="text-xs text-orange-500 font-medium mt-1">Meet at lobby only</div>
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-start gap-3">
            <Package className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900 mb-0.5">Order #IC-4829</div>
              <div className="text-sm text-gray-600">4 items · Sprouts Farmers Market</div>
            </div>
            <button className="text-sm text-green-600 flex items-center gap-0.5">
              View <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Help */}
        <div className="px-4 py-4 border-b border-gray-100">
          <button className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-400" />
              <div className="text-sm text-gray-900">Get help with your order</div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        {/* Bottom CTA */}
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 px-4 py-4">
          <button
            onClick={() => navigate('/robot-handoff')}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-full text-sm transition-colors"
          >
            🤖 Robot has arrived — Start handoff
          </button>
        </div>
        <div className="pb-24" />

      </div>
    </div>
  );
}
