import Sidebar from './Sidebar'
import Navbar from './Navbar'

export default function Layout({ title, children }) {
  return (
    <div className="flex min-h-screen bg-parchment">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <Navbar title={title} />
        <main className="flex-1 px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  )
}
