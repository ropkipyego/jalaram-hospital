// Appointment Service for Jalaram Hospital
// Manages real slot bookings, local persistence, status tracking, and staff dashboard integration.

const STORAGE_KEY = 'jalaram_hospital_appointments_v1'

export const DOCTORS_LIST = [
  {
    id: 'doc-wanda',
    name: 'Dr. Wanda',
    specialty: 'Oncology & Cancer Care',
    department: 'Oncology Clinic',
    qualifications: 'MBChB, MMed (Oncology), Medical Oncology Specialist',
    clinicDays: 'Monday, Wednesday, Friday (9:00 AM - 4:00 PM)',
    image: '/assets/oncology-video-poster.jpg'
  },
  {
    id: 'doc-stella',
    name: 'Dr. Stella',
    specialty: 'Pediatrics & Child Health',
    department: 'Pediatrics Clinic',
    qualifications: 'MBChB, MMed (Pediatrics & Child Health)',
    clinicDays: 'Monday - Saturday (8:00 AM - 5:00 PM)',
    image: '/assets/pediatrics-video-poster.jpg'
  },
  {
    id: 'doc-nganga',
    name: "Dr. Ng'ang'a",
    specialty: 'Obstetrics & Gynecology',
    department: 'Gynecology & Obstetrics',
    qualifications: 'MBChB, MMed (Obstetrics & Gynecology)',
    clinicDays: 'Tuesday, Thursday, Saturday (9:00 AM - 5:00 PM)',
    image: '/assets/gynecology-video-poster.jpg'
  },
  {
    id: 'doc-kimani',
    name: 'Dr. Sarah Kimani',
    specialty: 'Orthopedic & Trauma Surgery',
    department: 'Orthopedics Clinic',
    qualifications: 'MBChB, MMed (Ortho), Fellowship Sports Medicine',
    clinicDays: 'Monday - Friday (9:00 AM - 5:00 PM)',
    image: '/assets/orthopaedic.jpeg'
  },
  {
    id: 'doc-mwangi',
    name: 'Dr. Joseph Mwangi',
    specialty: 'Radiology & Imaging',
    department: 'Radiology & Imaging',
    qualifications: 'MBChB, MMed (Diagnostic Radiology)',
    clinicDays: 'Daily 24/7 On-Call & Scheduled Scans',
    image: '/assets/radiology-hero.jpg'
  },
  {
    id: 'doc-mostafa',
    name: 'Dr. Mostafa',
    specialty: 'Internal Medicine / Consultant Physician',
    department: 'Physician Clinic',
    qualifications: 'MBChB, MMed (Internal Medicine)',
    clinicDays: 'Monday - Friday (8:30 AM - 4:30 PM)',
    image: '/assets/mostafa.png'
  },
  {
    id: 'doc-omondi',
    name: 'Dr. David Omondi',
    specialty: 'ENT (Ear, Nose & Throat Surgery)',
    department: 'ENT Clinic',
    qualifications: 'MBChB, MMed (Otolaryngology)',
    clinicDays: 'Monday, Wednesday, Thursday (9:00 AM - 3:00 PM)',
    image: '/assets/doctor-physician-2.jpg'
  },
  {
    id: 'doc-wambui',
    name: 'Dr. Faith Wambui',
    specialty: 'Dental Surgeon & Oral Health',
    department: 'Dental Clinic',
    qualifications: 'BDS (Dental Surgery), Oral Health Specialist',
    clinicDays: 'Monday - Saturday (8:30 AM - 5:00 PM)',
    image: '/assets/dental-hero.jpg'
  },
  {
    id: 'doc-kipchumba',
    name: 'Dr. Patrick Kipchumba',
    specialty: 'General & Laparoscopic Surgery',
    department: 'Surgery Clinic',
    qualifications: 'MBChB, MMed (General Surgery), FCS (ECSA)',
    clinicDays: 'Tuesday, Thursday, Friday (9:00 AM - 5:00 PM)',
    image: '/assets/surgery.jpg'
  }
]

export const DEPARTMENTS_LIST = [
  { name: 'Physician Clinic', doctor: 'Dr. Mostafa' },
  { name: 'Pediatrics Clinic', doctor: 'Dr. Stella' },
  { name: 'Surgery Clinic', doctor: 'Dr. Patrick Kipchumba' },
  { name: 'Orthopedics Clinic', doctor: 'Dr. Sarah Kimani' },
  { name: 'ENT Clinic', doctor: 'Dr. David Omondi' },
  { name: 'Gynecology & Obstetrics', doctor: "Dr. Ng'ang'a" },
  { name: 'Oncology Clinic', doctor: 'Dr. Wanda' },
  { name: 'Dental Clinic', doctor: 'Dr. Faith Wambui' },
  { name: 'Radiology & Imaging', doctor: 'Dr. Joseph Mwangi' },
  { name: 'Laboratory & Diagnostics', doctor: 'Duty Pathologist' },
  { name: 'Emergency & Critical Care', doctor: 'Emergency Clinician on Duty (24/7)' },
  { name: 'Pharmacy Services', doctor: 'Chief Pharmacist' }
]

export const TIME_SLOTS = [
  '08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
]

