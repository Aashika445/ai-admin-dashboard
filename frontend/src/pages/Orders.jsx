
import { useEffect, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import api from '../services/api'
import PageTitle from '../components/PageTitle'
import StatusBadge from '../components/StatusBadge'

const initial = {
  customer_name: '',
  product: '',
  amount: '',
  status: 'Pending'
}

const statuses = ['Pending', 'Processing', 'Completed', 'Cancelled']

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [form, setForm] = useState(initial)
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  async function load() {
    try {
      const { data } = await api.get('/api/orders')
      setOrders(data)
      setError('')
    } catch (e) {
      setError(e.response?.data?.detail || 'Unable to load orders')
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function submit(e) {
    e.preventDefault()
    setError('')

    try {
      await api.post('/api/orders', {
        ...form,
        amount: Number(form.amount)
      })

      setForm(initial)
      setShow(false)
      await load()
    } catch (e) {
      setError(e.response?.data?.detail || 'Could not create order')
    }
  }

  async function updateStatus(id, newStatus) {
    const previousOrders = orders

    setError('')
    setUpdatingId(id)

    setOrders(current =>
      current.map(order =>
        order.id === id
          ? { ...order, status: newStatus }
          : order
      )
    )

    try {
      await api.patch(`/api/orders/${id}`, {
        status: newStatus
      })

      await load()
    } catch (e) {
      setOrders(previousOrders)
      setError(
        e.response?.data?.detail || 'Could not update order status'
      )
    } finally {
      setUpdatingId(null)
    }
  }

  async function remove(id) {
    if (!confirm('Delete this order?')) return

    try {
      setError('')
      await api.delete(`/api/orders/${id}`)
      await load()
    } catch (e) {
      setError(e.response?.data?.detail || 'Delete failed')
    }
  }

  return (
    <>
      <PageTitle
        title="Orders"
        subtitle="Create and manage customer orders."
        action={
          <button
            onClick={() => setShow(!show)}
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Plus className="mr-1 inline" size={17} />
            New order
          </button>
        }
      />

      {error && (
        <p className="mb-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
          {error}
        </p>
      )}

      {show && (
        <form
          onSubmit={submit}
          className="mb-5 grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-2 xl:grid-cols-5"
        >
          <input
            required
            minLength="2"
            placeholder="Customer name"
            value={form.customer_name}
            onChange={e =>
              setForm({ ...form, customer_name: e.target.value })
            }
            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
          />

          <input
            required
            minLength="2"
            placeholder="Product"
            value={form.product}
            onChange={e =>
              setForm({ ...form, product: e.target.value })
            }
            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
          />

          <input
            required
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Amount (₹)"
            value={form.amount}
            onChange={e =>
              setForm({ ...form, amount: e.target.value })
            }
            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
          />

          <select
            value={form.status}
            onChange={e =>
              setForm({ ...form, status: e.target.value })
            }
            className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
          >
            {statuses.map(status => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white"
          >
            Save order
          </button>
        </form>
      )}

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {['Order', 'Customer', 'Product', 'Amount', 'Status', 'Action'].map(x => (
                <th key={x} className="px-5 py-3">
                  {x}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {orders.map(order => (
              <tr key={order.id}>
                <td className="px-5 py-4 font-semibold">
                  #{order.id}
                </td>

                <td className="px-5 py-4">
                  {order.customer_name}
                </td>

                <td className="px-5 py-4 text-slate-500">
                  {order.product}
                </td>

                <td className="px-5 py-4 font-semibold">
                  ₹{Number(order.amount).toLocaleString('en-IN')}
                </td>

                <td className="px-5 py-4">
                  <div className="relative inline-flex">
                    <StatusBadge status={order.status} />

                    <select
                      value={order.status}
                      disabled={updatingId === order.id}
                      onChange={e =>
                        updateStatus(order.id, e.target.value)
                      }
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-wait"
                      aria-label={`Change status for order ${order.id}`}
                    >
                      {statuses.map(status => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                </td>

                <td className="px-5 py-4">
                  <button
                    onClick={() => remove(order.id)}
                    className="text-rose-500 hover:text-rose-700"
                    aria-label={`Delete order ${order.id}`}
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!orders.length && (
          <p className="p-10 text-center text-sm text-slate-500">
            No orders yet. Create your first order.
          </p>
        )}
      </div>
    </>
  )
}
