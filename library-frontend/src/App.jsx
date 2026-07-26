import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Books from './pages/Books'
import AddBook from './pages/AddBook'
import EditBook from './pages/EditBook'
import Members from './pages/Members'
import AddMember from './pages/AddMember'
import EditMember from './pages/EditMember'
import BorrowBook from './pages/BorrowBook'
import ReturnBook from './pages/ReturnBook'
import BorrowHistory from './pages/BorrowHistory'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />

      <Route path="/books" element={<Books />} />
      <Route path="/books/add" element={<AddBook />} />
      <Route path="/books/edit/:id" element={<EditBook />} />

      <Route path="/members" element={<Members />} />
      <Route path="/members/add" element={<AddMember />} />
      <Route path="/members/edit/:id" element={<EditMember />} />

      <Route path="/borrow" element={<BorrowBook />} />
      <Route path="/return" element={<ReturnBook />} />
      <Route path="/history" element={<BorrowHistory />} />

      <Route
        path="*"
        element={
          <div className="flex min-h-screen items-center justify-center bg-parchment font-body text-ink">
            <div className="text-center">
              <p className="font-display text-4xl font-semibold">404</p>
              <p className="mt-2 text-ink/60">This page isn't in the catalog.</p>
            </div>
          </div>
        }
      />
    </Routes>
  )
}
