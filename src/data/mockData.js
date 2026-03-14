// ─── STUDENTS ───────────────────────────────────────────────────────────────
export const mockStudents = [
  { id: 1, student_id: 'STU-001', first_name: 'Aria', last_name: 'Santos',      email: 'aria.santos@edu.ph',      phone: '09171234567', status: 'active',    gpa: 3.8, year_level: 3, avatar: 'AS' },
  { id: 2, student_id: 'STU-002', first_name: 'Marco', last_name: 'Reyes',      email: 'marco.reyes@edu.ph',      phone: '09181234568', status: 'active',    gpa: 3.5, year_level: 2, avatar: 'MR' },
  { id: 3, student_id: 'STU-003', first_name: 'Luna',  last_name: 'Villanueva', email: 'luna.v@edu.ph',           phone: '09191234569', status: 'active',    gpa: 3.9, year_level: 4, avatar: 'LV' },
  { id: 4, student_id: 'STU-004', first_name: 'Ethan', last_name: 'Cruz',       email: 'ethan.cruz@edu.ph',       phone: '09201234570', status: 'inactive',  gpa: 2.8, year_level: 1, avatar: 'EC' },
  { id: 5, student_id: 'STU-005', first_name: 'Sofia', last_name: 'Mendoza',    email: 'sofia.m@edu.ph',          phone: '09211234571', status: 'active',    gpa: 3.6, year_level: 2, avatar: 'SM' },
  { id: 6, student_id: 'STU-006', first_name: 'Liam',  last_name: 'Aquino',     email: 'liam.aquino@edu.ph',      phone: '09221234572', status: 'graduated', gpa: 3.7, year_level: 4, avatar: 'LA' },
  { id: 7, student_id: 'STU-007', first_name: 'Mia',   last_name: 'Tan',        email: 'mia.tan@edu.ph',          phone: '09231234573', status: 'active',    gpa: 4.0, year_level: 3, avatar: 'MT' },
  { id: 8, student_id: 'STU-008', first_name: 'Noah',  last_name: 'Garcia',     email: 'noah.garcia@edu.ph',      phone: '09241234574', status: 'active',    gpa: 3.2, year_level: 1, avatar: 'NG' },
]

// ─── COURSES ─────────────────────────────────────────────────────────────────
export const mockCourses = [
  { id: 1, code: 'CS101', title: 'Introduction to Programming',      department: 'Computer Science', credits: 3, max_capacity: 40, enrolled: 38, instructor: 'Dr. Reyes',    status: 'active',   schedule: 'MWF 8:00-9:00 AM' },
  { id: 2, code: 'CS201', title: 'Data Structures & Algorithms',     department: 'Computer Science', credits: 3, max_capacity: 35, enrolled: 30, instructor: 'Prof. Santos',  status: 'active',   schedule: 'TTH 10:00-11:30 AM' },
  { id: 3, code: 'CS301', title: 'Web Development',                  department: 'Computer Science', credits: 3, max_capacity: 30, enrolled: 28, instructor: 'Dr. Cruz',      status: 'active',   schedule: 'MWF 1:00-2:00 PM' },
  { id: 4, code: 'MATH101', title: 'Calculus I',                     department: 'Mathematics',      credits: 4, max_capacity: 45, enrolled: 42, instructor: 'Dr. Lim',       status: 'active',   schedule: 'MTWF 7:00-8:00 AM' },
  { id: 5, code: 'ENG101', title: 'Technical Writing',               department: 'English',          credits: 2, max_capacity: 40, enrolled: 35, instructor: 'Prof. Bautista', status: 'active',   schedule: 'TTH 1:00-2:30 PM' },
  { id: 6, code: 'CS401', title: 'Machine Learning Fundamentals',    department: 'Computer Science', credits: 3, max_capacity: 25, enrolled: 20, instructor: 'Dr. Dela Cruz', status: 'active',   schedule: 'TTH 3:00-4:30 PM' },
  { id: 7, code: 'IT201', title: 'Database Management Systems',      department: 'Information Tech', credits: 3, max_capacity: 35, enrolled: 33, instructor: 'Prof. Ramos',   status: 'active',   schedule: 'MWF 10:00-11:00 AM' },
  { id: 8, code: 'CS201L', title: 'Data Structures Laboratory',      department: 'Computer Science', credits: 1, max_capacity: 20, enrolled: 18, instructor: 'Prof. Santos',  status: 'active',   schedule: 'F 1:00-4:00 PM' },
]