// Seed initial demo appointments so the staff dashboard looks realistic immediately
const DEMO_APPOINTMENTS = [
  {
    id: 'JAL-2026-8812',
    firstName: 'Peter',
    lastName: 'Kiprono',
    phone: '0712345678',
    email: 'pkiprono@gmail.com',
    department: 'Orthopedics Clinic',
    doctor: 'Dr. Sarah Kimani',
    preferredDate: new Date().toISOString().split('T')[0],
    preferredTime: '09:30 AM',
    reason: 'Follow-up consultation for knee arthroscopy recovery.',
    isEmergency: false,
    status: 'Confirmed',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: 'JAL-2026-8813',
    firstName: 'Mercy',
    lastName: 'Wanjiru',
    phone: '0722998877',
    email: '',
    department: 'Pediatrics Clinic',
    doctor: 'Dr. Stella',
    preferredDate: new Date().toISOString().split('T')[0],
    preferredTime: '11:00 AM',
    reason: '6-month baby immunization and developmental assessment.',
    isEmergency: false,
    status: 'Confirmed',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
  },
  {
    id: 'JAL-2026-8814',
    firstName: 'Daniel',
    lastName: 'Mutua',
    phone: '0733112233',
    email: 'dmutua@yahoo.com',
    department: 'Physician Clinic',
    doctor: 'Dr. Mostafa',
    preferredDate: new Date().toISOString().split('T')[0],
    preferredTime: '02:30 PM',
    reason: 'Hypertension checkup and routine blood sugar profile.',
    isEmergency: false,
    status: 'Pending',
    createdAt: new Date(Date.now() - 3600000 * 1).toISOString()
  },
  {
    id: 'JAL-2026-8815',
    firstName: 'Grace',
    lastName: 'Chebet',
    phone: '0799445566',
    email: '',
    department: 'Gynecology & Obstetrics',
    doctor: "Dr. Ng'ang'a",
    preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    preferredTime: '10:00 AM',
    reason: 'Routine 2nd trimester antenatal checkup and ultrasound.',
    isEmergency: false,
    status: 'Confirmed',
    createdAt: new Date(Date.now() - 3600000 * 6).toISOString()
  }
]

class AppointmentService {
  constructor() {
    this.listeners = []
    this.initialize()
  }

  initialize() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_APPOINTMENTS))
      }
    } catch (e) {
      console.warn('LocalStorage unavailable for appointment storage:', e)
    }
  }

  getAllAppointments() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) return parsed
      }
    } catch (e) {
      console.error('Error loading appointments:', e)
    }
    return DEMO_APPOINTMENTS
  }

  getAppointmentsByDate(dateStr) {
    return this.getAllAppointments().filter(a => a.preferredDate === dateStr)
  }

  getBookedSlots(dateStr, doctorName) {
    const list = this.getAllAppointments()
    return list
      .filter(a => a.preferredDate === dateStr && a.status !== 'Cancelled' && (!doctorName || a.doctor === doctorName))
      .map(a => a.preferredTime)
  }

  async bookAppointment(data) {
    const appointments = this.getAllAppointments()
    const randomSuffix = Math.floor(1000 + Math.random() * 9000)
    const appointmentId = `JAL-${new Date().getFullYear()}-${randomSuffix}`

    const newAppointment = {
      id: appointmentId,
      firstName: (data.firstName || '').trim(),
      lastName: (data.lastName || '').trim(),
      phone: (data.phone || '').trim(),
      email: (data.email || '').trim(),
      department: data.department || 'Physician Clinic',
      doctor: data.doctor || 'First Available Specialist',
      preferredDate: data.preferredDate || new Date().toISOString().split('T')[0],
      preferredTime: data.preferredTime || '09:00 AM',
      reason: data.reason || 'General medical consultation',
      isEmergency: Boolean(data.isEmergency),
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    }

    const updated = [newAppointment, ...appointments]
    this._save(updated)

    // Attempt optional PHP backend sync if running on cPanel server
    try {
      fetch('/backend/api/appointments.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAppointment)
      }).catch(() => {})
    } catch (e) {}

    return newAppointment
  }

  updateStatus(id, newStatus) {
    const appointments = this.getAllAppointments()
    const index = appointments.findIndex(a => a.id === id)
    if (index !== -1) {
      appointments[index].status = newStatus
      this._save(appointments)
      return appointments[index]
    }
    return null
  }

  rescheduleAppointment(id, newDate, newTime) {
    const appointments = this.getAllAppointments()
    const index = appointments.findIndex(a => a.id === id)
    if (index !== -1) {
      appointments[index].preferredDate = newDate
      appointments[index].preferredTime = newTime
      appointments[index].status = 'Confirmed'
      this._save(appointments)
      return appointments[index]
    }
    return null
  }

  deleteAppointment(id) {
    const appointments = this.getAllAppointments()
    const filtered = appointments.filter(a => a.id !== id)
    this._save(filtered)
    return true
  }

  subscribe(callback) {
    this.listeners.push(callback)
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback)
    }
  }

  _save(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
    } catch (e) {
      console.error('Failed to save appointments:', e)
    }
    this.listeners.forEach(cb => {
      try { cb(list) } catch (e) {}
    })
  }
}

export const appointmentService = new AppointmentService()
export default appointmentService
