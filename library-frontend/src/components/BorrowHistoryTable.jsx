const statusStyles = {
  BORROWED: 'bg-brass/10 text-brass',
  RETURNED: 'bg-sage/10 text-sage',
  OVERDUE: 'bg-rust/10 text-rust',
}

export default function BorrowHistoryTable({ records }) {
  if (records.length === 0) {
    return (
      <div className="card px-6 py-10 text-center text-sm text-ink/50">
        No borrow records yet.
      </div>
    )
  }

  return (
    <div className="card overflow-x-auto">
      <table className="min-w-full divide-y divide-ink50 text-sm">
        <thead className="bg-ink50/50 text-left text-xs uppercase tracking-wide text-ink/60">
          <tr>
            <th className="px-4 py-3">Book</th>
            <th className="px-4 py-3">Member</th>
            <th className="px-4 py-3">Borrowed</th>
            <th className="px-4 py-3">Due</th>
            <th className="px-4 py-3">Returned</th>
            <th className="px-4 py-3">Fine</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink50">
          {records.map((record) => (
            <tr key={record.id} className="hover:bg-parchment/60">
              <td className="px-4 py-3 font-medium text-ink">{record.bookTitle}</td>
              <td className="px-4 py-3 text-ink/70">{record.memberName}</td>
              <td className="px-4 py-3 text-ink/70">{record.borrowDate}</td>
              <td className="px-4 py-3 text-ink/70">{record.dueDate}</td>
              <td className="px-4 py-3 text-ink/70">{record.returnDate || '—'}</td>
              <td className="px-4 py-3 text-ink/70">
                {record.fineAmount > 0 ? `₹${record.fineAmount.toFixed(2)}` : '—'}
              </td>
              <td className="px-4 py-3">
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusStyles[record.status] || 'bg-ink50 text-ink/70'}`}>
                  {record.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
