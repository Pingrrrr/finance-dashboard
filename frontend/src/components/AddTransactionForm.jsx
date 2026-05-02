import { useState } from 'react'
import { addTransaction } from '../api'

const CATEGORIES = [
  'Salary', 'Freelance', 'Interest', 'Food', 'Housing',
  'Transport', 'Utilities', 'Entertainment', 'Shopping', 'Healthcare', 'Health', 'Other',
]

export default function AddTransactionForm({ accounts, onAdded }) {
  const today = new Date().toISOString().split('T')[0]
  const [form, setForm] = useState({
    accountId: String(accounts[0]?.id ?? ''),
    description: '',
    amount: '',
    type: 'EXPENSE',
    category: 'Food',
    date: today,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      await addTransaction({
        account: { id: Number(form.accountId) },
        description: form.description,
        amount: parseFloat(form.amount),
        type: form.type,
        category: form.category,
        date: form.date,
      })
      setForm((f) => ({ ...f, description: '', amount: '' }))
      onAdded()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <h2>Add Transaction</h2>
      <form onSubmit={submit} className="tx-form">
        <div className="form-row">
          <label>Account</label>
          <select value={form.accountId} onChange={(e) => set('accountId', e.target.value)} required>
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>{a.name}</option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label>Type</label>
          <div className="type-toggle">
            {['EXPENSE', 'INCOME'].map((t) => (
              <button
                key={t}
                type="button"
                className={`toggle-btn ${form.type === t ? `active ${t.toLowerCase()}` : ''}`}
                onClick={() => set('type', t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="form-row">
          <label>Description</label>
          <input
            type="text"
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            required
            placeholder="e.g. Coffee shop"
          />
        </div>

        <div className="form-row">
          <label>Amount (£)</label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={form.amount}
            onChange={(e) => set('amount', e.target.value)}
            required
            placeholder="0.00"
          />
        </div>

        <div className="form-row">
          <label>Category</label>
          <select value={form.category} onChange={(e) => set('category', e.target.value)}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div className="form-row">
          <label>Date</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => set('date', e.target.value)}
            required
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Adding...' : 'Add Transaction'}
        </button>
      </form>
    </div>
  )
}
