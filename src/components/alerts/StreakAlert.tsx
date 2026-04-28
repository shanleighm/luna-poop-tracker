interface Props {
  streakDays: number
}

export default function StreakAlert({ streakDays }: Props) {
  if (streakDays < 3) return null

  const isUrgent = streakDays >= 5

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 text-sm font-medium ${
        isUrgent
          ? 'bg-red-100 text-red-800'
          : 'bg-orange-100 text-orange-800'
      }`}
    >
      <span className="text-xl">{isUrgent ? '🚨' : '⚠️'}</span>
      <span>
        Luna hasn't pooped in <strong>{streakDays} days</strong>
        {streakDays >= 3 && streakDays < 5 && ' — keep an eye on her!'}
        {isUrgent && ' — consider calling the vet!'}
      </span>
    </div>
  )
}
