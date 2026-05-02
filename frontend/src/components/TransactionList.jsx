const fmt = (n) =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(n)

export default function TransactionList({ transactions }) {
  return (
    <div className="card">
      <h2>Recent Transactions</h2>
      {transactions.length === 0 ? (
        <p className="empty">No transactions yet.</p>
      ) : (
        <table className="tx-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Account</th>
              <th>Category</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id}>
                <td className="date-cell">{tx.date}</td>
                <td>{tx.description}</td>
                <td className="muted">{tx.account.name}</td>
                <td>
                  <span className="badge">{tx.category}</span>
                </td>
                <td className={tx.type === 'INCOME' ? 'income' : 'expense'}>
                  {tx.type === 'INCOME' ? '+' : '-'}
                  {fmt(tx.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
