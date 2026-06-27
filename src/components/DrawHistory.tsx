import { Clock3, Trash2 } from 'lucide-react'
import type { DrawRecord } from '../types'

interface DrawHistoryProps {
  history: DrawRecord[]
  onClear: () => void
}

function formatTime(isoDate: string) {
  return new Intl.DateTimeFormat('ko-KR', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  }).format(new Date(isoDate))
}

export function DrawHistory({ history, onClear }: DrawHistoryProps) {
  return (
    <section aria-labelledby="history-title">
      <div className="mb-3 flex items-center justify-between">
        <h2 id="history-title" className="font-bold text-stone-800">최근 기록</h2>
        {history.length > 0 && (
          <button type="button" onClick={onClear} aria-label="뽑기 기록 전체 삭제" className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm text-stone-500 transition hover:bg-stone-100 hover:text-stone-800 focus:outline-none focus:ring-2 focus:ring-accent-500">
            <Trash2 size={15} aria-hidden="true" /> 기록 삭제
          </button>
        )}
      </div>
      {history.length === 0 ? (
        <p className="rounded-xl bg-stone-50 px-4 py-5 text-center text-sm text-stone-500">뽑기 결과가 여기에 차곡차곡 쌓여요.</p>
      ) : (
        <ol className="space-y-2">
          {history.map((record, index) => (
            <li key={record.id} className="flex items-center gap-3 rounded-xl border border-stone-100 px-3 py-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-50 text-xs font-bold text-accent-700">{index + 1}</span>
              <span className="min-w-0 flex-1 truncate text-sm font-semibold text-stone-700" title={record.itemName}>{record.itemName}</span>
              <time dateTime={record.drawnAt} className="inline-flex shrink-0 items-center gap-1 text-xs text-stone-400"><Clock3 size={13} aria-hidden="true" />{formatTime(record.drawnAt)}</time>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
