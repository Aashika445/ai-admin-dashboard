import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register, user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name:'', email:'', password:'' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  if (user) return <Navigate to="/" replace />
  function change(e) { setForm({...form, [e.target.name]:e.target.value}) }
  async function submit(e) {
    e.preventDefault(); setError(''); setBusy(true)
    try { await register(form.name, form.email, form.password); navigate('/') }
    catch (err) { setError(err.response?.data?.detail || 'Registration failed. Please try again.') }
    finally { setBusy(false) }
  }
  return <div className="grid min-h-screen place-items-center bg-slate-100 p-4"><div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl"><h1 className="text-2xl font-bold">Create your account</h1><p className="mb-7 mt-1 text-sm text-slate-500">Get started with Atlas Admin.</p><form onSubmit={submit} className="space-y-4">{[['name','Full name','text'],['email','Email address','email'],['password','Password (8+ characters)','password']].map(([name,label,type])=><label key={name} className="block text-sm font-medium">{label}<input required minLength={name==='password'?8:undefined} type={type} name={name} value={form[name]} onChange={change} className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500" /></label>)}{error&&<p className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}<button disabled={busy} className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white disabled:opacity-60">{busy?'Creating account…':'Create account'}</button></form><p className="mt-6 text-center text-sm text-slate-500">Already registered? <Link className="font-semibold text-indigo-600" to="/login">Sign in</Link></p></div></div>
}
