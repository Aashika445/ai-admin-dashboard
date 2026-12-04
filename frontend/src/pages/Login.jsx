import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { LockKeyhole } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login, user } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  if (user) return <Navigate to="/" replace />
  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true)
    try { await login(email, password); navigate('/') }
    catch (err) { setError(err.response?.data?.detail || 'Unable to log in. Check the API connection.') }
    finally { setBusy(false) }
  }
  return <div className="grid min-h-screen place-items-center bg-slate-100 p-4"><div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60"><div className="mb-7 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-600 text-white"><LockKeyhole/></div><div><h1 className="text-xl font-bold">Welcome back</h1><p className="text-sm text-slate-500">Sign in to Atlas Admin</p></div></div><form onSubmit={submit} className="space-y-4"><label className="block text-sm font-medium">Email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50" placeholder="you@example.com"/></label><label className="block text-sm font-medium">Password<input required type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50" placeholder="Your password"/></label>{error && <p className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}<button disabled={busy} className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">{busy?'Signing in…':'Sign in'}</button></form><p className="mt-6 text-center text-sm text-slate-500">New here? <Link className="font-semibold text-indigo-600" to="/register">Create an account</Link></p></div></div>
}
