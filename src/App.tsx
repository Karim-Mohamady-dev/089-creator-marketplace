import { useEffect, useMemo, useRef, useState } from 'react'
import { BookmarkSimple, EnvelopeSimple, MagnifyingGlass, Sparkle, Star, Users, X } from '@phosphor-icons/react'
import { LangProvider, LangSwitcher, useI18n } from './i18n'
import { creators, formatFollowers, type Category, type Creator } from './data'

const CATS: ('all' | Category)[] = ['all', 'tech', 'beauty', 'food', 'travel', 'fitness', 'gaming']

function Tagline() {
  const { t } = useI18n()
  const ref = useRef<HTMLParagraphElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); ob.disconnect() } }, { threshold: 0.3 })
    ob.observe(el)
    return () => ob.disconnect()
  }, [])
  const words = t('tagline').split(' ')
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center">
      <p ref={ref} className="heading-3" aria-label={t('tagline')}>
        {words.map((w, i) => (
          <span key={i} className="motion-base inline-block me-2" style={{ opacity: visible ? 1 : 0.3, transitionDelay: `${Math.min(i * 60, 600)}ms` }}>{w}</span>
        ))}
      </p>
    </section>
  )
}

function InquiryForm({ creator, onSent }: { creator: Creator; onSent: () => void }) {
  const { t } = useI18n()
  const [brand, setBrand] = useState('')
  const [email, setEmail] = useState('')
  const [budget, setBudget] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!brand.trim()) errs.brand = t('inquiry.errRequired')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = t('inquiry.errEmail')
    if (!budget || Number(budget) < 50) errs.budget = t('inquiry.errBudget')
    if (!message.trim()) errs.message = t('inquiry.errRequired')
    setErrors(errs)
    if (Object.keys(errs).length === 0) {
      try {
        const key = 'creatorlink-inquiries'
        const prev = JSON.parse(localStorage.getItem(key) || '[]') as unknown[]
        localStorage.setItem(key, JSON.stringify([...prev, { creator: creator.id, brand, email, budget, message, at: new Date().toISOString() }]))
      } catch { /* ignore */ }
      setSent(true)
      onSent()
    }
  }
  if (sent) return <p role="status" className="body-3 rounded-2xl bg-[#f0fdf4] p-4 text-[#15803d]">{t('inquiry.sent')}</p>
  return (
    <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
      <h3 className="heading-6">{t('inquiry.title')}</h3>
      {([
        { k: 'brand', v: brand, set: setBrand, type: 'text', label: t('inquiry.brand') },
        { k: 'email', v: email, set: setEmail, type: 'email', label: t('inquiry.email') },
        { k: 'budget', v: budget, set: setBudget, type: 'number', label: t('inquiry.budget') },
      ] as const).map((f) => (
        <label key={f.k} className="flex flex-col gap-2">
          <span className="title-4">{f.label}</span>
          <input type={f.type} value={f.v} onChange={(e) => f.set(e.target.value)}
            className="body-3 w-full rounded-xl border border-line bg-white px-4 py-2" />
          {errors[f.k] && <span role="alert" className="caption-2 text-[#b91c1c]">{errors[f.k]}</span>}
        </label>
      ))}
      <label className="flex flex-col gap-2">
        <span className="title-4">{t('inquiry.message')}</span>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4}
          className="body-3 w-full rounded-xl border border-line bg-white px-4 py-2" />
        {errors.message && <span role="alert" className="caption-2 text-[#b91c1c]">{errors.message}</span>}
      </label>
      <button type="submit" className="button-md motion-hover rounded-xl bg-accent px-3 py-2 text-white active:scale-[0.98]">{t('inquiry.send')}</button>
    </form>
  )
}

