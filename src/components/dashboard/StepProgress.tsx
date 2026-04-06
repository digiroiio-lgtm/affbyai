interface Step {
  label: string
  description: string
  icon: string
}

const STEPS: Step[] = [
  { label: 'Keyword', description: 'Enter your niche keyword', icon: '🔍' },
  { label: 'Keywords', description: 'AI generates 100+ keywords', icon: '✨' },
  { label: 'Structure', description: 'Site architecture', icon: '🏗️' },
  { label: 'Content', description: 'AI writes all pages', icon: '📝' },
  { label: 'Preview', description: 'Review & deploy', icon: '🚀' },
]

interface StepProgressProps {
  currentStep: number
}

export default function StepProgress({ currentStep }: StepProgressProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between relative">
        {/* Progress line */}
        <div className="absolute left-0 right-0 top-5 h-0.5 bg-gray-200 z-0">
          <div
            className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-500"
            style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
          />
        </div>

        {STEPS.map((step, index) => {
          const stepNumber = index + 1
          const isCompleted = stepNumber < currentStep
          const isCurrent = stepNumber === currentStep

          return (
            <div key={stepNumber} className="flex flex-col items-center z-10">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all
                  ${isCompleted ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md' : ''}
                  ${isCurrent ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg ring-4 ring-purple-200' : ''}
                  ${!isCompleted && !isCurrent ? 'bg-white border-2 border-gray-300 text-gray-400' : ''}
                `}
              >
                {isCompleted ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <span>{step.icon}</span>
                )}
              </div>
              <div className="mt-2 text-center hidden sm:block">
                <p className={`text-xs font-semibold ${isCurrent ? 'text-purple-700' : isCompleted ? 'text-gray-700' : 'text-gray-400'}`}>
                  {step.label}
                </p>
                <p className="text-xs text-gray-400 mt-0.5 max-w-24 leading-tight">{step.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
