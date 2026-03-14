import { useState } from 'react'
import { Save, Bell, Shield, Database, Globe, Palette, User } from 'lucide-react'

const sections = [
  { id: 'profile',       label: 'Profile',        icon: User },
  { id: 'notifications', label: 'Notifications',  icon: Bell },
  { id: 'security',      label: 'Security',       icon: Shield },
  { id: 'system',        label: 'System',         icon: Database },
  { id: 'appearance',    label: 'Appearance',     icon: Palette },
  { id: 'api',           label: 'API / Laravel',  icon: Globe },
]

function Toggle({ checked, onChange }) {
  return (
    <button onClick={() => onChange(!checked)}
      className={`w-10 h-5 rounded-full transition-all duration-200 relative flex-shrink-0 ${checked ? 'bg-primary-500' : 'bg-slate-200'}`}>
      <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${checked ? 'left-5.5 translate-x-0.5' : 'left-0.5'}`} />
    </button>
  )
}

export default function SettingsPage() {
  const [active, setActive]   = useState('profile')
  const [saved, setSaved]     = useState(false)
  const [profile, setProfile] = useState({ name: 'Admin User', email: 'admin@edu.ph', phone: '09171234567', role: 'Administrator', institution: 'EduEnroll University' })
  const [notifs, setNotifs]   = useState({ email: true, enrollment: true, grades: false, reports: true, system: false })
  const [apiUrl, setApiUrl]   = useState('http://localhost:8000/api')
  const [apiToken, setApiToken] = useState('••••••••••••••••••••••••••••••••')

  const save = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="animate-fade-in flex gap-6 flex-col lg:flex-row">
      {/* Sidebar nav */}
      <div className="card p-3 lg:w-52 flex-shrink-0 h-fit">
        <nav className="space-y-0.5">
          {sections.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActive(id)}
              className={`sidebar-link w-full ${active === id ? 'active' : ''}`}>
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Content panel */}
      <div className="flex-1 card p-6 space-y-6">
        {/* Profile */}
        {active === 'profile' && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-800">Profile Settings</h2>
              <p className="text-slate-400 text-xs mt-0.5">Manage your administrator account details</p>
            </div>
            <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
              <div className="w-16 h-16 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-700 text-xl font-bold">
                AD
              </div>
              <div>
                <button className="btn-primary text-xs py-1.5 px-3">Change Photo</button>
                <p className="text-xs text-slate-400 mt-1.5">JPG, PNG up to 2MB</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Full Name',    key: 'name',        type: 'text' },
                { label: 'Email',        key: 'email',       type: 'email' },
                { label: 'Phone',        key: 'phone',       type: 'tel' },
                { label: 'Role',         key: 'role',        type: 'text' },
                { label: 'Institution',  key: 'institution', type: 'text' },
              ].map(({ label, key, type }) => (
                <div key={key} className={key === 'institution' ? 'sm:col-span-2' : ''}>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">{label}</label>
                  <input type={type} value={profile[key]}
                    onChange={e => setProfile(p => ({...p, [key]: e.target.value}))}
                    className="input-field" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notifications */}
        {active === 'notifications' && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-800">Notification Preferences</h2>
              <p className="text-slate-400 text-xs mt-0.5">Choose what alerts you receive</p>
            </div>
            <div className="space-y-4">
              {[
                { key: 'email',      label: 'Email Notifications',     sub: 'Receive alerts via email' },
                { key: 'enrollment', label: 'New Enrollment Alerts',   sub: 'Notify when a student enrolls' },
                { key: 'grades',     label: 'Grade Submissions',       sub: 'Alert when grades are posted' },
                { key: 'reports',    label: 'Weekly Reports',          sub: 'Auto-generate weekly summaries' },
                { key: 'system',     label: 'System Maintenance',      sub: 'Alerts for downtime and updates' },
              ].map(({ key, label, sub }) => (
                <div key={key} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-slate-700">{label}</p>
                    <p className="text-xs text-slate-400">{sub}</p>
                  </div>
                  <Toggle checked={notifs[key]} onChange={v => setNotifs(n => ({...n, [key]: v}))} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Security */}
        {active === 'security' && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-800">Security Settings</h2>
              <p className="text-slate-400 text-xs mt-0.5">Manage your password and authentication</p>
            </div>
            <div className="space-y-4">
              {['Current Password', 'New Password', 'Confirm New Password'].map(label => (
                <div key={label}>
                  <label className="text-xs font-medium text-slate-500 mb-1.5 block">{label}</label>
                  <input type="password" className="input-field" placeholder="••••••••" />
                </div>
              ))}
              <div className="rounded-xl p-4 bg-amber-50 border border-amber-100">
                <p className="text-xs text-amber-700 font-medium">Password Requirements</p>
                <ul className="text-xs text-amber-600 mt-1.5 space-y-0.5 list-disc list-inside">
                  <li>At least 8 characters</li>
                  <li>One uppercase letter</li>
                  <li>One number or symbol</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* System */}
        {active === 'system' && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-800">System Settings</h2>
              <p className="text-slate-400 text-xs mt-0.5">Global enrollment system configuration</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">Institution Name</label>
                <input className="input-field" defaultValue="EduEnroll University" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">Academic Year</label>
                <input className="input-field" defaultValue="2024–2025" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">Current Semester</label>
                <select className="input-field">
                  <option>1st Semester</option>
                  <option>2nd Semester</option>
                  <option>Summer</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">Max Units Per Student</label>
                <input type="number" className="input-field" defaultValue={24} />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">Institution Address</label>
                <input className="input-field" defaultValue="123 University Ave, Davao City, Philippines" />
              </div>
            </div>
          </div>
        )}

        {/* Appearance */}
        {active === 'appearance' && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-800">Appearance</h2>
              <p className="text-slate-400 text-xs mt-0.5">Customize the look and feel</p>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 mb-3 block">Theme</label>
              <div className="grid grid-cols-3 gap-3">
                {['Light', 'Dark', 'System'].map(t => (
                  <button key={t} className={`rounded-xl p-4 border-2 text-sm font-medium transition-all ${t === 'Light' ? 'border-primary-500 text-primary-700 bg-primary-50' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 mb-3 block">Accent Color</label>
              <div className="flex gap-3">
                {['#db2777','#7c3aed','#0ea5e9','#10b981','#f59e0b','#ef4444'].map(c => (
                  <button key={c} style={{ background: c }}
                    className={`w-8 h-8 rounded-xl transition-transform hover:scale-110 active:scale-95 ${c === '#db2777' ? 'ring-2 ring-offset-2 ring-primary-400' : ''}`} />
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 mb-1.5 block">Font Size</label>
              <select className="input-field w-auto">
                <option>Small</option>
                <option selected>Medium</option>
                <option>Large</option>
              </select>
            </div>
          </div>
        )}

        {/* API / Laravel */}
        {active === 'api' && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-800">API Configuration</h2>
              <p className="text-slate-400 text-xs mt-0.5">Connect to your Laravel REST API backend</p>
            </div>
            <div className="rounded-xl p-4 bg-sky-50 border border-sky-100">
              <p className="text-xs text-sky-700 font-medium">Laravel Backend Integration</p>
              <p className="text-xs text-sky-600 mt-1">This frontend is pre-configured to connect to a Laravel API. Update the base URL below to point to your deployed backend.</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">API Base URL</label>
                <input value={apiUrl} onChange={e => setApiUrl(e.target.value)} className="input-field font-mono text-xs" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-1.5 block">Bearer Token (Sanctum)</label>
                <input value={apiToken} onChange={e => setApiToken(e.target.value)} className="input-field font-mono text-xs" type="password" />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 mb-3 block">API Endpoints</label>
                <div className="rounded-xl overflow-hidden border border-slate-200">
                  {[
                    ['POST', '/api/auth/login',       'Authenticate user'],
                    ['GET',  '/api/students',          'List all students'],
                    ['GET',  '/api/courses',           'List all courses'],
                    ['POST', '/api/enrollments',       'Create enrollment'],
                    ['GET',  '/api/enrollments/reports','Enrollment stats'],
                  ].map(([method, path, desc]) => (
                    <div key={path} className="flex items-center gap-3 px-4 py-2.5 border-b border-slate-100 last:border-0">
                      <span className={`text-xs font-mono font-bold w-10 flex-shrink-0 ${method === 'GET' ? 'text-emerald-600' : 'text-amber-600'}`}>{method}</span>
                      <span className="text-xs font-mono text-slate-600 flex-1">{path}</span>
                      <span className="text-xs text-slate-400">{desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Save button */}
        <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
          <button onClick={save} className="btn-primary flex items-center gap-2">
            <Save size={15} /> Save Changes
          </button>
          {saved && <span className="text-sm text-emerald-600 font-medium animate-fade-in">✓ Saved successfully!</span>}
        </div>
      </div>
    </div>
  )
}