// ─── ENROLLMENTS ─────────────────────────────────────────────────────────────
export const mockEnrollments = [
  { id: 1, student_id: 1, course_id: 1, student: 'Aria Santos',      course: 'Introduction to Programming', semester: '1st', year: 2024, status: 'enrolled',  grade: null },
  { id: 2, student_id: 1, course_id: 4, student: 'Aria Santos',      course: 'Calculus I',                  semester: '1st', year: 2024, status: 'enrolled',  grade: null },
  { id: 3, student_id: 2, course_id: 2, student: 'Marco Reyes',      course: 'Data Structures & Algorithms',semester: '1st', year: 2024, status: 'enrolled',  grade: null },
  { id: 4, student_id: 3, course_id: 3, student: 'Luna Villanueva',   course: 'Web Development',             semester: '1st', year: 2024, status: 'completed', grade: '1.25' },
  { id: 5, student_id: 5, course_id: 1, student: 'Sofia Mendoza',    course: 'Introduction to Programming', semester: '1st', year: 2024, status: 'enrolled',  grade: null },
  { id: 6, student_id: 7, course_id: 6, student: 'Mia Tan',          course: 'Machine Learning Fundamentals',semester:'1st', year: 2024, status: 'enrolled',  grade: null },
  { id: 7, student_id: 8, course_id: 4, student: 'Noah Garcia',      course: 'Calculus I',                  semester: '1st', year: 2024, status: 'dropped',   grade: null },
  { id: 8, student_id: 2, course_id: 7, student: 'Marco Reyes',      course: 'Database Management Systems', semester: '1st', year: 2024, status: 'enrolled',  grade: null },
]

// ─── DASHBOARD STATS ─────────────────────────────────────────────────────────
export const dashboardStats = {
  totalStudents:    248,
  activeStudents:   204,
  totalCourses:      32,
  totalEnrollments: 876,
  completionRate:  87.4,
  newThisMonth:      18,
}

// ─── CHART DATA ──────────────────────────────────────────────────────────────
export const enrollmentTrend = [
  { month: 'Aug', enrollments: 120, completed: 95 },
  { month: 'Sep', enrollments: 145, completed: 110 },
  { month: 'Oct', enrollments: 130, completed: 118 },
  { month: 'Nov', enrollments: 160, completed: 140 },
  { month: 'Dec', enrollments: 90,  completed: 88 },
  { month: 'Jan', enrollments: 175, completed: 155 },
  { month: 'Feb', enrollments: 188, completed: 162 },
  { month: 'Mar', enrollments: 200, completed: 178 },
]

export const departmentData = [
  { name: 'Computer Science', value: 42, fill: '#db2777' },
  { name: 'Mathematics',      value: 18, fill: '#f472b6' },
  { name: 'Information Tech', value: 22, fill: '#0ea5e9' },
  { name: 'English',          value: 10, fill: '#10b981' },
  { name: 'Others',           value: 8,  fill: '#f59e0b' },
]

export const gradeDistribution = [
  { grade: '1.0', count: 28 },
  { grade: '1.25', count: 45 },
  { grade: '1.5', count: 62 },
  { grade: '1.75', count: 58 },
  { grade: '2.0', count: 40 },
  { grade: '2.25', count: 30 },
  { grade: '2.5', count: 20 },
  { grade: '3.0', count: 12 },
  { grade: 'INC', count: 8 },
]

export const semesterComparison = [
  { semester: '1st Sem 2022', enrolled: 520, completed: 460 },
  { semester: '2nd Sem 2022', enrolled: 580, completed: 510 },
  { semester: '1st Sem 2023', enrolled: 640, completed: 590 },
  { semester: '2nd Sem 2023', enrolled: 700, completed: 648 },
  { semester: '1st Sem 2024', enrolled: 780, completed: 720 },
]

// ─── RECENT ACTIVITY ─────────────────────────────────────────────────────────
export const recentActivity = [
  { id: 1, type: 'enrollment', message: 'Aria Santos enrolled in CS301',          time: '2 min ago',  color: 'text-primary-600' },
  { id: 2, type: 'grade',      message: 'Grade updated for Luna Villanueva',       time: '15 min ago', color: 'text-emerald-600' },
  { id: 3, type: 'student',    message: 'New student Noah Garcia registered',      time: '1 hr ago',   color: 'text-sky-600' },
  { id: 4, type: 'drop',       message: 'Noah Garcia dropped MATH101',             time: '2 hr ago',   color: 'text-amber-600' },
  { id: 5, type: 'course',     message: 'CS401 capacity updated to 25',            time: '3 hr ago',   color: 'text-slate-500' },
]

// ─── CHATBOT RESPONSES ───────────────────────────────────────────────────────
export const chatbotResponses = {
  default: "I'm EduBot, your enrollment assistant! I can help you with student info, course details, enrollment procedures, and system navigation. What do you need?",
  help: "I can help you with:\n• 📋 Checking enrollment status\n• 👤 Student information lookup\n• 📚 Course availability\n• 📊 Generating reports\n• ⚙️ System settings\n\nJust ask me anything!",
  enrollment: "To enroll a student:\n1. Go to **Enrollment** in the sidebar\n2. Click **New Enrollment**\n3. Select the student and course\n4. Choose semester & year\n5. Confirm enrollment\n\nNeed more details?",
  students: `We currently have **${dashboardStats.totalStudents}** registered students, **${dashboardStats.activeStudents}** of whom are active this semester.`,
  courses: `There are **${mockCourses.length}** active courses available across ${[...new Set(mockCourses.map(c => c.department))].length} departments.`,
  reports: "You can generate reports from the **Reports** section. Available reports include:\n• Enrollment summary\n• Grade distribution\n• Department analytics\n• Semester comparison",
}