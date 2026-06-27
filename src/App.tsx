import { useEffect, useRef, useState } from 'react'
import { Clover } from 'lucide-react'
import { DrawHistory } from './components/DrawHistory'
import { DrawPanel } from './components/DrawPanel'
import { ItemInput } from './components/ItemInput'
import { ItemList } from './components/ItemList'
import { useLocalStorage } from './hooks/useLocalStorage'
import type { DrawRecord, PickerItem } from './types'

const ITEMS_KEY = 'today-random-picker:items'
const HISTORY_KEY = 'today-random-picker:history'

export default function App() {
  const [items, setItems] = useLocalStorage<PickerItem[]>(ITEMS_KEY, [])
  const [history, setHistory] = useLocalStorage<DrawRecord[]>(HISTORY_KEY, [])
  const [isDrawing, setIsDrawing] = useState(false)
  const [displayName, setDisplayName] = useState<string | null>(null)
  const [resultName, setResultName] = useState<string | null>(null)
  const timersRef = useRef<number[]>([])

  useEffect(() => () => timersRef.current.forEach(window.clearTimeout), [])

  const addItem = (name: string) => {
    if (items.some((item) => item.name.toLocaleLowerCase() === name.toLocaleLowerCase())) return false
    setItems((current) => [...current, { id: crypto.randomUUID(), name }])
    return true
  }

  const removeItem = (id: string) => {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  const clearItems = () => {
    if (window.confirm('등록된 항목을 모두 삭제할까요?')) {
      setItems([])
      setResultName(null)
      setDisplayName(null)
    }
  }

  const draw = () => {
    if (items.length < 2 || isDrawing) return
    setIsDrawing(true)
    setResultName(null)
    timersRef.current.forEach(window.clearTimeout)
    timersRef.current = []

    const duration = 1800
    const step = 90
    for (let elapsed = 0; elapsed < duration; elapsed += step) {
      const timer = window.setTimeout(() => {
        setDisplayName(items[Math.floor(Math.random() * items.length)].name)
      }, elapsed)
      timersRef.current.push(timer)
    }

    const finishTimer = window.setTimeout(() => {
      const winner = items[Math.floor(Math.random() * items.length)]
      setDisplayName(winner.name)
      setResultName(winner.name)
      setHistory((current) => [{
        id: crypto.randomUUID(), itemName: winner.name, drawnAt: new Date().toISOString(),
      }, ...current].slice(0, 10))
      setIsDrawing(false)
    }, duration)
    timersRef.current.push(finishTimer)
  }

  return (
    <main className="min-h-screen px-4 py-10 text-stone-900 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <header className="mb-7 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-500 text-white shadow-sm"><Clover size={25} aria-hidden="true" /></div>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">오늘의 랜덤 뽑기</h1>
          <p className="mt-2 text-sm text-stone-500 sm:text-base">고민은 잠시 내려놓고, 오늘의 선택을 가볍게 뽑아보세요.</p>
        </header>

        <div className="rounded-3xl border border-white/80 bg-white p-4 shadow-card sm:p-7">
          <div className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-6">
              <ItemInput onAdd={addItem} />
              <ItemList items={items} onRemove={removeItem} onClear={clearItems} />
            </div>
            <DrawPanel items={items} isDrawing={isDrawing} displayName={displayName} resultName={resultName} onDraw={draw} />
          </div>
          <div className="my-7 h-px bg-stone-100" />
          <DrawHistory history={history} onClear={() => setHistory([])} />
        </div>
        <p className="mt-5 text-center text-xs text-stone-400">입력한 항목과 기록은 이 브라우저에만 안전하게 저장돼요.</p>
      </div>
    </main>
  )
}
