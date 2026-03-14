import { dashboardStats, enrollmentTrend, departmentData, recentActivity, mockStudents } from '../../data/mockData.js'
import WeatherWidget from '../../components/weather/WeatherWidget.jsx'
import ChatbotWidget from '../../components/chatbot/ChatbotWidget.jsx'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { Users, BookOpen, ClipboardList, TrendingUp, UserCheck, Star } from 'lucide-react'

const statCards = [
  { label: 'Total Students',    value: '248',    sub: '+18 this month',  icon: Users,          color: 'text-primary-600', bg: 'bg-primary-50' },
  { label: 'Active Students',   value: '204',    sub: '82% enrollment',  icon: UserCheck,      color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Active Courses',    value: '32',     sub: 'Across 5 depts',  icon: BookOpen,       color: 'text-sky-600',     bg: 'bg-sky-50' },
  { label: 'Total Enrollments', value: '876',    sub: 'This semester',   icon: ClipboardList,  color: 'text-amber-600',   bg: 'bg-amber-50' },
  { label: 'Completion Rate',   value: '87.4%',  sub: '↑ 3% from last',  icon: TrendingUp,     color: 'text-violet-600',  bg: 'bg-violet-50' },
  { label: 'New This Month',    value: '18',     sub: 'New registrations',icon: Star,           color: 'text-rose-600',    bg: 'bg-rose-50' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card px-3 py-2 text-xs shadow-md">
      <p className="font-semibold text-slate-700 mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>
      ))}
    </div>
  )
}

export default function DashboardHome() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map(({ label, value, sub, icon: Icon, color, bg }) => (
          <div key={label} className="stat-card hover:shadow-md transition-shadow">
            <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center mb-2`}>
              <Icon size={18} className={color} />
            </div>
            <div className="font-display text-2xl font-bold text-slate-800">{value}</div>
            <div className="text-slate-500 text-xs font-medium">{label}</div>
            <div className="text-slate-400 text-xs">{sub}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Enrollment trend */}
        <div className="card p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-slate-700 text-sm">Enrollment Trend</h3>
              <p className="text-slate-400 text-xs">Monthly enrollments vs completions</p>
            </div>
            <span className="badge badge-pink">2024</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={enrollmentTrend}>
              <defs>
                <linearGradient id="enrollGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#db2777" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#db2777" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="compGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="enrollments" name="Enrollments" stroke="#db2777" strokeWidth={2} fill="url(#enrollGrad)" dot={false} />
              <Area type="monotone" dataKey="completed"   name="Completed"   stroke="#10b981" strokeWidth={2} fill="url(#compGrad)"  dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Dept pie */}
        <div className="card p-5">
          <div className="mb-4">
            <h3 className="font-semibold text-slate-700 text-sm">By Department</h3>
            <p className="text-slate-400 text-xs">Course distribution</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={departmentData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {departmentData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} stroke="none" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {departmentData.map(d => (
              <div key={d.name} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.fill }} />
                <span className="text-xs text-slate-500 flex-1 truncate">{d.name}</span>
                <span className="text-xs font-semibold text-slate-700">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent activity */}
        <div className="card p-5">
          <h3 className="font-semibold text-slate-700 text-sm mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map(a => (
              <div key={a.id} className="flex gap-3 items-start">
                <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${a.color.replace('text-', 'bg-')}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-600 leading-relaxed">{a.message}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top students */}
        <div className="card p-5">
          <h3 className="font-semibold text-slate-700 text-sm mb-4">Top Students</h3>
          <div className="space-y-3">
            {mockStudents.filter(s => s.status === 'active').sort((a,b) => b.gpa - a.gpa).slice(0,5).map((s, i) => (
              <div key={s.id} className="flex items-center gap-3">
                <span className="text-xs text-slate-400 w-4">{i+1}</span>
                <div className="w-7 h-7 rounded-lg bg-primary-100 flex items-center justify-center text-primary-700 text-xs font-bold flex-shrink-0">
                  {s.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-700 truncate">{s.first_name} {s.last_name}</p>
                  <p className="text-xs text-slate-400">Year {s.year_level}</p>
                </div>
                <span className="text-xs font-bold text-emerald-600">{s.gpa.toFixed(1)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weather */}
        <WeatherWidget />
      </div>

      {/* Chatbot floating */}
      <ChatbotWidget />
    </div>
  )
}
