import { enrollmentTrend, gradeDistribution, semesterComparison, departmentData } from '../../data/mockData.js'
import { Download, TrendingUp, Award, Users, BookOpen } from 'lucide-react'
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card px-3 py-2 text-xs shadow-lg border border-slate-200">
      <p className="font-semibold text-slate-700 mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>
      ))}
    </div>
  )
}

const summaryCards = [
  { label: 'Total Enrollments', value: '876', change: '+12%', icon: Users,     color: 'text-primary-600 bg-primary-50' },
  { label: 'Completion Rate',   value: '87.4%', change: '+3%', icon: TrendingUp,color: 'text-emerald-600 bg-emerald-50' },
  { label: 'Avg GPA',           value: '3.42', change: '+0.1', icon: Award,     color: 'text-amber-600 bg-amber-50' },
  { label: 'Active Courses',    value: '32',    change: '+4',   icon: BookOpen,  color: 'text-sky-600 bg-sky-50' },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map(({ label, value, change, icon: Icon, color }) => (
          <div key={label} className="stat-card">
            <div className={`w-9 h-9 rounded-xl ${color.split(' ')[1]} flex items-center justify-center mb-2`}>
              <Icon size={18} className={color.split(' ')[0]} />
            </div>
            <p className="font-display text-2xl font-bold text-slate-800">{value}</p>
            <p className="text-slate-500 text-xs">{label}</p>
            <p className="text-emerald-500 text-xs font-medium">{change} from last sem</p>
          </div>
        ))}
      </div>

      {/* Download bar */}
      <div className="card px-5 py-3 flex items-center justify-between">
        <p className="text-sm font-medium text-slate-600">Export Reports</p>
        <div className="flex gap-2">
          {['PDF', 'Excel', 'CSV'].map(fmt => (
            <button key={fmt} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
              <Download size={12} /> {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Enrollment trend area */}
        <div className="card p-5">
          <div className="mb-4">
            <h3 className="font-semibold text-slate-700 text-sm">Monthly Enrollment Trend</h3>
            <p className="text-slate-400 text-xs">Enrollments vs completions — 2024</p>
          </div>
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={enrollmentTrend}>
              <defs>
                <linearGradient id="eg1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#db2777" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#db2777" stopOpacity={0}    />
                </linearGradient>
                <linearGradient id="eg2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#10b981" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}    />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 12 }} />
              <Area type="monotone" dataKey="enrollments" name="Enrollments" stroke="#db2777" strokeWidth={2} fill="url(#eg1)" dot={{ r: 3, fill: '#db2777' }} />
              <Area type="monotone" dataKey="completed"   name="Completed"   stroke="#10b981" strokeWidth={2} fill="url(#eg2)" dot={{ r: 3, fill: '#10b981' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Semester comparison bar */}
        <div className="card p-5">
          <div className="mb-4">
            <h3 className="font-semibold text-slate-700 text-sm">Semester Comparison</h3>
            <p className="text-slate-400 text-xs">Enrolled vs completed per semester</p>
          </div>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={semesterComparison} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="semester" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 12 }} />
              <Bar dataKey="enrolled"  name="Enrolled"  fill="#db2777" radius={[4,4,0,0]} />
              <Bar dataKey="completed" name="Completed" fill="#10b981" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Grade distribution */}
        <div className="card p-5">
          <div className="mb-4">
            <h3 className="font-semibold text-slate-700 text-sm">Grade Distribution</h3>
            <p className="text-slate-400 text-xs">Number of students per grade</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={gradeDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="grade" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Students" radius={[4,4,0,0]}>
                {gradeDistribution.map((_, i) => (
                  <Cell key={i} fill={i < 4 ? '#db2777' : i < 7 ? '#f472b6' : '#fca5a5'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Department pie */}
        <div className="card p-5">
          <div className="mb-4">
            <h3 className="font-semibold text-slate-700 text-sm">Department Distribution</h3>
            <p className="text-slate-400 text-xs">Course share by department</p>
          </div>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="55%" height={200}>
              <PieChart>
                <Pie data={departmentData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {departmentData.map((entry, i) => <Cell key={i} fill={entry.fill} stroke="none" />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {departmentData.map(d => (
                <div key={d.name} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: d.fill }} />
                  <span className="text-xs text-slate-500 flex-1 truncate">{d.name}</span>
                  <span className="text-xs font-bold text-slate-700">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