function CreatorCard({ c, saved, onToggleSave, onOpen }: { c: Creator; saved: boolean; onToggleSave: () => void; onOpen: () => void }) {
  const { t, lang } = useI18n()
  return (
    <article className="motion-hover flex flex-col gap-4 rounded-2xl border border-line bg-white p-4 hover:shadow-lg">
      <div className="flex items-start gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-2xl font-semibold text-white" style={{ backgroundColor: c.color }} aria-hidden="true">
          {c.name.split(' ').map((w) => w[0]).join('')}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="title-1 truncate">{c.name}</h3>
          <p className="caption-2 text-neutral-500">{c.handle}</p>
          <span className="caption-4 mt-2 inline-block rounded-full bg-accent-soft px-3 py-1 text-accent">{t(`categories.${c.category}`)}</span>
        </div>
        <button type="button" onClick={onToggleSave} aria-pressed={saved} aria-label={t('creator.save')}
          className="rounded-full border border-line p-2 motion-hover hover:bg-surface active:scale-[0.98]">
          <BookmarkSimple size={20} weight={saved ? 'fill' : 'regular'} className={saved ? 'text-accent' : ''} />
        </button>
      </div>
      <p className="body-6 text-neutral-600">{lang === 'ar' ? c.bioAr : c.bioEn}</p>
      <div className="flex flex-wrap gap-2">
        {c.topics.map((tp) => <span key={tp} className="caption-5 rounded-full bg-surface px-3 py-1">{tp}</span>)}
      </div>
      <div className="flex items-center gap-4 caption-2 text-neutral-600">
        <span className="flex items-center gap-1"><Users size={16} /> {formatFollowers(c.followers, lang)} {t('creator.followers')}</span>
        <span className="flex items-center gap-1"><Star size={16} weight="fill" className="text-amber-500" /> {c.engagement}%</span>
      </div>
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-4">
        <p className="body-5">{t('creator.rateFrom')} <span className="font-semibold">${c.rate}</span> {t('creator.perPost')}</p>
        <button type="button" onClick={onOpen} className="button-sm motion-hover rounded-xl bg-ink px-3 py-2 text-white active:scale-[0.98]">{t('creator.inquire')}</button>
      </div>
    </article>
  )
}

function DetailModal({ c, onClose, saved, onToggleSave }: { c: Creator; onClose: () => void; saved: boolean; onToggleSave: () => void }) {
  const { t, lang } = useI18n()
  const [inquirySent, setInquirySent] = useState(false)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center" role="dialog" aria-modal="true" aria-label={c.name} onClick={onClose}>
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-semibold text-white" style={{ backgroundColor: c.color }} aria-hidden="true">{c.name.split(' ').map((w) => w[0]).join('')}</div>
            <div>
              <h2 className="heading-6">{c.name}</h2>
              <p className="caption-2 text-neutral-500">{c.handle} · {t(`categories.${c.category}`)}</p>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label={t('common.close')} className="rounded-full border border-line p-2"><X size={18} /></button>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-surface p-4"><p className="caption-4 text-neutral-500">{t('creator.followers')}</p><p className="title-1 mt-1">{formatFollowers(c.followers, lang)}</p></div>
          <div className="rounded-2xl bg-surface p-4"><p className="caption-4 text-neutral-500">{t('creator.engagement')}</p><p className="title-1 mt-1">{c.engagement}%</p></div>
          <div className="rounded-2xl bg-surface p-4"><p className="caption-4 text-neutral-500">{t('creator.rateFrom')}</p><p className="title-1 mt-1">${c.rate}</p></div>
        </div>
        <h3 className="title-2 mt-6">{t('creator.about')}</h3>
        <p className="body-3 mt-2 text-neutral-600">{lang === 'ar' ? c.bioAr : c.bioEn}</p>
        <h3 className="title-2 mt-6">{t('creator.recentWork')}</h3>
        <ul className="mt-2 flex flex-col gap-2">
          {(lang === 'ar' ? c.workAr : c.workEn).map((w) => (
            <li key={w} className="body-3 flex items-center gap-2 rounded-xl border border-line p-3"><Sparkle size={18} className="shrink-0 text-accent" />{w}</li>
          ))}
        </ul>
        <p className="caption-2 mt-4 text-neutral-500">{t('creator.platforms')}: {c.platforms.join(' · ')}</p>
        <div className="mt-6 flex gap-2">
          <button type="button" onClick={onToggleSave} className="button-sm motion-hover rounded-xl border border-line px-3 py-2 active:scale-[0.98]">{saved ? t('creator.saved') : t('creator.save')}</button>
        </div>
        <div className="mt-6 border-t border-line pt-6">
          <InquiryForm creator={c} onSent={() => setInquirySent(true)} />
          {inquirySent && <p className="caption-2 mt-2 text-neutral-500">{t('common.demo')}</p>}
        </div>
      </div>
    </div>
  )
}

