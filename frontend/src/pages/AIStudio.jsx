import { useState, useRef } from 'react'
import {
  Bot, Send, Sparkles, Search, FileText, MessageSquareText,
  ThumbsUp, Loader2, BrainCircuit, TrendingUp, Users,
  ShoppingCart, IndianRupee, CheckCircle2, Copy, Database,
  ArrowUpRight, Zap, Activity, BarChart3, RefreshCw
} from 'lucide-react'
import api from '../services/api'

function SectionHeader({ icon: Icon, title, subtitle, color = 'indigo' }) {
  const colors = {
    indigo: 'bg-indigo-50 text-indigo-600',
    violet: 'bg-violet-50 text-violet-600',
    blue: 'bg-blue-50 text-blue-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600'
  }
  return (
    <div className="mb-6 flex items-start gap-3">
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${colors[color]}`}>
        <Icon size={21} />
      </div>
      <div className="min-w-0">
        <h2 className="text-base font-bold tracking-tight text-slate-900">{title}</h2>
        <p className="mt-1 text-sm leading-5 text-slate-500">{subtitle}</p>
      </div>
    </div>
  )
}

function Panel({ children, className = '' }) {
  return (
    <section className={`min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6 ${className}`}>
      {children}
    </section>
  )
}

function ActionButton({ children, loading, disabled, onClick, type = 'button', variant = 'primary' }) {
  const styles = variant === 'primary'
    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200 hover:bg-indigo-700'
    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-50 ${styles}`}
    >
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  )
}

function FormattedText({ value }) {
  if (!value) return null
  const lines = String(value).split('\n')
  const elements = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i].trim()
    if (!line) {
      i++
      continue
    }

    if (line.startsWith('|') && line.endsWith('|')) {
      const tableLines = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        const cells = lines[i].trim().split('|').slice(1, -1).map(cell => cell.trim())
        const separator = cells.every(cell => /^:?-+:?$/.test(cell))
        if (!separator) tableLines.push(cells)
        i++
      }
      if (tableLines.length > 0) {
        const headers = tableLines[0]
        const rows = tableLines.slice(1)
        elements.push(
          <div key={`table-${i}`} className="my-4 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[400px] text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  {headers.map((cell, index) => (
                    <th key={index} className="px-4 py-3 font-semibold text-slate-700">{cell.replace(/\*\*/g, '')}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="hover:bg-slate-50/70">
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-4 py-3 leading-5 text-slate-600">
                        {cell.replace(/\*\*/g, '')}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      }
      continue
    }

    if (/^#{1,3}\s/.test(line) || /^\*\*.*\*\*$/.test(line)) {
      const heading = line.replace(/^#{1,3}\s/, '').replace(/\*\*/g, '')
      elements.push(
        <h3 key={i} className="mb-2 mt-5 text-sm font-bold text-slate-900 first:mt-0">
          {heading}
        </h3>
      )
      i++
      continue
    }

    if (/^[-\*]\s/.test(line)) {
      const items = []
      while (i < lines.length && /^[-\*]\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-\*]\s/, ''))
        i++
      }
      elements.push(
        <ul key={`list-${i}`} className="my-3 space-y-2">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-2 text-sm leading-6 text-slate-600">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
              <span>{item.replace(/\*\*/g, '')}</span>
            </li>
          ))}
        </ul>
      )
      continue
    }

    elements.push(
      <p key={i} className="mb-2 text-sm leading-6 text-slate-600">
        {line.replace(/\*\*/g, '')}
      </p>
    )
    i++
  }
  return <div>{elements}</div>
}

