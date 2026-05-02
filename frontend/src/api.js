const BASE = '/api'

export async function fetchAccounts() {
  const res = await fetch(`${BASE}/accounts`)
  if (!res.ok) throw new Error('Failed to fetch accounts')
  return res.json()
}

export async function fetchTransactions(accountId) {
  const url = accountId ? `${BASE}/transactions?accountId=${accountId}` : `${BASE}/transactions`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch transactions')
  return res.json()
}

export async function addTransaction(tx) {
  const res = await fetch(`${BASE}/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tx),
  })
  if (!res.ok) throw new Error('Failed to add transaction')
  return res.json()
}

export async function fetchSummary() {
  const res = await fetch(`${BASE}/summary`)
  if (!res.ok) throw new Error('Failed to fetch summary')
  return res.json()
}
