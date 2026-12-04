import PageTitle from '../components/PageTitle'
import { useAuth } from '../context/AuthContext'

export default function Settings(){
 const {user}=useAuth()
 return <><PageTitle title="Settings" subtitle="Your account information and workspace preferences."/><section className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-6"><h2 className="font-semibold">Account profile</h2><p className="mt-1 text-sm text-slate-500">Currently signed-in account details.</p><div className="mt-6 space-y-4"><div><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Name</p><p className="mt-1 font-medium">{user?.name}</p></div><div><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Email</p><p className="mt-1 font-medium">{user?.email}</p></div><div><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Account status</p><p className="mt-1 font-medium text-emerald-600">{user?.is_active?'Active':'Inactive'}</p></div></div></section></>
}
