interface Props {
  onNavigate: (step: number) => void;
}

const PIN = ['3', '8', '1', '5'];

export default function RetailerPinScreen({ onNavigate }: Props) {
  return (
    <>
      {/* Scrollable content */}
      <div className="pb-48 px-4 pt-8">
        <div className="flex flex-col items-center text-center">

          {/* Robot icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mb-5">
            🤖
          </div>

          <h2 className="text-xl font-medium text-gray-900 mb-2">Enter PIN on Robot</h2>
          <p className="text-sm text-gray-500 max-w-xs leading-relaxed mb-8">
            Find the keypad on the robot's cargo bay panel and enter the PIN below to unlock it for loading.
          </p>

          {/* PIN display */}
          <div className="flex gap-3 mb-4">
            {PIN.map((digit, i) => (
              <div
                key={i}
                className="w-16 h-20 bg-white border-2 border-green-500 rounded-xl flex items-center justify-center text-3xl font-bold text-gray-900 shadow-sm"
              >
                {digit}
              </div>
            ))}
          </div>

          {/* Expiry */}
          <p className="text-xs text-gray-400">
            PIN expires in{' '}
            <strong className="text-orange-500">4:59</strong>
          </p>
        </div>
      </div>

      {/* Fixed bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 px-4 py-4 space-y-2">
        <button
          onClick={() => onNavigate(3)}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-full text-sm transition-colors"
        >
          Done — Items loaded ✓
        </button>
        <button
          onClick={() => onNavigate(1)}
          className="w-full text-sm text-gray-500 hover:text-gray-700 py-2"
        >
          ← Back to arrival screen
        </button>
      </div>
    </>
  );
}
