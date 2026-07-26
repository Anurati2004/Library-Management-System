import { Link } from 'react-router-dom'

export default function MemberTable({ members, onDelete }) {
  if (members.length === 0) {
    return (
      <div className="card px-6 py-10 text-center text-sm text-ink/50">
        No members found. Try a different search, or add a new member.
      </div>
    )
  }

  return (
    <div className="card overflow-x-auto">
      <table className="min-w-full divide-y divide-ink50 text-sm">
        <thead className="bg-ink50/50 text-left text-xs uppercase tracking-wide text-ink/60">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Phone</th>
            <th className="px-4 py-3">Member Since</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink50">
          {members.map((member) => (
            <tr key={member.id} className="hover:bg-parchment/60">
              <td className="px-4 py-3 font-medium text-ink">{member.name}</td>
              <td className="px-4 py-3 text-ink/70">{member.email}</td>
              <td className="px-4 py-3 text-ink/70">{member.phone || '—'}</td>
              <td className="px-4 py-3 text-ink/70">{member.membershipDate}</td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <Link to={`/members/edit/${member.id}`} className="btn-secondary px-3 py-1.5 text-xs">
                    Edit
                  </Link>
                  <button onClick={() => onDelete(member)} className="btn-danger">
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
