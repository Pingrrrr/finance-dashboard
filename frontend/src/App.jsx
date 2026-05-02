import { useState, useEffect, useCallback } from 'react'
import { fetchAccounts, fetchTransactions, fetchSummary } from './api'
import AccountCards from './components/AccountCards'
import TransactionList from './components/TransactionList'
import AddTransactionForm from './components/AddTransactionForm'
import SpendingSummary from './components/SpendingSummary'
import './App.css'

export default function App() {
  const [accounts, setAccounts] = useState([])
  const [transactions, setTransactions] = useState([])
  const [summary, setSummary] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadAll = useCallback(async () => {
    try {
      const [accs, txs, sum] = await Promise.all([
        fetchAccounts(),
        fetchTransactions(),
        fetchSummary(),
      ])
      setAccounts(accs)
      setTransactions(txs)
      setSummary(sum)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadAll() }, [loadAll])

  if (loading) return <div className="loading"><span>Loading...</span></div>
  if (error) return <div className="loading error">Error: {error}. Is the backend running on port 8080?</div>

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <span className="logo">Finance Dashboard</span>
          <span className="subtitle">Personal Finance Tracker</span>
        </div>
      </header>

      <main className="main">
        <AccountCards accounts={accounts} />
        <div className="grid">
          <div className="col-left">
            <TransactionList transactions={transactions} />
          </div>
          <div className="col-right">
            <SpendingSummary summary={summary} />
            <AddTransactionForm accounts={accounts} onAdded={loadAll} />
          </div>
        </div>
      </main>
    </div>
  )
}
