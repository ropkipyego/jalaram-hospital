// Blog Service for Jalaram Hospital
// Provides persistent storage in localStorage with fallback to default 2026 health articles.
// Allows users & hospital staff to Create, Read, Update, Delete, and Publish blogs dynamically.

const STORAGE_KEY = 'jalaram_hospital_blogs_v2'

export const DEFAULT_BLOG_ARTICLES = [
  {
    id: 'blog-1',
    title: 'SHA (Social Health Authority) Healthcare Access Guide at Jalaram Hospital',
    slug: 'sha-healthcare-access-guide-jalaram',
    date: '2026-10-15',
    category: 'Public Health',
    author: 'Hospital Administration & Insurance Desk',
    readTime: '4 min read',
    image: '/assets/hospital-about-hero.jpg',
    featured: true,
    status: 'published',
    excerpt: 'A step-by-step patient walkthrough on utilizing your Social Health Authority (SHA) coverage for outpatient, inpatient, and emergency services at Jalaram Hospital, Nakuru.',
    content: `
      <p>As Kenya transitions to the <strong>Social Health Authority (SHA)</strong>, Jalaram Hospital (Saint Christopher Specialized Cure Hospital) is fully prepared to provide seamless, high-quality care to all registered beneficiaries.</p>
      
      <h3>What SHA Covers at Jalaram Hospital:</h3>
      <ul>
        <li><strong>Primary Healthcare Fund:</strong> Outpatient consultations, basic laboratory investigations, and essential prescription medications.</li>
        <li><strong>Social Health Insurance Fund (SHIF):</strong> Inpatient ward admissions, surgical interventions, pediatric care, and maternity delivery services.</li>
        <li><strong>Emergency Chronic Illness Fund:</strong> Immediate emergency casualty stabilization, trauma resuscitation, and critical care in our 24/7 Casualty & ICU.</li>
      </ul>

      <h3>What to Bring for Your SHA Visit:</h3>
      <ol>
        <li>Original Kenyan National Identity Card (or birth certificate for dependents).</li>
        <li>Your active SHA registration confirmation (SMS or SHA portal membership number).</li>
        <li>Any previous medical records, prescriptions, or referral slips if applicable.</li>
      </ol>

      <p>Our dedicated <strong>Insurance & SHA Help Desk</strong> is stationed right at our main reception entrance on the Nakuru-Nairobi Highway in Hyrax. Our officers are on standby 24/7 to assist with biometric verification and benefit authorization. You can reach the desk directly at <strong>+254 726 100 462</strong>.</p>
    `
  },
  {
    id: 'blog-2',
    title: 'New High-Resolution 128-Slice CT Scan & Diagnostic Imaging Center',
    slug: 'new-ct-scan-imaging-center',
    date: '2026-09-28',
    category: 'Equipment Update',
    author: 'Dr. Joseph Mwangi (Head of Radiology)',
    readTime: '3 min read',
    image: '/assets/radiology-hero.jpg',
    featured: true,
    status: 'published',
    excerpt: 'Jalaram Hospital expands its radiology wing with high-speed multislice CT imaging, color doppler ultrasound, and digital radiography for instant clinical diagnoses.',
    content: `
      <p>Prompt and accurate diagnosis is the cornerstone of effective healthcare. Jalaram Hospital is pleased to announce the commissioning of our upgraded <strong>High-Resolution Diagnostic Imaging Suite</strong>.</p>
      
      <h3>Key Diagnostic Capabilities:</h3>
      <ul>
        <li><strong>Cranial & Brain CT:</strong> Rapid detection of stroke, trauma, vascular anomalies, and neurological emergencies.</li>
        <li><strong>Chest & Abdominal Scans:</strong> Detailed multi-planar imaging for oncology staging, internal injuries, and pulmonary conditions.</li>
        <li><strong>Musculoskeletal & Orthopedic Imaging:</strong> 3D bone reconstructions for precise fracture reduction and joint replacements.</li>
        <li><strong>4D Obstetric Ultrasound:</strong> Real-time fetal monitoring and detailed developmental assessments for expectant mothers.</li>
      </ul>

      <p>Our certified radiographers and consultant radiologists provide same-day digital reporting. For referring clinicians and patients, digital copies are delivered securely via cloud access or immediate film/CD printout.</p>
    `
  },
  {
    id: 'blog-3',
    title: 'Comprehensive Oncology Care & Early Cancer Screening Initiatives',
    slug: 'comprehensive-oncology-care-cancer-screening',
    date: '2026-09-10',
    category: 'Community Health',
    author: 'Dr. Wanda (Consultant Oncologist)',
    readTime: '5 min read',
    image: '/assets/oncology-video-poster.jpg',
    featured: false,
    status: 'published',
    excerpt: 'Empowering families across Nakuru with early detection, modern chemotherapy suites, and compassionate palliative oncological care.',
    content: `
      <p>Cancer detected early is cancer that can be defeated. The Oncology Clinic at Jalaram Hospital continues to champion accessible cancer screening across Nakuru County and the Great Rift Valley.</p>

      <h3>Available Screening Packages:</h3>
      <ul>
        <li><strong>Breast Health:</strong> Clinical examinations, ultrasound, and diagnostic mammography guidance.</li>
        <li><strong>Cervical Cancer:</strong> Pap smear, HPV testing, and Visual Inspection with Acetic Acid (VIA/VILI).</li>
        <li><strong>Prostate Screening:</strong> Total PSA blood test and physician urological review for men aged 40 and above.</li>
        <li><strong>Colorectal & GI Screening:</strong> Stool occult blood testing and high-definition video endoscopy.</li>
      </ul>

      <p>Our dedicated day-care Chemotherapy Suite is designed with patient comfort in mind, featuring recliner infusion beds, dedicated oncology nursing, and comprehensive pain management protocols.</p>
    `
  },
  {
    id: 'blog-4',
    title: 'Extended Pediatrics & Newborn Clinic Hours for Working Parents',
    slug: 'extended-pediatrics-newborn-clinic-hours',
    date: '2026-08-25',
    category: 'Service Update',
    author: 'Dr. Stella (Lead Pediatrician)',
    readTime: '3 min read',
    image: '/assets/pediatrics-video-poster.jpg',
    featured: false,
    status: 'published',
    excerpt: 'To accommodate working parents, our child wellness clinics and vaccination centers now operate late evenings with weekend pediatrician coverage.',
    content: `
      <p>Balancing work schedules and children's healthcare needs should never be a dilemma. Jalaram Hospital has officially extended outpatient pediatrics clinic hours.</p>

      <h3>New Pediatrics Schedule:</h3>
      <ul>
        <li><strong>Monday to Friday:</strong> 7:30 AM to 8:00 PM (Consultant clinics & immunization).</li>
        <li><strong>Saturdays:</strong> 8:00 AM to 6:00 PM.</li>
        <li><strong>Sundays & Public Holidays:</strong> 9:00 AM to 4:00 PM (Emergency pediatrics is 24/7).</li>
      </ul>

      <p>All KEPI (Kenya Expanded Programme on Immunization) vaccines as well as specialized optional childhood vaccines (Rotavirus, Pneumococcal, Chickenpox, HPV) are kept in continuous cold-chain storage and available on demand.</p>
    `
  },
  {
    id: 'blog-5',
    title: 'Advancements in Minimally Invasive & Laparoscopic Surgery',
    slug: 'minimally-invasive-laparoscopic-surgery',
    date: '2026-08-05',
    category: 'Staff Update',
    author: 'Surgical Department',
    readTime: '4 min read',
    image: '/assets/surgery.jpg',
    featured: false,
    status: 'published',
    excerpt: 'Smaller incisions, less post-operative pain, and faster recovery times with state-of-the-art laparoscopic equipment at Jalaram Hospital.',
    content: `
      <p>Modern surgery is all about precision and rapid patient recovery. Our theatre complex now performs routine laparoscopic (keyhole) procedures for appendicitis, gallstones, hernias, and gynecological interventions.</p>

      <p>Patients benefit from reduced hospital stays, minimal scarring, and quick return to work and daily activities. Consultations are available throughout the week through our General Surgery Clinic.</p>
    `
  }
]

