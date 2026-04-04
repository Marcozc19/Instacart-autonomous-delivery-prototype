import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { StepTracker } from './StepTracker';

interface Props {
  onNavigate: (step: number) => void;
}

const PIN = ['3', '8', '1', '5'];

const STEPS = [
  { label: ['Order', 'received'], emoji: '✓', state: 'done' as const },
  { label: ['Items', 'picked'], emoji: '✓', state: 'done' as const },
  { label: ['Robot', 'arrived'], emoji: '✓', state: 'done' as const },
  { label: ['Load &', 'close'], emoji: '📦', state: 'active' as const },
];

const INSTRUCTIONS = [
  'Open the robot\'s cargo bay using the button below or PIN entry',
  'Place all 4 items securely inside the bay',
  'Close and latch the lid — robot departs automatically',
];

export default function RetailerArrivalScreen({ onNavigate }: Props) {
  const [showPin, setShowPin] = useState(false);
  const [bayOpened, setBayOpened] = useState(false);
  const [bayClosed, setBayClosed] = useState(false);
  const [countdown, setCountdown] = useState(30);

  useEffect(() => {
    if (!bayOpened || bayClosed) return;
    if (countdown === 0) { setBayClosed(true); return; }
    const t = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [bayOpened, bayClosed, countdown]);

  useEffect(() => {
    if (bayClosed) onNavigate(3);
  }, [bayClosed]);

  return (
    <>
      {/* Scrollable content */}
      <div className="pb-52 px-4 space-y-4 pt-4">

        {/* Arrival hero */}
        <div className="bg-green-600 rounded-xl px-4 py-6 text-center text-white">
          <div className="text-5xl mb-3">🤖</div>
          <div className="text-xl font-medium mb-1">Robot has arrived!</div>
          <div className="text-green-100 text-sm mb-4">Please look for the robot with the number:</div>
          <div className="inline-flex items-center justify-center bg-white text-green-700 font-medium text-2xl w-20 h-20 rounded-full shadow-lg">
            No. 07
          </div>
        </div>

        {/* Step tracker */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <StepTracker steps={STEPS} />
        </div>

        {/* Instructions */}
        <div>
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 px-1">
            Loading instructions
          </div>
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm divide-y divide-gray-100">
            {INSTRUCTIONS.map((text, i) => (
              <div key={i} className="flex items-start gap-3 px-4 py-3.5">
                <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {text.includes('4 items') ? (
                    <>
                      Place all <strong className="text-gray-900">4 items</strong> securely inside the bay
                    </>
                  ) : text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 px-4 py-4 space-y-3">
        {bayOpened ? (
          <>
            <div className="flex items-center gap-2 bg-orange-50 border border-orange-100 rounded-xl px-4 py-3">
              <span className="text-lg">⚠️</span>
              <p className="text-xs text-orange-700">
                Cargo bay will automatically close in <strong>{countdown}s</strong>
              </p>
            </div>
            <button
              onClick={() => setBayClosed(true)}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white py-4 rounded-full text-sm transition-colors"
            >
              Close Cargo Bay 🔒
            </button>
          </>
        ) : (
          <>
            <div className="flex items-start gap-3 bg-green-50 border border-green-100 rounded-xl px-4 py-3 mb-1">
              <div className="text-2xl">📦</div>
              <div>
                <div className="text-sm font-medium text-gray-900">Open cargo bay to load</div>
                <div className="text-xs text-gray-500 mt-0.5">
                  Tap to unlock the cargo bay and place all 4 items inside.
                </div>
              </div>
            </div>
            <button
              onClick={() => setBayOpened(true)}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-full text-sm transition-colors"
            >
              Open Cargo Bay 🔓
            </button>
            <button
              onClick={() => setShowPin(true)}
              className="w-full text-sm text-gray-500 hover:text-gray-700 py-2"
            >
              No internet? Enter PIN instead
            </button>
          </>
        )}
      </div>

      {/* PIN modal */}
      {showPin && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-end max-w-md mx-auto">
          <div className="w-full bg-white rounded-t-2xl px-4 pt-4 pb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="font-medium text-gray-900">Cargo Bay PIN</div>
                <div className="text-xs text-gray-500">Enter this code on the robot's keypad</div>
              </div>
              <button onClick={() => setShowPin(false)} className="p-2 -mr-2">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="flex gap-3 justify-center mb-4">
              {PIN.map((digit, i) => (
                <div
                  key={i}
                  className="w-16 h-20 bg-white border-2 border-green-500 rounded-xl flex items-center justify-center text-3xl font-bold text-gray-900 shadow-sm"
                >
                  {digit}
                </div>
              ))}
            </div>
            <p className="text-xs text-center text-gray-400 mb-4">
              PIN expires in <strong className="text-orange-500">4:59</strong>
            </p>
            <button
              onClick={() => { setShowPin(false); setBayOpened(true); }}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-full text-sm transition-colors"
            >
              Done — Items loaded ✓
            </button>
          </div>
        </div>
      )}
    </>
  );
}