function DataPreview({ data }) {
  if (!data) return null
  const records = Array.isArray(data) ? data : [data]
  if (!records.length) {
    return <p className="py-4 text-center text-sm text-slate-500">No matching records found.</p>
  }
  const columns = [...new Set(records.flatMap(item =>
    item && typeof item === 'object' ? Object.keys(item) : []
  ))]
  if (!columns.length) {
    return <pre className="overflow-x-auto rounded-xl bg-slate-50 p-4 text-xs text-slate-600">{JSON.stringify(data, null, 2)}</pre>
  }
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full min-w-[400px] text-left text-xs">
        <thead className="bg-slate-50">
          <tr>
            {columns.map(column => (
              <th key={column} className="px-4 py-3 font-semibold capitalize text-slate-600">
                {column.replaceAll('_', ' ')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {records.map((record, index) => (
            <tr key={index}>
              {columns.map(column => (
                <td key={column} className="px-4 py-3 text-slate-600">
                  {String(record?.[column] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function MetricCard({ icon: Icon, label, value, color = 'indigo' }) {
  const colors = {
    indigo: 'bg-indigo-50 text-indigo-600',
    blue: 'bg-blue-50 text-blue-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
    violet: 'bg-violet-50 text-violet-600'
  }
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
      <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${colors[color]}`}>
        <Icon size={18} />
      </div>
      <p className="text-xs font-medium capitalize text-slate-500">{label.replaceAll('_', ' ')}</p>
      <p className="mt-1 break-words text-xl font-bold tracking-tight text-slate-900">
        {value ?? '—'}
      </p>
    </div>
  )
}

export default function AIStudio() {
  const [question, setQuestion] = useState('')
  const [chat, setChat] = useState([])
  const [chatBusy, setChatBusy] = useState(false)
  const [chatError, setChatError] = useState('')

  const [search, setSearch] = useState('')
  const [searchResult, setSearchResult] = useState(null)
  const [searchBusy, setSearchBusy] = useState(false)

  const [insights, setInsights] = useState(null)
  const [insightBusy, setInsightBusy] = useState(false)

  const [report, setReport] = useState('')
  const [reportBusy, setReportBusy] = useState(false)

  const [review, setReview] = useState('')
  const [customer, setCustomer] = useState('')
  const [sentiment, setSentiment] = useState(null)
  const [sentimentBusy, setSentimentBusy] = useState(false)

  const [errors, setErrors] = useState({})

  // Refs for scrolling to each AI Studio feature section.
  const chatSectionRef = useRef(null)
  const insightsSectionRef = useRef(null)
  const searchSectionRef = useRef(null)
  const reportsSectionRef = useRef(null)

  const scrollToSection = (sectionRef) => {
    sectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }

  const errorMessage = (e) =>
    e.response?.data?.detail || e.message || 'Something went wrong. Please try again.'

  async function sendChat(e) {
    e.preventDefault()
    if (!question.trim()) return

    const text = question.trim()
    setChat(items => [...items, { role: 'user', text }])
    setQuestion('')
    setChatBusy(true)
    setChatError('')

    try {
      const { data } = await api.post('/api/ai/chat', { message: text })
      setChat(items => [...items, {
        role: 'assistant',
        text: data.answer,
        data: data.data,
        tool: data.tool
      }])
    } catch (e) {
      setChatError(errorMessage(e))
    } finally {
      setChatBusy(false)
    }
  }

  async function runSearch(e) {
    e.preventDefault()
    if (!search.trim()) return

    setSearchBusy(true)
    setErrors(v => ({ ...v, search: '' }))
    setSearchResult(null)

    try {
      const { data } = await api.post('/api/ai/search', { query: search })
      setSearchResult(data)
    } catch (e) {
      setErrors(v => ({ ...v, search: errorMessage(e) }))
    } finally {
      setSearchBusy(false)
    }
  }

  async function loadInsights() {
    setInsightBusy(true)
    setErrors(v => ({ ...v, insights: '' }))

    try {
      const { data } = await api.get('/api/ai/insights')
      setInsights(data)
    } catch (e) {
      setErrors(v => ({ ...v, insights: errorMessage(e) }))
    } finally {
      setInsightBusy(false)
    }
  }

  async function createReport() {
    setReportBusy(true)
    setErrors(v => ({ ...v, report: '' }))

    try {
      const { data } = await api.get('/api/ai/report')
      setReport(data.report)
    } catch (e) {
      setErrors(v => ({ ...v, report: errorMessage(e) }))
    } finally {
      setReportBusy(false)
    }
  }

  async function analyzeReview(e) {
    e.preventDefault()
    if (review.trim().length < 3) return

    setSentimentBusy(true)
    setErrors(v => ({ ...v, sentiment: '' }))
    setSentiment(null)

    try {
      const { data } = await api.post('/api/ai/sentiment', {
        review_text: review,
        customer_name: customer || null
      })
      setSentiment(data)
      setReview('')
      setCustomer('')
    } catch (e) {
      setErrors(v => ({ ...v, sentiment: errorMessage(e) }))
    } finally {
      setSentimentBusy(false)
    }
  }

  const examples = [
    'How many completed orders do we have?',
    'Show pending orders for laptops',
    'What is our total revenue?'
  ]

  const metricIcons = [Users, ShoppingCart, IndianRupee, CheckCircle2, Activity, MessageSquareText]
  const metricColors = ['indigo', 'blue', 'emerald', 'violet', 'amber', 'blue']

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-7 pb-8">

      {/* PAGE HEADER */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 p-6 text-white shadow-lg shadow-indigo-100 sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
              <Sparkles size={14} /> AI POWERED WORKSPACE
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">AI Studio</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100">
              Your intelligent business assistant. Explore data, discover insights and generate reports using AI.
            </p>
          </div>
          <div className="hidden h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/10 sm:flex">
            <BrainCircuit size={44} />
          </div>
        </div>
        <div className="pointer-events-none absolute -right-8 -top-16 h-56 w-56 rounded-full border-[30px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-24 right-36 h-48 w-48 rounded-full bg-white/5" />
      </div>

      {/* QUICK FEATURE SUMMARY */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { icon: Bot, label: 'AI Assistant', detail: 'Ask questions', target: chatSectionRef },
          { icon: BarChart3, label: 'Business Insights', detail: 'Discover trends', target: insightsSectionRef },
          { icon: Database, label: 'Data Search', detail: 'Find records', target: searchSectionRef },
          { icon: FileText, label: 'AI Reports', detail: 'Generate reports', target: reportsSectionRef }
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => scrollToSection(item.target)}
            className="group flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-indigo-100"
            aria-label={`Go to ${item.label}`}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-100">
              <item.icon size={19} />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800">{item.label}</p>
              <p className="mt-0.5 text-xs text-slate-500">{item.detail}</p>
            </div>
          </button>
        ))}
      </div>

      {/* AI CHAT - FULL WIDTH */}
      <div ref={chatSectionRef} id="ai-chat-assistant" className="scroll-mt-6">
      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionHeader
            icon={Bot}
            title="AI Chat Assistant"
            subtitle="Ask questions about your users, orders, revenue and products."
          />
          <span className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> AI Assistant
          </span>
        </div>

        <div className="flex min-h-[260px] max-h-[440px] flex-col gap-4 overflow-y-auto rounded-xl border border-slate-100 bg-slate-50/80 p-4 sm:p-5">
          {chat.length === 0 && (
            <div className="m-auto max-w-lg py-5 text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                <Sparkles size={27} />
              </div>
              <h3 className="font-semibold text-slate-800">How can I help you today?</h3>
              <p className="mt-1 text-sm text-slate-500">Ask a question about your business data to get started.</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {examples.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => setQuestion(example)}
                    className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          )}

          {chat.map((m, i) => (
            <div key={i} className={`max-w-[90%] sm:max-w-[80%] ${m.role === 'user' ? 'ml-auto' : 'mr-auto'}`}>
              <div className={`rounded-2xl p-4 shadow-sm ${
                m.role === 'user'
                  ? 'rounded-br-sm bg-indigo-600 text-white'
                  : 'rounded-bl-sm border border-slate-200 bg-white text-slate-700'
              }`}>
                <p className={`mb-2 text-xs font-bold ${m.role === 'user' ? 'text-indigo-100' : 'text-indigo-600'}`}>
                  {m.role === 'user' ? 'YOU' : `AI ASSISTANT${m.tool ? ` · ${m.tool}` : ''}`}
                </p>
                <p className="whitespace-pre-wrap text-sm leading-6">{m.text}</p>
                {m.data && (
                  <details className="mt-3 border-t border-slate-200/70 pt-3">
                    <summary className="cursor-pointer text-xs font-semibold text-indigo-600">
                      View database results
                    </summary>
                    <div className="mt-3">
                      <DataPreview data={m.data} />
                    </div>
                  </details>
                )}
              </div>
            </div>
          ))}

          {chatBusy && (
            <div className="mr-auto flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
              <Loader2 size={16} className="animate-spin text-indigo-600" />
              AI is thinking...
            </div>
          )}
        </div>

        {chatError && <p className="mt-3 text-sm text-rose-600">{chatError}</p>}

        <form onSubmit={sendChat} className="mt-4 flex gap-2">
          <input
            value={question}
            onChange={e => setQuestion(e.target.value)}
            placeholder="Ask anything about your business data..."
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
          />
          <button
            disabled={chatBusy || !question.trim()}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send size={19} />
          </button>
        </form>
        <p className="mt-2 text-xs text-slate-400">AI responses may need verification against your original business records.</p>
      </Panel>
      </div>

      {/* BUSINESS INSIGHTS */}
      <div ref={insightsSectionRef} id="business-insights" className="scroll-mt-6">
      <Panel>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <SectionHeader
            icon={BrainCircuit}
            title="Business Insights"
            subtitle="AI analysis of current dashboard metrics and product performance."
            color="violet"
          />
          <ActionButton loading={insightBusy} onClick={loadInsights}>
            <Sparkles size={16} /> {insightBusy ? 'Analyzing...' : 'Generate insights'}
          </ActionButton>
        </div>

        <ErrorText value={errors.insights} />

        {!insights && !insightBusy && (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-5 py-10 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <TrendingUp size={23} />
            </div>
            <p className="text-sm font-semibold text-slate-700">Your business insights are waiting</p>
            <p className="mt-1 text-xs text-slate-500">Generate an AI analysis to understand your business performance.</p>
          </div>
        )}

        {insights && (
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Activity size={15} /> Business performance overview
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {Object.entries(insights.metrics || {}).map(([key, value], index) => {
                const Icon = metricIcons[index % metricIcons.length]
                const displayValue = typeof value === 'number' && key.toLowerCase().includes('revenue')
                  ? `₹${value.toLocaleString('en-IN')}`
                  : value
                return (
                  <MetricCard
                    key={key}
                    icon={Icon}
                    label={key}
                    value={displayValue}
                    color={metricColors[index % metricColors.length]}
                  />
                )
              })}
            </div>

            {insights.insights && (
              <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-5">
                <div className="mb-4 flex items-center gap-2">
                  <Sparkles size={18} className="text-indigo-600" />
                  <h3 className="font-bold text-slate-800">AI Business Analysis</h3>
                </div>
                <FormattedText value={insights.insights} />
              </div>
            )}

            <button onClick={loadInsights} disabled={insightBusy} className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800">
              <RefreshCw size={15} /> Refresh insights
            </button>
          </div>
        )}
      </Panel>
      </div>

      {/* SEARCH AND REPORT */}
      <div className="grid gap-5 xl:grid-cols-2">

        {/* NATURAL LANGUAGE SEARCH */}
        <div ref={searchSectionRef} id="natural-language-search" className="scroll-mt-6">
        <Panel>
          <SectionHeader
            icon={Search}
            title="Natural Language Data Search"
            subtitle="Describe the records you want; AI selects a safe, predefined query."
            color="blue"
          />

          <form onSubmit={runSearch} className="space-y-3">
            <label className="text-xs font-semibold text-slate-600">What data are you looking for?</label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="e.g. Find pending orders for laptops"
                className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
              />
              <ActionButton type="submit" loading={searchBusy} disabled={!search.trim()}>
                <Search size={16} /> Search
              </ActionButton>
            </div>
          </form>

          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold text-slate-400">TRY AN EXAMPLE</p>
            <button
              onClick={() => setSearch('Show pending orders')}
              className="mr-2 mb-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 hover:border-indigo-200 hover:text-indigo-600"
            >
              Pending orders
            </button>
            <button
              onClick={() => setSearch('Find customers')}
              className="mr-2 mb-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 hover:border-indigo-200 hover:text-indigo-600"
            >
              Find customers
            </button>
            <button
              onClick={() => setSearch('Show completed orders')}
              className="mb-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 hover:border-indigo-200 hover:text-indigo-600"
            >
              Completed orders
            </button>
          </div>

          <ErrorText value={errors.search} />

          {searchResult && (
            <div className="mt-5 space-y-4 border-t border-slate-100 pt-5">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-600" />
                <h3 className="font-semibold text-slate-800">Search Results</h3>
              </div>
              <div className="rounded-xl bg-blue-50/70 p-4">
                <FormattedText value={searchResult.answer} />
              </div>
              {searchResult.data && (
                <details>
                  <summary className="cursor-pointer text-sm font-semibold text-indigo-600">
                    View matched records
                  </summary>
                  <div className="mt-3">
                    <DataPreview data={searchResult.data} />
                  </div>
                </details>
              )}
            </div>
          )}
        </Panel>
        </div>

        {/* REPORT GENERATION */}
        <div ref={reportsSectionRef} id="ai-reports" className="scroll-mt-6">
        <Panel>
          <SectionHeader
            icon={FileText}
            title="AI Report Generation"
            subtitle="Create a management report from live database aggregates."
            color="emerald"
          />

          <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                <FileText size={21} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">Business performance report</p>
                <p className="mt-1 text-xs text-slate-500">AI-generated summary of your business data.</p>
              </div>
            </div>
            <div className="mt-4">
              <ActionButton loading={reportBusy} onClick={createReport}>
                <Sparkles size={16} /> {reportBusy ? 'Generating...' : 'Generate business report'}
              </ActionButton>
            </div>
          </div>

          <ErrorText value={errors.report} />

          {report && (
            <div className="mt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-slate-800">Generated Report</h3>
                <button
                  onClick={() => navigator.clipboard.writeText(report)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <Copy size={14} /> Copy report
                </button>
              </div>
              <div className="max-h-[450px] overflow-y-auto rounded-xl border border-slate-200 bg-slate-50/60 p-5">
                <FormattedText value={report} />
              </div>
            </div>
          )}

          {!report && !reportBusy && (
            <div className="mt-5 rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center">
              <FileText size={25} className="mx-auto text-slate-300" />
              <p className="mt-2 text-sm text-slate-500">Your generated report will appear here.</p>
            </div>
          )}
        </Panel>
        </div>
      </div>

      {/* CUSTOMER SENTIMENT */}
      <Panel>
        <SectionHeader
          icon={MessageSquareText}
          title="Customer Sentiment Analysis"
          subtitle="Classify and save customer feedback as positive, neutral or negative."
          color="amber"
        />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <form onSubmit={analyzeReview} className="space-y-4">
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">Customer name (optional)</label>
              <input
                value={customer}
                onChange={e => setCustomer(e.target.value)}
                placeholder="Enter customer name"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">Customer feedback</label>
              <textarea
                required
                minLength={3}
                maxLength={4000}
                value={review}
                onChange={e => setReview(e.target.value)}
                rows={5}
                placeholder="Paste customer feedback or review here..."
                className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm leading-6 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
              />
              <p className="mt-1 text-right text-xs text-slate-400">{review.length}/4000 characters</p>
            </div>

            <ActionButton type="submit" loading={sentimentBusy} disabled={review.trim().length < 3}>
              <Sparkles size={16} /> {sentimentBusy ? 'Analyzing...' : 'Analyze and save review'}
            </ActionButton>

            <ErrorText value={errors.sentiment} />
          </form>

          <div className="flex min-h-[260px] flex-col justify-center rounded-xl border border-slate-100 bg-slate-50/70 p-5">
            {sentiment ? (
              <div>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm">
                  <ThumbsUp size={27} />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Analysis result</p>
                <h3 className="mt-2 text-2xl font-bold capitalize text-slate-900">{sentiment.sentiment}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{sentiment.reason}</p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 size={14} /> Review saved · #{sentiment.id}
                </div>
              </div>
            ) : (
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-amber-500 shadow-sm">
                  <BrainCircuit size={27} />
                </div>
                <h3 className="font-semibold text-slate-800">Sentiment result</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500">
                  Submit customer feedback to see its AI-generated sentiment classification and explanation.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">Positive</span>
                  <span className="rounded-full bg-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600">Neutral</span>
                  <span className="rounded-full bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700">Negative</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </Panel>

      {/* FOOTER NOTE */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50/60 p-4">
        <Zap size={18} className="mt-0.5 shrink-0 text-amber-600" />
        <p className="text-xs leading-5 text-slate-600">
          <strong className="text-slate-700">AI usage note:</strong> AI-generated responses may contain inaccuracies. Verify important business decisions against the original database records. AI database tools are read-only; sentiment analysis saves the review text and its classification.
        </p>
      </div>
    </div>
  )
}

function ErrorText({ value }) {
  return value ? (
    <p className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">{value}</p>
  ) : null
}