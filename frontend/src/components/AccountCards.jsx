const fmt = (n) =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(n)

export default function AccountCards({ accounts }) {
  return (
    <div className="account-cards">
      {accounts.map((acc) => (
        <div key={acc.id} className={`account-card ${acc.type.toLowerCase()}`}>
          <div className="account-type">{acc.type}</div>
          <div className="account-name">{acc.name}</div>
          <div className={`account-balance ${acc.balance < 0 ? 'negative' : ''}`}>
            {fmt(acc.balance)}
          </div>
        </div>
      ))}
    </div>
  )
}
