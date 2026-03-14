import { useState } from 'react'
import { mockEnrollments, mockStudents, mockCourses } from '../../data/mockData.js'
import { Search, Plus, ClipboardCheck, ClipboardX, Clock, MoreHorizontal } from 'lucide-react'

const STATUS_BADGE = {
  enrolled:  'badge-green',
  completed: 'badge-slate',
  dropped:   'badge-red',
  failed:    'badge-red',
}

export default function EnrollmentPage() {
  const [search, setSearch]       = useState('')
  const [filter, setFilter]       = useState('all')
  const [enrollments, setEnrollments] = useState(mockEnrollments)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm]           = useState({ student_id: '', course_id: '', semester: '1st', year: 2024 })
  const [error, setError]         = useState('')

  const filtered = enrollments.filter(e => {
    const q = search.toLowerCase()
    const matchSearch = !q || `${e.student} ${e.course}`.toLowerCase().includes(q)
    const matchFilter = filter === 'all' || e.status === filter
    return matchSearch && matchFilter
  })

  const stats = {
    enrolled:  enrollments.filter(e => e.status === 'enrolled').length,
    completed: enrollments.filter(e => e.status === 'completed').length,
    dropped:   enrollments.filter(e => e.status === 'dropped').length,
  }

  const enroll = () => {
    setError('')
    if (!form.student_id || !form.course_id) { setError('Please select both student and course.'); return }
    const dup = enrollments.find(e => e.student_id === Number(form.student_id) && e.course_id === Number(form.course_id) && e.semester === form.semester && e.year === Number(form.year))
    if (dup) { setError('This student is already enrolled in that course for the selected semester.'); return }
    const student = mockStudents.find(s => s.id === Number(form.student_id))
    const course  = mockCourses.find(c => c.id === Number(form.course_id))
    setEnrollments(prev => [...prev, {
      id: Date.now(), student_id: Number(form.student_id), course_id: Number(form.course_id),
      student: `${student.first_name} ${student.last_name}`,
      course: course.title, semester: form.semester, year: Number(form.year),
      status: 'enrolled', grade: null,
    }])
    setShowModal(false)
    setForm({ student_id: '', course_id: '', semester: '1st', year: 2024 })
  }

  const updateStatus = (id, status) => {
    setEnrollments(prev => prev.map(e => e.id === id ? { ...e, status } : e))
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: ClipboardCheck, label: 'Enrolled',  value: stats.enrolled,  color: 'text-emerald-600 bg-emerald-50' },
          { icon: ClipboardCheck, label: 'Completed', value: stats.completed, color: 'text-sky-600 bg-sky-50' },
          { icon: ClipboardX,     label: 'Dropped',   value: stats.dropped,   color: 'text-red-500 bg-red-50' },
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

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by student or course..." className="input-field pl-10" />
        </div>
        <div className="flex gap-2">
          <select value={filter} onChange={e => setFilter(e.target.value)} className="input-field w-auto">
            <option value="all">All Status</option>
            <option value="enrolled">Enrolled</option>
            <option value="completed">Completed</option>
            <option value="dropped">Dropped</option>
          </select>
          <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2 whitespace-nowrap">
            <Plus size={16} /> New Enrollment
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                {['Student', 'Course', 'Semester', 'Status', 'Grade', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-slate-400 text-sm">No enrollments found.</td></tr>
              ) : filtered.map(e => (
                <tr key={e.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-slate-700">{e.student}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{e.course}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{e.semester} Sem {e.year}</td>
                  <td className="px-4 py-3"><span className={`badge ${STATUS_BADGE[e.status]}`}>{e.status}</span></td>
                  <td className="px-4 py-3 text-sm font-mono text-slate-500">{e.grade || '—'}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {e.status === 'enrolled' && (
                        <>
                          <button onClick={() => updateStatus(e.id, 'completed')}
                            className="text-xs px-2 py-1 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors">
                            Complete
                          </button>
                          <button onClick={() => updateStatus(e.id, 'dropped')}
                            className="text-xs px-2 py-1 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors">
                            Drop
                          </button>
                        </>
                      )}
                      {e.status !== 'enrolled' && (
                        <span className="text-xs text-slate-400 italic">No actions</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-slate-100 bg-slate-50">
          <p className="text-xs text-slate-400">Showing {filtered.length} of {enrollments.length} records</p>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-fade-up">
            <h2 className="font-display text-xl font-bold text-slate-800 mb-5">New Enrollment</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Student *</label>
                <select value={form.student_id} onChange={e => setForm(f => ({...f, student_id: e.target.value}))} className="input-field">
                  <option value="">Select student...</option>
                  {mockStudents.filter(s => s.status === 'active').map(s => (
                    <option key={s.id} value={s.id}>{s.first_name} {s.last_name} — {s.student_id}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1 block">Course *</label>
                <select value={form.course_id} onChange={e => setForm(f => ({...f, course_id: e.target.value}))} className="input-field">
                  <option value="">Select course...</option>
                  {mockCourses.filter(c => c.status === 'active').map(c => (
                    <option key={c.id} value={c.id}>{c.code} — {c.title}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Semester</label>
                  <select value={form.semester} onChange={e => setForm(f => ({...f, semester: e.target.value}))} className="input-field">
                    <option value="1st">1st Semester</option>
                    <option value="2nd">2nd Semester</option>
                    <option value="Summer">Summer</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Year</label>
                  <select value={form.year} onChange={e => setForm(f => ({...f, year: Number(e.target.value)}))} className="input-field">
                    {[2023, 2024, 2025].map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
              </div>
              {error && <p className="text-xs text-red-500 bg-red-50 rounded-xl px-3 py-2">{error}</p>}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => { setShowModal(false); setError('') }} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors">Cancel</button>
              <button onClick={enroll} className="flex-1 btn-primary">Enroll Student</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
