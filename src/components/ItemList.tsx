import { Trash2, X } from 'lucide-react'
import type { PickerItem } from '../types'

interface ItemListProps {
  items: PickerItem[]
  onRemove: (id: string) => void
  onClear: () => void
}

export function ItemList({ items, onRemove, onClear }: ItemListProps) {
  return (
    <section aria-labelledby="item-list-title">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 id="item-list-title" className="font-bold text-stone-800">항목 <span className="ml-1 text-accent-600">{items.length}</span></h2>
        {items.length > 0 && (
          <button onClick={onClear} type="button" aria-label="등록 항목 전체 삭제" className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm text-stone-500 transition hover:bg-stone-100 hover:text-stone-800 focus:outline-none focus:ring-2 focus:ring-accent-500">
            <Trash2 size={15} aria-hidden="true" /> 전체 삭제
          </button>
        )}
      </div>
      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 px-4 py-8 text-center text-sm text-stone-500">아직 항목이 없어요. 무엇을 뽑아볼까요?</div>
      ) : (
        <ul className="grid max-h-56 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.id} className="flex min-w-0 items-center justify-between gap-2 rounded-xl bg-stone-50 px-3 py-2.5">
              <span className="min-w-0 truncate text-sm font-medium text-stone-700" title={item.name}>{item.name}</span>
              <button type="button" onClick={() => onRemove(item.id)} aria-label={`${item.name} 삭제`} className="shrink-0 rounded-lg p-1.5 text-stone-400 transition hover:bg-white hover:text-accent-600 focus:outline-none focus:ring-2 focus:ring-accent-500">
                <X size={17} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
