import { HiMicrophone } from 'react-icons/hi'

export default function SpeechIndicator({ isListening, transcript }) {
  return (
    <div className="flex flex-col items-center space-y-3">
      <div
        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
          isListening
            ? 'bg-red-500/20 border-2 border-red-400 animate-pulse'
            : 'bg-dark-700 border-2 border-dark-600'
        }`}
      >
        <HiMicrophone
          className={`w-7 h-7 ${
            isListening ? 'text-red-400' : 'text-dark-400'
          }`}
        />
      </div>
      {isListening && (
        <div className="flex items-center space-x-1">
          <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      )}
      <p className="text-xs text-dark-400">
        {isListening ? 'Listening...' : 'Microphone off'}
      </p>
      {transcript && (
        <div className="w-full max-w-md p-3 bg-dark-800 rounded-xl border border-dark-700">
          <p className="text-sm text-dark-200 italic">&ldquo;{transcript}&rdquo;</p>
        </div>
      )}
    </div>
  )
}
