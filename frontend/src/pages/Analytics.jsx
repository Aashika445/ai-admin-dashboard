
import { useEffect, useState } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts'
import {
  ChartNoAxesCombined,
  Users,
  ShoppingCart,
  IndianRupee,
  CheckCircle2,
  Clock3,
  TrendingUp,
  Activity,
  Sparkles
} from 'lucide-react'
import api from '../services/api'
import PageTitle from '../components/PageTitle'

function OverviewCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
          <Icon size={22} />
        </div>
        <TrendingUp size={18} className="text-emerald-500" />
      </div>

      <p className="mt-5 text-sm font-medium text-slate-500">
        {title}
      </p>

      <h3 className="mt-1 text-3xl font-bold tracking-tight text-slate-800">
        {value}
      </h3>

      <p className="mt-2 text-sm text-slate-400">
        {subtitle}
      </p>
    </div>
  )
}

export default function Analytics() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/dashboard/stats')
      .then(r => setStats(r.data))
      .catch(e => setError(
        e.response?.data?.detail || 'Unable to load analytics'
      ))
  }, [])

  const money = value =>
    `₹${Number(value || 0).toLocaleString('en-IN')}`

  const data = stats ? [
    { name: 'Users', value: stats.total_users || 0 },
    { name: 'Orders', value: stats.total_orders || 0 },
    { name: 'Completed', value: stats.completed_orders || 0 },
    { name: 'Pending', value: stats.pending_orders || 0 }
  ] : []

  return (
    <div className="space-y-6">

      <PageTitle
        title="Analytics"
        subtitle="Track your business performance and understand your growth."
      />

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
          {error}
        </div>
      )}

      {!stats && !error && (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
          Loading analytics...
        </div>
      )}

      {stats && (
        <>
          {/* Business Overview Header */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white shadow-lg">
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-indigo-100">
                  <Sparkles size={16} />
                  BUSINESS INTELLIGENCE
                </div>

                <h2 className="text-2xl font-bold">
                  Business Overview
                </h2>

                <p className="mt-2 text-sm text-indigo-100">
                  Live performance summary from your database.
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/15">
                <ChartNoAxesCombined size={30} />
              </div>
            </div>

            <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-violet-300/20 blur-3xl" />
          </div>

          {/* Overview Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <OverviewCard
              title="Total Users"
              value={Number(stats.total_users || 0).toLocaleString('en-IN')}
              subtitle="Registered accounts"
              icon={Users}
              color="bg-indigo-50 text-indigo-600"
            />

            <OverviewCard
              title="Total Orders"
              value={Number(stats.total_orders || 0).toLocaleString('en-IN')}
              subtitle="All recorded orders"
              icon={ShoppingCart}
              color="bg-blue-50 text-blue-600"
            />

            <OverviewCard
              title="Completed Revenue"
              value={money(stats.revenue)}
              subtitle="Revenue from completed orders"
              icon={IndianRupee}
              color="bg-emerald-50 text-emerald-600"
            />

            <OverviewCard
              title="Completed Orders"
              value={Number(stats.completed_orders || 0).toLocaleString('en-IN')}
              subtitle={`${stats.pending_orders || 0} pending orders`}
              icon={CheckCircle2}
              color="bg-orange-50 text-orange-600"
            />

          </div>

          {/* Chart Section */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <Activity size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    Business Performance
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Comparison of users and order activity
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600">
                Live Database
              </span>
            </div>

            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data}
                  barSize={42}
                  margin={{ top: 10, right: 12, left: -15, bottom: 5 }}
                >
                  <CartesianGrid
                    stroke="#eef0f5"
                    vertical={false}
                    strokeDasharray="4 5"
                  />

                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748b', fontSize: 13 }}
                    dy={12}
                  />

                  <YAxis
                    allowDecimals={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#94a3b8', fontSize: 12 }}
                  />

                  <Tooltip
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{
                      border: '1px solid #e2e8f0',
                      borderRadius: 12,
                      boxShadow: '0 8px 24px #17203312'
                    }}
                  />

                  <Bar
                    dataKey="value"
                    name="Total"
                    fill="#6366f1"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bottom Summary */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={23} />
              </div>
              <div>
                <p className="text-sm text-slate-500">
                  Completed Orders
                </p>
                <h3 className="mt-1 text-xl font-bold text-slate-800">
                  {stats.completed_orders || 0}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <Clock3 size={23} />
              </div>
              <div>
                <p className="text-sm text-slate-500">
                  Pending Orders
                </p>
                <h3 className="mt-1 text-xl font-bold text-slate-800">
                  {stats.pending_orders || 0}
                </h3>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
