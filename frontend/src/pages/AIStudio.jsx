import { useState } from 'react'
import { Bot, Send, Sparkles, Search, FileText, MessageSquareText, ThumbsUp, Loader2, BrainCircuit } from 'lucide-react'
import api from '../services/api'

function Panel({ icon: Icon, title, subtitle, children }) {
  return <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="mb-4 flex items-start gap-3"><div className="rounded-xl bg-indigo-50 p-2 text-indigo-600"><Icon size={20}/></div><div><h2 className="font-semibold text-slate-900">{title}</h2><p className="text-sm text-slate-500">{subtitle}</p></div></div>
    {children}
  </section>
}
function Result({ value }) {
  if (!value) return null
  return <div className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">{value}</div>
}
function ErrorText({ value }) { return value ? <p className="mt-3 text-sm text-rose-600">{value}</p> : null }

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

  const errorMessage = (e) => e.response?.data?.detail || e.message || 'Something went wrong. Please try again.'

  async function sendChat(e) {
    e.preventDefault()
    if (!question.trim()) return
    const text = question.trim()
    setChat([...chat, { role: 'user', text }])
    setQuestion(''); setChatBusy(true); setChatError('')
    try {
      const { data } = await api.post('/api/ai/chat', { message: text })
      setChat(items => [...items, { role: 'assistant', text: data.answer, data: data.data, tool: data.tool }])
    } catch (e) { setChatError(errorMessage(e)) }
    finally { setChatBusy(false) }
  }
  async function runSearch(e) {
    e.preventDefault()
    setSearchBusy(true); setErrors(v => ({...v, search: ''})); setSearchResult(null)
    try { const { data } = await api.post('/api/ai/search', { query: search }); setSearchResult(data) }
    catch (e) { setErrors(v => ({...v, search: errorMessage(e)})) }
    finally { setSearchBusy(false) }
  }
  async function loadInsights() {
    setInsightBusy(true); setErrors(v => ({...v, insights: ''}))
    try { const { data } = await api.get('/api/ai/insights'); setInsights(data) }
    catch (e) { setErrors(v => ({...v, insights: errorMessage(e)})) }
    finally { setInsightBusy(false) }
  }
  async function createReport() {
    setReportBusy(true); setErrors(v => ({...v, report: ''}))
    try { const { data } = await api.get('/api/ai/report'); setReport(data.report) }
    catch (e) { setErrors(v => ({...v, report: errorMessage(e)})) }
    finally { setReportBusy(false) }
  }
  async function analyzeReview(e) {
    e.preventDefault()
    setSentimentBusy(true); setErrors(v => ({...v, sentiment: ''})); setSentiment(null)
    try {
      const { data } = await api.post('/api/ai/sentiment', { review_text: review, customer_name: customer || null })
      setSentiment(data); setReview(''); setCustomer('')
    } catch (e) { setErrors(v => ({...v, sentiment: errorMessage(e)})) }
    finally { setSentimentBusy(false) }
  }

  return <div className="space-y-6">
    <div><div className="flex items-center gap-2 text-indigo-600"><Sparkles size={18}/><span className="text-sm font-semibold">GROQ + LANGGRAPH</span></div><h1 className="mt-1 text-2xl font-bold text-slate-900">AI Studio</h1><p className="mt-1 text-sm text-slate-500">Explore your dashboard data, generate reports and understand customer feedback.</p></div>
    <div className="grid gap-5 xl:grid-cols-2">
      <Panel icon={Bot} title="AI Chat Assistant" subtitle="Ask questions about your users, orders, revenue and products.">
        <div className="max-h-80 space-y-3 overflow-y-auto rounded-xl bg-slate-50 p-3">
          {chat.length === 0 && <p className="py-5 text-center text-sm text-slate-500">Try: “How many completed orders do we have?” or “Show pending orders for shoes.”</p>}
          {chat.map((m, i) => <div key={i} className={`rounded-xl p-3 text-sm ${m.role === 'user' ? 'ml-8 bg-indigo-600 text-white' : 'mr-4 border border-slate-200 bg-white text-slate-700'}`}><p className="mb-1 text-xs font-semibold opacity-70">{m.role === 'user' ? 'You' : `AI Assistant${m.tool ? ` · ${m.tool}` : ''}`}</p><p className="whitespace-pre-wrap">{m.text}</p>{m.data && <details className="mt-2 text-xs"><summary className="cursor-pointer">View database result</summary><pre className="mt-2 overflow-x-auto">{JSON.stringify(m.data, null, 2)}</pre></details>}</div>)}
          {chatBusy && <div className="flex items-center gap-2 p-2 text-sm text-slate-500"><Loader2 className="animate-spin" size={16}/> Thinking…</div>}
        </div>
        <ErrorText value={chatError}/>
        <form onSubmit={sendChat} className="mt-3 flex gap-2"><input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask about your business data…" className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"/><button disabled={chatBusy || !question.trim()} className="rounded-xl bg-indigo-600 px-4 text-white disabled:opacity-50"><Send size={17}/></button></form>
      </Panel>

      <Panel icon={BrainCircuit} title="Business Insights" subtitle="AI analysis of current dashboard metrics and product performance.">
        <button onClick={loadInsights} disabled={insightBusy} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50">{insightBusy && <Loader2 size={16} className="animate-spin"/>}{insightBusy ? 'Analyzing…' : 'Generate insights'}</button>
        <ErrorText value={errors.insights}/>
        {insights && <><div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">{Object.entries(insights.metrics || {}).map(([k,v])=><div key={k} className="rounded-xl bg-slate-50 p-3"><p className="text-xs capitalize text-slate-500">{k.replaceAll('_',' ')}</p><p className="mt-1 font-semibold text-slate-900">{typeof v === 'number' && k.includes('revenue') ? `₹${v.toLocaleString('en-IN')}` : v}</p></div>)}</div><Result value={insights.insights}/></>}
      </Panel>

      <Panel icon={Search} title="Natural Language Data Search" subtitle="Describe the records you want; AI selects a safe, predefined query.">
        <form onSubmit={runSearch} className="flex gap-2"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="e.g. Find pending orders for laptop" className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"/><button disabled={searchBusy || !search.trim()} className="rounded-xl bg-slate-900 px-4 text-white disabled:opacity-50">{searchBusy ? <Loader2 size={17} className="animate-spin"/> : <Search size={17}/>}</button></form>
        <ErrorText value={errors.search}/>
        {searchResult && <><Result value={searchResult.answer}/><details className="mt-2 text-xs text-slate-500"><summary className="cursor-pointer">View matched records</summary><pre className="mt-2 overflow-x-auto rounded-lg bg-slate-50 p-3">{JSON.stringify(searchResult.data, null, 2)}</pre></details></>}
      </Panel>

      <Panel icon={FileText} title="AI Report Generation" subtitle="Create a management report from live database aggregates.">
        <button onClick={createReport} disabled={reportBusy} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50">{reportBusy && <Loader2 size={16} className="animate-spin"/>}{reportBusy ? 'Generating…' : 'Generate business report'}</button>
        <ErrorText value={errors.report}/>
        <Result value={report}/>
        {report && <button onClick={()=>navigator.clipboard.writeText(report)} className="mt-3 text-sm font-medium text-indigo-600">Copy report</button>}
      </Panel>

      <Panel icon={MessageSquareText} title="Customer Sentiment Analysis" subtitle="Classify and save customer feedback as positive, neutral or negative.">
        <form onSubmit={analyzeReview} className="space-y-3">
          <input value={customer} onChange={e=>setCustomer(e.target.value)} placeholder="Customer name (optional)" className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"/>
          <textarea required minLength={3} maxLength={4000} value={review} onChange={e=>setReview(e.target.value)} rows={4} placeholder="Paste customer feedback or review…" className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"/>
          <button disabled={sentimentBusy || review.trim().length < 3} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50">{sentimentBusy && <Loader2 size={16} className="animate-spin"/>}{sentimentBusy ? 'Analyzing…' : 'Analyze and save review'}</button>
        </form>
        <ErrorText value={errors.sentiment}/>
        {sentiment && <div className="mt-4 rounded-xl bg-slate-50 p-4"><div className="flex items-center gap-2"><ThumbsUp size={18} className="text-indigo-600"/><strong>{sentiment.sentiment}</strong><span className="text-xs text-slate-500">Saved review #{sentiment.id}</span></div><p className="mt-2 text-sm text-slate-600">{sentiment.reason}</p></div>}
      </Panel>
    </div>
    <p className="text-xs leading-5 text-slate-500">AI output can be inaccurate. Verify important business decisions against the underlying records. AI database tools are read-only; sentiment analysis saves only the review text and its classification.</p>
  </div>
}
