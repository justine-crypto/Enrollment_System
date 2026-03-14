import { useState } from 'react'
import { mockCourses } from '../../data/mockData.js'
import { Search, Plus, BookOpen, Users, Clock, MoreHorizontal } from 'lucide-react'

const STATUS_BADGE = { active: 'badge-green', inactive: 'badge-amber', archived: 'badge-slate' }

export default function CoursesPage() {
  const [search, setSearch]     = useState('')
  const [filter, setFilter]     = useState('all')
  const [view, setView]         = useState('grid')
  const [courses, setCourses]   = useState(mockCourses)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ title: '', code: '', department: '', credits: 3, max_capacity: 30, instructor: '', schedule: '', status: 'active' })

  const filtered = courses.filter(c => {
    const q = search.toLowerCase()
    const matchSearch = !q || `${c.title} ${c.code} ${c.department} ${c.instructor}`.toLowerCase().includes(q)
    const matchFilter = filter === 'all' || c.department === filter
    return matchSearch && matchFilter
  })

  const departments = [...new Set(courses.map(c => c.department))]

  const addCourse = () => {
    if (!form.title || !form.code) return
    setCourses(prev => [...prev, { ...form, id: Date.now(), enrolled: 0, credits: Number(form.credits), max_capacity: Number(form.max_capacity) }])
    setShowModal(false)
    setForm({ title: '', code: '', department: '', credits: 3, max_capacity: 30, instructor: '', schedule: '', status: 'active' })
  }

  const capacityPct = (c) => Math.round((c.enrolled / c.max_capacity) * 100)

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search courses..." className="input-field pl-10" />
        </div>
        <div className="flex gap-2">
          <select value={filter} onChange={e => setFilter(e.target.value)} className="input-field w-auto">
            <option value="all">All Departments</option>
            {departments.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          {/* View toggle */}
          <div className="flex rounded-xl border border-slate-200 overflow-hidden">
            {['grid', 'list'].map(v => (
              <button key={v} onClick={() => setView(v)}
                className={`px-3 py-2 text-xs font-medium transition-colors ${view === v ? 'bg-primary-600 text-white' : 'text-slate-500 hover:bg-slate-50'}`}>
                {v === 'grid' ? '⊞' : '☰'}
              </button>
            ))}
          </div>
          <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 whitespace-nowrap">
            <Plus size={16} /> Add Course
          </button>
        </div>
      </div>

      {/* Count */}
      <p className="text-sm text-slate-400">Showing {filtered.length} course{filtered.length !== 1 ? 's' : ''}</p>

      {/* Grid View */}
      {view === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(c => {
            const pct = capacityPct(c)
            const isFull = pct >= 90
            return (
              <div key={c.id} className="card p-5 hover:shadow-md transition-all duration-200 group">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-xs font-mono text-primary-500 font-semibold">{c.code}</span>
                    <h3 className="font-semibold text-slate-800 text-sm mt-0.5 leading-snug">{c.title}</h3>
                  </div>
                  <span className={`badge ${STATUS_BADGE[c.status]}`}>{c.status}</span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <BookOpen size={12} /> {c.department}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Users size={12} /> {c.instructor}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Clock size={12} /> {c.schedule}
                  </div>
                </div>

                {/* Capacity bar */}
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-400">Capacity</span>
                    <span className={`font-semibold ${isFull ? 'text-red-500' : 'text-slate-600'}`}>
                      {c.enrolled}/{c.max_capacity}
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all ${isFull ? 'bg-red-400' : pct > 70 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                      style={{ width: `${pct}%` }} />
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                  <span className="text-xs text-slate-400">{c.credits} credit{c.credits !== 1 ? 's' : ''}</span>
                  <button className="btn-ghost text-xs py-1 px-2">View Details</button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* List View */}
      {view === 'list' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  {['Course', 'Department', 'Instructor', 'Schedule', 'Credits', 'Capacity', 'Status', ''].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map(c => (
                  <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium text-slate-700">{c.title}</p>
                      <p className="text-xs font-mono text-primary-500">{c.code}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">{c.department}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{c.instructor}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{c.schedule}</td>
                    <td className="px-4 py-3 text-xs text-slate-700 font-medium">{c.credits}</td>
                    <td className="px-4 py-3 text-xs text-slate-500">{c.enrolled}/{c.max_capacity}</td>
                    <td className="px-4 py-3"><span className={`badge ${STATUS_BADGE[c.status]}`}>{c.status}</span></td>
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
        </div>
      )}

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 animate-fade-up max-h-[90vh] overflow-y-auto">
            <h2 className="font-display text-xl font-bold text-slate-800 mb-5">Add New Course</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Course Title *</label>
                <input value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} className="input-field" placeholder="Introduction to Programming" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Course Code *</label>
                  <input value={form.code} onChange={e => setForm(f => ({...f, code: e.target.value}))} className="input-field" placeholder="CS101" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Department</label>
                  <input value={form.department} onChange={e => setForm(f => ({...f, department: e.target.value}))} className="input-field" placeholder="Computer Science" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Credits</label>
                  <input type="number" min={1} max={10} value={form.credits} onChange={e => setForm(f => ({...f, credits: e.target.value}))} className="input-field" />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Max Capacity</label>
                  <input type="number" min={1} value={form.max_capacity} onChange={e => setForm(f => ({...f, max_capacity: e.target.value}))} className="input-field" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Instructor</label>
                <input value={form.instructor} onChange={e => setForm(f => ({...f, instructor: e.target.value}))} className="input-field" placeholder="Dr. Juan Dela Cruz" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Schedule</label>
                <input value={form.schedule} onChange={e => setForm(f => ({...f, schedule: e.target.value}))} className="input-field" placeholder="MWF 8:00-9:00 AM" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors">Cancel</button>
              <button onClick={addCourse} className="flex-1 btn-primary">Add Course</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
