import { TAGS, type Tag } from '../../types'

const TAG_STYLES: Record<Tag, string> = {
  normal: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  diarrhea: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  constipation: 'bg-orange-100 text-orange-800 border-orange-300',
  'pain while pooping': 'bg-red-100 text-red-800 border-red-300',
  'blood in stool': 'bg-red-200 text-red-900 border-red-400',
  mucus: 'bg-purple-100 text-purple-800 border-purple-300',
  straining: 'bg-amber-100 text-amber-800 border-amber-300',
  incomplete: 'bg-sky-100 text-sky-800 border-sky-300',
  'vomiting nearby': 'bg-pink-100 text-pink-800 border-pink-300',
}

interface Props {
  selected: Tag[]
  onChange: (tags: Tag[]) => void
}

export default function TagSelector({ selected, onChange }: Props) {
  function toggle(tag: Tag) {
    if (selected.includes(tag)) {
      onChange(selected.filter((t) => t !== tag))
    } else {
      onChange([...selected, tag])
    }
  }

  return (
    <div>
      <p className="text-sm font-medium text-stone-700 mb-2">Tags</p>
      <div className="flex flex-wrap gap-2">
        {TAGS.map((tag) => {
          const active = selected.includes(tag)
          return (
            <button
              key={tag}
              type="button"
              onClick={() => toggle(tag)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                active
                  ? `${TAG_STYLES[tag]} border-current opacity-100 shadow-sm`
                  : 'bg-stone-50 text-stone-500 border-stone-200 hover:border-stone-300'
              }`}
            >
              {tag}
            </button>
          )
        })}
      </div>
    </div>
  )
}
