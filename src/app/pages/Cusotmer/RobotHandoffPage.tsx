import { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Camera, X } from 'lucide-react';
import { useNavigate } from 'react-router';

const PIN = ['3', '8', '1', '5'];

export function RobotHandoffPage() {
  const navigate = useNavigate();
  const [showCamera, setShowCamera] = useState(false);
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

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-md mx-auto min-h-screen">

        {/* Header */}
        <header className="sticky top-0 z-10 bg-green-700 text-white px-4 py-3 flex items-center">
          <button onClick={() => navigate('/robot-tracking')} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 text-center">
            <div className="text-sm uppercase tracking-wider">Sprouts</div>
            <div className="text-xs opacity-80">Robot Handoff</div>
          </div>
          <div className="w-9" />
        </header>

        {/* Status banner */}
        <div className="bg-green-600 text-white px-4 py-4">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-xl">🤖</span>
            <span className="font-medium">Your robot has arrived!</span>
          </div>
          <div className="text-green-100 text-sm">Lobby · 312 Montgomery St</div>
        </div>

        <div className="pb-44 space-y-4 pt-4 px-4">

          {/* Robot ID card */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm px-4 py-4 flex items-center gap-4">
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
              🤖
            </div>
            <div className="flex-1">
              <div className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Look for this robot</div>
              <div className="text-2xl font-medium text-gray-900">No. 07</div>
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-orange-500" />
                <span className="text-xs text-orange-500 font-medium">Meet at lobby only</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-400 mb-0.5">Robot ID</div>
              <div className="text-sm font-medium text-gray-700">BOT-07</div>
            </div>
          </div>

          {/* Mini map */}
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2 px-1">Robot location</div>
            <div className="relative w-full rounded-xl overflow-hidden border border-gray-100 shadow-sm" style={{ height: 130, background: '#e8e4dc' }}>
              {/* Streets */}
              <div className="absolute inset-x-0 bg-white opacity-90" style={{ top: '42%', height: 22 }} />
              <div className="absolute inset-y-0 bg-white opacity-80" style={{ left: '55%', width: 18 }} />
              {/* Buildings */}
              <div className="absolute rounded-sm" style={{ background: '#cec8bc', top: '8%', left: '2%', width: 88, height: 36 }} />
              <div className="absolute rounded-sm" style={{ background: '#d4cfc4', top: '8%', left: '28%', width: 60, height: 36 }} />
              <div className="absolute rounded-sm" style={{ background: '#bdd4a8', top: '65%', left: '2%', width: 80, height: 32 }} />
              <div className="absolute rounded-sm" style={{ background: '#cec8bc', top: '65%', left: '24%', width: 52, height: 32 }} />
              <div className="absolute rounded-sm" style={{ background: '#d4cfc4', top: '8%', left: '62%', width: 72, height: 36 }} />
              <div className="absolute rounded-sm" style={{ background: '#cec8bc', top: '65%', left: '62%', width: 72, height: 32 }} />
              {/* Robot pin */}
              <div className="absolute flex flex-col items-center" style={{ left: '52%', top: '30%', transform: 'translate(-50%, -50%)' }}>
                <div className="w-9 h-9 bg-green-600 rounded-full flex items-center justify-center text-lg border-2 border-white shadow-md">🤖</div>
                <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-0.5 opacity-60" />
              </div>
              {/* You label */}
              <div className="absolute bottom-2 right-2 bg-white rounded-md px-2 py-0.5 text-xs text-gray-600 shadow-sm border border-gray-200">
                Your building →
              </div>
            </div>
          </div>

          {/* Can't find robot? Camera view */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <button
              onClick={() => setShowCamera(true)}
              className="w-full px-4 py-4 flex items-center gap-3 text-left hover:bg-gray-50 transition-colors"
            >
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Camera className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">Can't find the robot?</div>
                <div className="text-xs text-gray-500 mt-0.5">Tap to view robot's live camera</div>
              </div>
              <div className="text-gray-300 text-xl leading-none">›</div>
            </button>
          </div>

        </div>

        {/* Fixed bottom CTAs */}
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 px-4 py-4 space-y-2">
          {bayClosed ? (
            <button
              onClick={() => navigate('/')}
              className="w-full bg-green-50 border border-green-200 text-green-700 hover:bg-green-100 py-4 rounded-full text-sm text-center font-medium transition-colors"
            >
              ✓ Cargo bay closed — tap to finish
            </button>
          ) : bayOpened ? (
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
              <button
                onClick={() => setBayOpened(true)}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-full text-sm transition-colors"
              >
                Open Cargo Bay 🔓
              </button>
              <button
                onClick={() => setShowPin(true)}
                className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 py-3.5 rounded-full text-sm transition-colors"
              >
                Show PIN instead
              </button>
            </>
          )}
        </div>

        {/* Camera modal */}
        {showCamera && (
          <div className="fixed inset-0 z-50 bg-black/70 flex items-end max-w-md mx-auto">
            <div className="w-full bg-white rounded-t-2xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <div>
                  <div className="font-medium text-gray-900">Robot Camera · BOT-07</div>
                  <div className="text-xs text-gray-500">Live surroundings view</div>
                </div>
                <button onClick={() => setShowCamera(false)} className="p-2 -mr-2">
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              {/* Simulated camera feed */}
              <div className="relative w-full bg-gray-900 overflow-hidden" style={{ height: 240 }}>
                {/* Sky / ceiling */}
                <div className="absolute inset-x-0 top-0" style={{ height: '30%', background: '#c8d4e0' }} />
                {/* Floor */}
                <div className="absolute inset-x-0 bottom-0" style={{ height: '35%', background: '#8a8070' }} />
                {/* Wall */}
                <div className="absolute inset-x-0" style={{ top: '30%', height: '35%', background: '#b0a898' }} />
                {/* Lobby door */}
                <div className="absolute rounded-t-lg" style={{ background: '#7a9ab0', top: '18%', left: '38%', width: 80, height: 82 }} />
                <div className="absolute" style={{ background: '#6a8aa0', top: '20%', left: '40%', width: 36, height: 72, borderRadius: '4px 0 0 0' }} />
                <div className="absolute" style={{ background: '#6a8aa0', top: '20%', left: '76%', width: 1, height: 72 }} />
                {/* Plants */}
                <div className="absolute rounded-full" style={{ background: '#6a9a60', top: '38%', left: '8%', width: 40, height: 44 }} />
                <div className="absolute rounded-full" style={{ background: '#5a8a50', top: '42%', left: '76%', width: 34, height: 38 }} />
                {/* Floor tiles */}
                <div className="absolute inset-x-0 bottom-0 opacity-20" style={{ height: '35%' }}>
                  {[0,1,2,3,4,5].map(i => (
                    <div key={i} className="absolute border-r border-white/30" style={{ left: `${i * 17}%`, top: 0, bottom: 0, width: 1 }} />
                  ))}
                </div>
                {/* LIVE badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/60 rounded-md px-2 py-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full" />
                  <span className="text-white text-xs font-medium">LIVE</span>
                </div>
                {/* Timestamp */}
                <div className="absolute top-3 right-3 bg-black/60 rounded-md px-2 py-1 text-white text-xs">
                  12:18 PM
                </div>
                {/* Robot ID overlay */}
                <div className="absolute bottom-3 left-3 bg-black/60 rounded-md px-2 py-1 text-white text-xs">
                  BOT-07 · Lobby
                </div>
              </div>
              <div className="px-4 py-4">
                <p className="text-sm text-gray-500 text-center">
                  Look for this view in your building lobby near the entrance.
                </p>
              </div>
            </div>
          </div>
        )}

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
                Done — Bay is open ✓
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
