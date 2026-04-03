import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import RetailerWaitingScreen from './RetailerWaitingScreen';
import RetailerArrivalScreen from './RetailerArrivalScreen';
import RetailerPinScreen from './RetailerPinScreen';
import RetailerLoadedScreen from './RetailerLoadedScreen';

const SCREENS = [
  RetailerWaitingScreen,
  RetailerArrivalScreen,
  RetailerPinScreen,
  RetailerLoadedScreen,
];

export function RetailerPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const Screen = SCREENS[step];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-md mx-auto min-h-screen flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-green-700 text-white px-4 py-3 flex items-center">
          <button
            onClick={() => navigate('/')}
            className="p-2 -ml-2 flex items-center gap-1 text-white"
            aria-label="Back to home"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 text-center">
            <div className="text-sm uppercase tracking-wider">Sprouts</div>
            <div className="text-xs opacity-80">Staff Portal</div>
          </div>
          {/* Spacer to balance the back button */}
          <div className="w-9" />
        </header>

        {/* Screen content */}
        <main className="flex-1 flex flex-col">
          <Screen onNavigate={setStep} />
        </main>
      </div>
    </div>
  );
}
