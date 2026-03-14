import { useState } from 'react'
import { mockStudents } from '../../data/mockData.js'
import { Search, Plus, Filter, Mail, Phone, MoreHorizontal, UserCheck, UserX, GraduationCap } from 'lucide-react'

const STATUS_BADGE = {
  active:    'badge-green',
  inactive:  'badge-amber',
  graduated: 'badge-slate',
}

export default function StudentsPage() {
  const [search, setSearch]     = useState('')
  const [filter, setFilter]     = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [students, setStudents] = useState(mockStudents)
  const [form, setForm]         = useState({ first_name: '', last_name: '', email: '', phone: '', status: 'active' })

  const filtered = students.filter(s => {
    const q = search.toLowerCase()
    const matchSearch = !q || `${s.first_name} ${s.last_name} ${s.email} ${s.student_id}`.toLowerCase().includes(q)
    const matchFilter = filter === 'all' || s.status === filter
    return matchSearch && matchFilter
  })

  const addStudent = () => {
    if (!form.first_name || !form.last_name || !form.email) return
    const newS = { ...form, id: Date.now(), student_id: `STU-${String(students.length + 1).padStart(3,'0')}`, gpa: 0, year_level: 1, avatar: `${form.first_name[0]}${form.last_name[0]}` }
    setStudents(prev => [...prev, newS])
    setShowModal(false)
    setForm({ first_name: '', last_name: '', email: '', phone: '', status: 'active' })
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, email, or student ID..."
            className="input-field pl-10" />
        </div>
        <div className="flex gap-2">
          <select value={filter} onChange={e => setFilter(e.target.value)}
            className="input-field w-auto pr-8">
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="graduated">Graduated</option>
          </select>
          <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 whitespace-nowrap">
            <Plus size={16} /> Add Student
          </button>
        </div>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: UserCheck,     label: 'Active',    value: students.filter(s => s.status === 'active').length,    color: 'text-emerald-600 bg-emerald-50' },
          { icon: UserX,         label: 'Inactive',  value: students.filter(s => s.status === 'inactive').length,  color: 'text-amber-600 bg-amber-50' },
          { icon: GraduationCap, label: 'Graduated', value: students.filter(s => s.status === 'graduated').length, color: 'text-sky-600 bg-sky-50' },
        ].map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="card p-4 flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl ${color.split(' ')[1]} flex items-center justify-center`}>
              <Icon size={18} className={color.split(' ')[0]} />
            </div>
            <div>
              <p className="font-display text-xl font-bold text-slate-800">{value}</p>
              <p className="text-slate-400 text-xs">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                {['Student', 'ID', 'Contact', 'GPA', 'Year', 'Status', ''].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-12 text-slate-400 text-sm">No students found.</td></tr>
              ) : filtered.map(s => (
                <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center text-primary-700 text-xs font-bold flex-shrink-0">
                        {s.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-700">{s.first_name} {s.last_name}</p>
                        <p className="text-xs text-slate-400">{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-mono text-slate-500">{s.student_id}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{s.phone}</td>
                  <td className="px-4 py-3">
                    <span className={`text-sm font-bold ${s.gpa >= 3.5 ? 'text-emerald-600' : s.gpa >= 2.5 ? 'text-amber-600' : 'text-red-500'}`}>
                      {s.gpa > 0 ? s.gpa.toFixed(1) : '—'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">{s.year_level}</td>
                  <td className="px-4 py-3">
                    <span className={`badge ${STATUS_BADGE[s.status]}`}>{s.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100">
                      <MoreHorizontal size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-slate-100 bg-slate-50">
          <p className="text-xs text-slate-400">Showing {filtered.length} of {students.length} students</p>
        </div>
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-fade-up">
            <h2 className="font-display text-xl font-bold text-slate-800 mb-5">Add New Student</h2>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">First Name *</label>
                  <input value={form.first_name} onChange={e => setForm(f => ({...f, first_name: e.target.value}))} className="input-field" placeholder="Juan" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Last Name *</label>
                  <input value={form.last_name} onChange={e => setForm(f => ({...f, last_name: e.target.value}))} className="input-field" placeholder="Dela Cruz" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Email *</label>
                <input value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} className="input-field" placeholder="juan@edu.ph" type="email" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Phone</label>
                <input value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} className="input-field" placeholder="09XX-XXX-XXXX" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Status</label>
                <select value={form.status} onChange={e => setForm(f => ({...f, status: e.target.value}))} className="input-field">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors">Cancel</button>
              <button onClick={addStudent} className="flex-1 btn-primary">Add Student</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
