interface Props {
  label: string
  value: number
  onChange: (value: number) => void
}

export default function CounterInput({ label, value, onChange }: Props) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium text-stone-700">{label}</span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(0, value - 1))}
          className="w-8 h-8 rounded-full bg-stone-100 text-stone-700 font-bold text-lg flex items-center justify-center hover:bg-stone-200 transition-colors disabled:opacity-30"
          disabled={value === 0}
        >
          −
        </button>
        <span className="w-6 text-center text-lg font-semibold text-stone-900">{value}</span>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold text-lg flex items-center justify-center hover:bg-indigo-200 transition-colors"
        >
          +
        </button>
      </div>
    </div>
  )
}