export const AVAILABLE_BLOG_IMAGES = [
  { label: 'Hospital Hero / Building', value: '/assets/hospital-about-hero.jpg' },
  { label: 'Surgical Theatre', value: '/assets/surgery.jpg' },
  { label: 'Radiology / CT Scan', value: '/assets/radiology-hero.jpg' },
  { label: 'Pediatrics / Child Health', value: '/assets/pediatrics-video-poster.jpg' },
  { label: 'Oncology / Cancer Care', value: '/assets/oncology-video-poster.jpg' },
  { label: 'Physician / Doctor Consultation', value: '/assets/physician-clinic-hero.jpg' },
  { label: 'Emergency Trauma Ward', value: '/assets/emergency-hero.jpg' },
  { label: 'Dental Clinic', value: '/assets/dental-hero.jpg' },
  { label: 'Clinical Laboratory', value: '/assets/laboratory-hero.jpg' },
  { label: 'Pharmacy Services', value: '/assets/pharmacy-hero.jpg' },
  { label: 'Hospital Building Exterior', value: '/assets/hospital-building.jpg' },
  { label: 'Hospital Reception & Triage', value: '/assets/hospital-reception.jpg' }
]

class BlogService {
  constructor() {
    this.listeners = []
    this.initialize()
  }

  initialize() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_BLOG_ARTICLES))
      }
    } catch (e) {
      console.warn('LocalStorage unavailable for blogService initialization:', e)
    }
  }

  getAllArticles() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed
        }
      }
    } catch (e) {
      console.error('Error reading blogs from localStorage:', e)
    }
    return DEFAULT_BLOG_ARTICLES
  }

  getPublishedArticles() {
    return this.getAllArticles().filter(a => a.status !== 'draft')
  }

  getArticleById(id) {
    const articles = this.getAllArticles()
    return articles.find(a => String(a.id) === String(id) || a.slug === id) || null
  }

  createArticle(data) {
    const articles = this.getAllArticles()
    const newId = `blog-${Date.now()}`
    const slug = (data.title || 'untitled')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

    const newArticle = {
      id: newId,
      slug: slug || newId,
      title: data.title || 'New Health Article',
      date: data.date || new Date().toISOString().split('T')[0],
      category: data.category || 'Public Health',
      author: data.author || 'Jalaram Medical Staff',
      readTime: data.readTime || '3 min read',
      image: data.image || '/assets/hospital-about-hero.jpg',
      featured: Boolean(data.featured),
      status: data.status || 'published',
      excerpt: data.excerpt || '',
      content: data.content || '<p>New article content...</p>'
    }

    const updated = [newArticle, ...articles]
    this._save(updated)
    return newArticle
  }

  updateArticle(id, updatedFields) {
    const articles = this.getAllArticles()
    const index = articles.findIndex(a => String(a.id) === String(id))
    if (index === -1) {
      throw new Error(`Article with ID ${id} not found`)
    }

    const current = articles[index]
    const updated = {
      ...current,
      ...updatedFields,
      id: current.id // Ensure ID remains immutable
    }

    articles[index] = updated
    this._save(articles)
    return updated
  }

  deleteArticle(id) {
    const articles = this.getAllArticles()
    const filtered = articles.filter(a => String(a.id) !== String(id))
    this._save(filtered)
    return true
  }

  resetToDefaults() {
    this._save(DEFAULT_BLOG_ARTICLES)
    return DEFAULT_BLOG_ARTICLES
  }

  subscribe(callback) {
    this.listeners.push(callback)
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback)
    }
  }

  _notify() {
    const articles = this.getAllArticles()
    this.listeners.forEach(cb => {
      try {
        cb(articles)
      } catch (e) {
        console.error('Error in blog subscriber:', e)
      }
    })
  }

  _save(articles) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(articles))
    } catch (e) {
      console.error('Failed to save blogs to localStorage:', e)
    }
    this._notify()
  }
}

export const blogService = new BlogService()
export default blogService
