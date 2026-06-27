import { Dices, RotateCcw, Sparkles } from 'lucide-react'
import type { PickerItem } from '../types'

interface DrawPanelProps {
  items: PickerItem[]
  isDrawing: boolean
  displayName: string | null
  resultName: string | null
  onDraw: () => void
}

const confetti = [
  ['left-[12%]', 'top-5', 'rotate-12'], ['left-[25%]', 'top-12', '-rotate-12'],
  ['right-[14%]', 'top-7', 'rotate-45'], ['right-[27%]', 'top-16', '-rotate-45'],
  ['left-[18%]', 'bottom-8', 'rotate-45'], ['right-[19%]', 'bottom-10', 'rotate-12'],
]

export function DrawPanel({ items, isDrawing, displayName, resultName, onDraw }: DrawPanelProps) {
  const disabled = items.length < 2 || isDrawing

  return (
    <section aria-labelledby="draw-title" className="relative overflow-hidden rounded-2xl bg-accent-50 p-5 text-center sm:p-7">
      <h2 id="draw-title" className="sr-only">랜덤 뽑기</h2>
      {resultName && !isDrawing && confetti.map((classes, index) => (
        <span key={index} aria-hidden="true" className={`confetti absolute h-2.5 w-2.5 rounded-sm bg-accent-500 ${classes.join(' ')}`} style={{ animationDelay: `${index * 90}ms` }} />
      ))}
      <div aria-live="polite" aria-atomic="true" className="relative z-10 flex min-h-32 flex-col items-center justify-center">
        {isDrawing ? (
          <>
            <span className="mb-2 text-sm font-semibold text-accent-700">두구두구…</span>
            <p className="rolling max-w-full truncate text-2xl font-black text-stone-900 sm:text-3xl">{displayName}</p>
          </>
        ) : resultName ? (
          <>
            <span className="mb-2 inline-flex items-center gap-1 text-sm font-semibold text-accent-700"><Sparkles size={16} /> 오늘의 선택!</span>
            <p className="result-pop max-w-full break-words text-3xl font-black tracking-tight text-stone-900 sm:text-4xl">{resultName}</p>
          </>
        ) : (
          <>
            <Dices size={34} className="mb-3 text-accent-500" aria-hidden="true" />
            <p className="font-semibold text-stone-700">항목을 넣고 행운을 시험해 보세요</p>
            <p className="mt-1 text-sm text-stone-500">최소 2개가 필요해요</p>
          </>
        )}
      </div>
      <button type="button" onClick={onDraw} disabled={disabled} aria-label={resultName ? '다시 랜덤 뽑기' : '랜덤 뽑기 시작'} className="relative z-10 mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent-500 px-5 font-bold text-white shadow-sm transition hover:bg-accent-600 focus:outline-none focus:ring-4 focus:ring-accent-100 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500">
        {resultName ? <RotateCcw size={19} aria-hidden="true" /> : <Dices size={20} aria-hidden="true" />}
        {isDrawing ? '뽑는 중…' : resultName ? '다시 뽑기' : '랜덤 뽑기'}
      </button>
    </section>
  )
}