function AppInner() {
  const { t } = useI18n()
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState<'all' | Category>('all')
  const [sort, setSort] = useState<'followers' | 'rate' | 'name'>('followers')
  const [showSaved, setShowSaved] = useState(false)
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('creatorlink-saved') || '[]') as string[] } catch { return [] }
  })
  const [selected, setSelected] = useState<Creator | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => { const id = setTimeout(() => setLoading(false), 500); return () => clearTimeout(id) }, [])
  useEffect(() => { try { localStorage.setItem('creatorlink-saved', JSON.stringify(savedIds)) } catch { /* ignore */ } }, [savedIds])

  const filtered = useMemo(() => {
    let list = creators.filter((c) => (cat === 'all' || c.category === cat)
      && (!showSaved || savedIds.includes(c.id))
      && (!query.trim() || c.name.toLowerCase().includes(query.toLowerCase()) || c.handle.toLowerCase().includes(query.toLowerCase()) || c.topics.some((tp) => tp.toLowerCase().includes(query.toLowerCase()))))
    if (sort === 'followers') list = [...list].sort((a, b) => b.followers - a.followers)
    if (sort === 'rate') list = [...list].sort((a, b) => a.rate - b.rate)
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [query, cat, sort, showSaved, savedIds])

  const toggleSave = (id: string) => setSavedIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])

  return (
    <div className="min-h-screen bg-white text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4">Skip to content</a>
      <header className="sticky top-4 z-40 mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-white/90 px-4 py-2 shadow-sm backdrop-blur">
        <a href="#" className="title-1 font-semibold text-accent">{t('app.name')}</a>
        <nav className="hidden items-center gap-4 md:flex" aria-label="Main">
          <a href="#creators" className="title-4">{t('nav.creators')}</a>
          <a href="#how" className="title-4">{t('nav.how')}</a>
          <a href="#campaigns" className="title-4">{t('nav.campaigns')}</a>
          <a href="#faq" className="title-4">{t('nav.faq')}</a>
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setShowSaved((v) => !v)} aria-pressed={showSaved} className={`button-sm motion-hover rounded-full border px-3 py-2 ${showSaved ? 'border-accent bg-accent-soft text-accent' : 'border-line'}`}>
            {t('nav.saved')} ({savedIds.length})
          </button>
          <LangSwitcher />
        </div>
      </header>

      <main id="main">
        <section className="mx-auto max-w-3xl px-4 pt-16 pb-8 text-center sm:pt-24">
          <p className="caption-4 rounded-full bg-accent-soft px-3 py-1 text-accent inline-block">{t('hero.proof')}</p>
          <h1 className="heading-1 hero-gradient-light mx-auto mt-6 max-w-[680px]">{t('hero.title')}</h1>
          <p className="body-3 mx-auto mt-6 max-w-[680px] text-neutral-600">{t('hero.subtitle')}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#creators" className="button-md motion-hover rounded-xl bg-accent px-3 py-2 text-white active:scale-[0.98]">{t('hero.cta')}</a>
            <a href="#how" className="button-md motion-hover rounded-xl border border-line px-3 py-2 active:scale-[0.98]">{t('hero.ctaSecondary')}</a>
          </div>
        </section>

        <Tagline />

        <section id="creators" className="mx-auto max-w-6xl px-4 pb-16">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2 sm:flex-row">
              <label className="relative flex-1">
                <span className="sr-only">{t('search.placeholder')}</span>
                <MagnifyingGlass size={20} className="absolute top-3 start-3 text-neutral-400" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('search.placeholder')}
                  className="body-3 w-full rounded-xl border border-line bg-white py-2 pe-4 ps-10" />
              </label>
              <select value={cat} onChange={(e) => setCat(e.target.value as 'all' | Category)} aria-label={t('search.category')} className="body-3 rounded-xl border border-line bg-white px-4 py-2">
                {CATS.map((c) => <option key={c} value={c}>{c === 'all' ? t('search.category') : t(`categories.${c}`)}</option>)}
              </select>
              <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label={t('search.sort')} className="body-3 rounded-xl border border-line bg-white px-4 py-2">
                <option value="followers">{t('search.sortFollowers')}</option>
                <option value="rate">{t('search.sortRate')}</option>
                <option value="name">{t('search.sortName')}</option>
              </select>
            </div>
            <p className="caption-2 text-neutral-500">{filtered.length} {t('search.results')}</p>
          </div>

          {loading ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
              {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="h-64 animate-pulse rounded-2xl bg-surface" />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-line bg-surface p-8 text-center">
              <p className="title-1">{t('search.noResults')}</p>
              <p className="body-3 mt-2 text-neutral-600">{t('search.noResultsHint')}</p>
              <button type="button" onClick={() => { setQuery(''); setCat('all'); setShowSaved(false) }} className="button-sm motion-hover mt-4 rounded-xl bg-ink px-3 py-2 text-white">{t('search.clear')}</button>
            </div>
          ) : (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((c) => (
                <CreatorCard key={c.id} c={c} saved={savedIds.includes(c.id)} onToggleSave={() => toggleSave(c.id)} onOpen={() => setSelected(c)} />
              ))}
            </div>
          )}
        </section>

        <section id="how" className="bg-surface py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="heading-3 text-center">{t('how.title')}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {(['s1', 's2', 's3'] as const).map((s, i) => (
                <article key={s} className="rounded-2xl border border-line bg-white p-6">
                  <p className="heading-5 text-accent">{i + 1}</p>
                  <h3 className="title-1 mt-4">{t(`how.${s}t`)}</h3>
                  <p className="body-3 mt-2 text-neutral-600">{t(`how.${s}d`)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="campaigns" className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="heading-3 text-center">{t('campaigns.title')}</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {(['c1', 'c2', 'c3'] as const).map((c) => (
              <article key={c} className="rounded-2xl bg-ink p-6 text-white">
                <h3 className="title-1">{t(`campaigns.${c}t`)}</h3>
                <p className="body-3 mt-2 text-neutral-300">{t(`campaigns.${c}d`)}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-3xl px-4 pb-16">
          <h2 className="heading-3 text-center">{t('faq.title')}</h2>
          <div className="mt-8 flex flex-col gap-4">
            {(['q1', 'q2', 'q3'] as const).map((q, i) => (
              <details key={q} className="rounded-2xl border border-line p-4">
                <summary className="title-3 cursor-pointer">{t(`faq.${q}`)}</summary>
                <p className="body-3 mt-2 text-neutral-600">{t(`faq.a${i + 1}`)}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center sm:flex-row sm:justify-between">
          <p className="caption-2 text-neutral-500">{t('footer.note')}</p>
          <div className="flex gap-4">
            <a href="#" className="caption-2 flex items-center gap-1"><EnvelopeSimple size={14} /> {t('footer.privacy')}</a>
            <a href="#" className="caption-2">{t('footer.terms')}</a>
          </div>
        </div>
      </footer>

      {selected && <DetailModal c={selected} onClose={() => setSelected(null)} saved={savedIds.includes(selected.id)} onToggleSave={() => toggleSave(selected.id)} />}
    </div>
  )
}

export default function App() {
  return <LangProvider storageKey="creatorlink-lang"><AppInner /></LangProvider>
}
