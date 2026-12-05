
import { useEffect, useState } from 'react'
import { Search, UserPlus, Trash2, ToggleLeft, ToggleRight } from 'lucide-react'
import { useOutletContext } from 'react-router-dom'
import api from '../services/api'
import PageTitle from '../components/PageTitle'

export default function Users() {
  const { searchQuery = '' } = useOutletContext()

  const [users, setUsers] = useState([])
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(true)

  async function load() {
    setBusy(true)

    try {
      const { data } = await api.get('/api/users')
      setUsers(data)
      setError('')
    } catch (e) {
      setError(e.response?.data?.detail || 'Unable to load users')
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function toggle(user) {
    try {
      await api.patch(`/api/users/${user.id}`, {
        is_active: !user.is_active
      })
      load()
    } catch (e) {
      setError(e.response?.data?.detail || 'Update failed')
    }
  }

  async function remove(user) {
    if (!confirm(`Delete ${user.name}? This cannot be undone.`)) return

    try {
      await api.delete(`/api/users/${user.id}`)
      load()
    } catch (e) {
      setError(e.response?.data?.detail || 'Delete failed')
    }
  }

  // Combine existing page search with Topbar search
  const filtered = users.filter(user => {
    const searchableText = `${user.name} ${user.email}`.toLowerCase()

    const pageMatch = searchableText.includes(query.toLowerCase())
    const topbarMatch = searchableText.includes(searchQuery.toLowerCase())

    return pageMatch && topbarMatch
  })

  return (
    <>
      <PageTitle
        title="Users"
        subtitle="View and manage registered accounts."
        action={
          <span className="rounded-xl bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-700">
            <UserPlus className="mr-2 inline" size={16} />
            {users.length} users
          </span>
        }
      />

      <div className="rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-4">
          <div className="flex max-w-sm items-center gap-2 rounded-xl bg-slate-100 px-3">
            <Search size={17} className="text-slate-400" />

            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search users…"
              className="w-full bg-transparent py-2.5 text-sm outline-none"
            />
          </div>
        </div>

        {error && (
          <p className="m-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
            {error}
          </p>
        )}

        {busy ? (
          <p className="p-8 text-center text-sm text-slate-500">
            Loading users…
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">User</th>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Joined</th>
                  <th className="px-5 py-3">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filtered.map(user => (
                  <tr key={user.id}>
                    <td className="px-5 py-4 font-semibold">
                      {user.name}
                    </td>

                    <td className="px-5 py-4 text-slate-500">
                      {user.email}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          user.is_active
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {user.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-slate-500">
                      {user.created_at
                        ? new Date(user.created_at).toLocaleDateString()
                        : '—'}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex gap-3">
                        <button
                          title="Toggle status"
                          onClick={() => toggle(user)}
                          className="text-indigo-600"
                        >
                          {user.is_active ? <ToggleRight /> : <ToggleLeft />}
                        </button>

                        <button
                          title="Delete user"
                          onClick={() => remove(user)}
                          className="text-rose-500"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {!filtered.length && (
              <p className="p-8 text-center text-sm text-slate-500">
                No matching users found.
              </p>
            )}
          </div>
        )}
      </div>
    </>
  )
}
