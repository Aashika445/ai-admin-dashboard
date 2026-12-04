import { useEffect, useState } from 'react'
import { Users, ShoppingCart, IndianRupee, CheckCircle2, ArrowUpRight, ArrowRight, Sparkles, CalendarDays, Download, MoreHorizontal, Activity, Zap } from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, Tooltip, XAxis } from 'recharts'
import api from '../services/api'
import StatusBadge from '../components/StatusBadge'

const chartData = [{day:'Mon',orders:4},{day:'Tue',orders:7},{day:'Wed',orders:5},{day:'Thu',orders:9},{day:'Fri',orders:6},{day:'Sat',orders:11},{day:'Sun',orders:8}]
function MetricCard({label,value,caption,icon:Icon,tone,trend}) {
  return <article className="metric-card"><div className="metric-top"><span>{label}</span><div className={`metric-icon ${tone}`}><Icon size={19}/></div></div><div className="metric-value">{value ?? '—'}</div><div className="metric-foot"><span className="metric-caption">{caption}</span>{trend && <span className="metric-trend"><ArrowUpRight size={13}/>{trend}</span>}</div></article>
}
export default function Dashboard() {
  const [stats,setStats] = useState(null)
  const [orders,setOrders] = useState([])
  const [error,setError] = useState('')
  useEffect(()=>{ Promise.all([api.get('/api/dashboard/stats'),api.get('/api/dashboard/recent-orders')]).then(([s,o])=>{setStats(s.data);setOrders(o.data)}).catch(e=>setError(e.response?.data?.detail||'Could not load dashboard data.')) },[])
  const money = value => `₹${Number(value || 0).toLocaleString('en-IN')}`
  return <div className="dashboard-page">
    <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> YOUR BUSINESS AT A GLANCE</div><h1>Good afternoon<span className="wave">✦</span></h1><p>Here’s what’s happening across your workspace today.</p></div><div className="welcome-actions"><button className="soft-button"><CalendarDays size={16}/> Last 7 days <span>⌄</span></button><button className="primary-button" onClick={()=>window.location.href='/ai'}><Sparkles size={16}/> Ask AI</button></div></div>
    {error && <div className="inline-error">{error}</div>}
    <div className="metric-grid">
      <MetricCard label="Total customers" value={stats?.total_users?.toLocaleString('en-IN')} caption="Registered accounts" icon={Users} tone="violet" trend="Live"/>
      <MetricCard label="Total orders" value={stats?.total_orders?.toLocaleString('en-IN')} caption="All recorded orders" icon={ShoppingCart} tone="blue" trend="Live"/>
      <MetricCard label="Total revenue" value={stats ? money(stats.revenue) : '—'} caption="Completed orders only" icon={IndianRupee} tone="green"/>
      <MetricCard label="Completed orders" value={stats?.completed_orders?.toLocaleString('en-IN')} caption={`${stats?.pending_orders ?? '—'} pending orders`} icon={CheckCircle2} tone="orange"/>
    </div>
    <div className="dashboard-grid">
      <section className="surface-card performance-card">
        <div className="section-heading"><div><span className="section-kicker">PERFORMANCE</span><h2>Order activity</h2><p>Weekly order volume across your store</p></div><button className="more-button" aria-label="More options"><MoreHorizontal size={20}/></button></div>
        <div className="chart-legend"><span><i className="legend-dot"/> Orders</span><span className="chart-period">THIS WEEK</span></div>
        <div className="main-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{top:10,right:8,left:-22,bottom:0}}><defs><linearGradient id="ordersFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7867f6" stopOpacity={0.24}/><stop offset="100%" stopColor="#7867f6" stopOpacity={0.01}/></linearGradient></defs><CartesianGrid stroke="#edf0f5" vertical={false}/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'#98a0b2',fontSize:12}} dy={12}/><Tooltip contentStyle={{border:'1px solid #edf0f5',borderRadius:12,boxShadow:'0 8px 24px #17203312'}}/><Area type="monotone" dataKey="orders" name="Orders" stroke="#7665f5" strokeWidth={3} fill="url(#ordersFill)" activeDot={{r:5,strokeWidth:3,stroke:'#fff'}}/></AreaChart></ResponsiveContainer></div>
        <div className="chart-summary"><div><span className="summary-icon"><Activity size={15}/></span><span>Activity overview</span></div><b>7 days <ArrowRight size={14}/></b></div>
      </section>
      <section className="surface-card recent-card">
        <div className="section-heading"><div><span className="section-kicker">LATEST UPDATES</span><h2>Recent orders</h2><p>Your latest customer transactions</p></div><button className="text-action" onClick={()=>window.location.href='/orders'}>View all <ArrowUpRight size={14}/></button></div>
        <div className="orders-list">{orders.length ? orders.slice(0,5).map((o,i)=><div className="order-row" key={o.id}><div className={`order-avatar avatar-${i%4}`}>{(o.customer_name||'C').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase()}</div><div className="order-person"><b>{o.customer_name}</b><small>{o.product} · #{o.id}</small></div><div className="order-amount"><b>{money(o.amount)}</b><StatusBadge status={o.status}/></div></div>) : <p className="empty-state">No orders yet. Add your first order from the Orders page.</p>}</div>
        <button className="full-width-link" onClick={()=>window.location.href='/orders'}>Explore all orders <ArrowRight size={15}/></button>
      </section>
    </div>
    <section className="ai-banner"><div className="ai-banner-icon"><Sparkles size={21}/></div><div className="ai-banner-copy"><span>MEET YOUR AI COPILOT</span><h3>Turn your data into your next big decision.</h3><p>Ask questions, uncover trends and create business reports with your AI assistant.</p></div><button onClick={()=>window.location.href='/ai'}>Explore AI Studio <ArrowUpRight size={16}/></button><div className="ai-orb orb-one"/><div className="ai-orb orb-two"/></section>
    <p className="dashboard-footnote"><Zap size={13}/> Your workspace metrics are refreshed from your connected database.</p>
  </div>
}
