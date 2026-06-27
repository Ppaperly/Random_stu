import { FormEvent, useState } from 'react'
import { Plus } from 'lucide-react'

interface ItemInputProps {
  onAdd: (name: string) => boolean
}

export function ItemInput({ onAdd }: ItemInputProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) {
      setError('항목을 입력해 주세요.')
      return
    }
    if (!onAdd(trimmed)) {
      setError('이미 등록된 항목이에요.')
      return
    }
    setValue('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="item-input" className="sr-only">뽑기에 추가할 항목</label>
        <input
          id="item-input"
          value={value}
          onChange={(event) => { setValue(event.target.value); if (error) setError('') }}
          placeholder="예: 떡볶이"
          maxLength={60}
          aria-describedby={error ? 'item-error' : undefined}
          aria-invalid={Boolean(error)}
          className="min-w-0 flex-1 rounded-xl border border-stone-200 bg-white px-4 py-3 text-base outline-none transition placeholder:text-stone-400 focus:border-accent-500 focus:ring-4 focus:ring-accent-100"
        />
        <button type="submit" aria-label="항목 추가" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-stone-900 px-5 font-semibold text-white transition hover:bg-stone-700 focus:outline-none focus:ring-4 focus:ring-stone-200 active:scale-[0.98]">
          <Plus size={19} aria-hidden="true" /> 추가
        </button>
      </div>
      {error && <p id="item-error" role="alert" className="px-1 text-sm font-medium text-accent-700">{error}</p>}
    </form>
  )
}
