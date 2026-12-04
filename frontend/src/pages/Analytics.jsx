import { useEffect, useState } from 'react'
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts'
import { ChartNoAxesCombined } from 'lucide-react'
import api from '../services/api'
import PageTitle from '../components/PageTitle'

export default function Analytics(){
 const [stats,setStats]=useState(null);const [error,setError]=useState('')
 useEffect(()=>{api.get('/api/dashboard/stats').then(r=>setStats(r.data)).catch(e=>setError(e.response?.data?.detail||'Unable to load analytics'))},[])
 const data=stats?[{name:'Users',value:stats.total_users},{name:'Orders',value:stats.total_orders},{name:'Completed',value:stats.completed_orders},{name:'Pending',value:stats.pending_orders}]:[]
 return <><PageTitle title="Analytics" subtitle="A snapshot of your workspace performance."/><div className="rounded-2xl border border-slate-200 bg-white p-5"><div className="mb-6 flex items-center gap-3"><div className="rounded-xl bg-indigo-50 p-3 text-indigo-600"><ChartNoAxesCombined/></div><div><h2 className="font-semibold">Business overview</h2><p className="text-sm text-slate-500">Live totals from your database</p></div></div>{error?<p className="text-sm text-rose-600">{error}</p>:stats?<><div className="mb-6 grid gap-4 sm:grid-cols-3"><div className="rounded-xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Users</p><p className="mt-1 text-2xl font-bold">{stats.total_users}</p></div><div className="rounded-xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Orders</p><p className="mt-1 text-2xl font-bold">{stats.total_orders}</p></div><div className="rounded-xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Completed revenue</p><p className="mt-1 text-2xl font-bold">₹{Number(stats.revenue).toLocaleString('en-IN')}</p></div></div><div className="h-80"><ResponsiveContainer width="100%" height="100%"><BarChart data={data}><CartesianGrid stroke="#eef0f5" vertical={false}/><XAxis dataKey="name" axisLine={false} tickLine={false}/><YAxis allowDecimals={false}/><Tooltip/><Bar dataKey="value" fill="#6366f1" radius={[8,8,0,0]} /></BarChart></ResponsiveContainer></div></>:<p className="text-sm text-slate-500">Loading analytics…</p>}</div></>
}
