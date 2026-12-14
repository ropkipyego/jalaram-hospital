// Blog Service for Jalaram Hospital
// Local fallback content is based on public hospital social-feed announcements.
// The Node.js CMS remains the source of truth whenever VITE_API_BASE_URL is configured.

const STORAGE_KEY = 'jalaram_hospital_blogs_v2'
const LEGACY_SEED_IDS = new Set(['blog-1', 'blog-2', 'blog-3', 'blog-4', 'blog-5'])

export const DEFAULT_BLOG_ARTICLES = [
  {
    id: 'social-2026-10-12-receptionist',
    title: 'Jalaram Hospital Shares Receptionist Recruitment Announcement',
    slug: 'receptionist-recruitment-announcement-october-2026',
    date: '2026-10-12',
    category: 'Hospital Updates',
    author: 'Jalaram Hospital',
    readTime: '2 min read',
    image: 'https://img5.findhealthclinics.org/275/000/1656024792750002.jpg',
    featured: true,
    status: 'published',
    excerpt: 'Jalaram St. Christopher Specialized Hospital shared a recruitment announcement for a patient-focused receptionist to support the hospital’s front-office team.',
    content: `
      <p>Jalaram St. Christopher Specialized Hospital shared a recruitment announcement on 12 October 2026 for a friendly, professional and patient-focused receptionist.</p>
      <p>The notice highlighted the importance of strong communication, customer service, computer skills and a professional approach. Previous experience in a hospital or medical centre was listed as an advantage.</p>
      <p><strong>Please note:</strong> This article records the announcement shared on the hospital’s public social feed. It does not confirm that the position is still open. Visit our <a href="/careers">Careers page</a> or contact the hospital to confirm current vacancies and application deadlines.</p>
      <p>The recruitment artwork shared by the hospital invites qualified applicants to send a CV and cover letter to admin@jalaram.co.ke. Please contact the hospital to confirm whether applications are still being accepted.</p>
    `
  },
  {
    id: 'social-2026-09-14-painless-labour',
    title: 'Understanding Painless Labour: An Introduction for Expectant Mothers',
    slug: 'understanding-painless-labour-jalaram-hospital',
    date: '2026-09-14',
    category: 'Maternity Care',
    author: 'Jalaram Hospital Maternity Team',
    readTime: '3 min read',
    image: 'https://img3.findhealthclinics.org/540/539/1629470845405397.jpg',
    featured: false,
    status: 'published',
    excerpt: 'A patient-education update introducing painless labour and encouraging expectant mothers to discuss pain-management options with a qualified maternity professional.',
    content: `
      <p>Jalaram Hospital shared maternity-care information about painless labour in September 2026. The update invited expectant mothers to learn about available labour pain-management options.</p>
      <p>Every pregnancy and birth is different. The suitability, benefits and possible risks of any pain-management option should be discussed with a qualified maternity professional after an individual assessment.</p>
      <p>Expectant mothers can contact Jalaram Hospital to ask about maternity consultations, available services and what to expect during delivery.</p>
      <p><strong>For enquiries:</strong> Call <a href="tel:+254726100462">+254 726 100 462</a> or visit the hospital at Hyrax, along the Nairobi–Nakuru Highway, Nakuru.</p>
    `
  },
  {
    id: 'social-2026-09-06-maternity-care',
    title: 'Jalaram Hospital Highlights Its Maternity Care Services',
    slug: 'jalaram-hospital-maternity-care-services',
    date: '2026-09-06',
    category: 'Maternity Care',
    author: 'Jalaram Hospital',
    readTime: '3 min read',
    image: 'https://img5.findhealthclinics.org/057/132/1577811540571328.jpg',
    featured: false,
    status: 'published',
    excerpt: 'A hospital update highlighting maternity support, delivery care and mother-and-baby services at Jalaram St. Christopher Specialized Hospital in Nakuru.',
    content: `
      <p>Jalaram St. Christopher Specialized Hospital highlighted its maternity-care services in a public update shared on 6 September 2026.</p>
      <p>The announcement focused on supporting mothers through delivery and providing care for both mother and baby. Patients are encouraged to speak with the maternity team about antenatal reviews, delivery planning, available services and the care pathway that best fits their needs.</p>
      <p>Service availability, eligibility and fees can change. Please contact the hospital directly for current information rather than relying on prices or offers in older social-media posts.</p>
      <p><strong>For maternity enquiries:</strong> Call <a href="tel:+254726100462">+254 726 100 462</a>. Jalaram Hospital is located at Hyrax, Nairobi–Nakuru Highway, Nakuru.</p>
    `
  },
  {
    id: 'social-2026-07-16-radiographer',
    title: 'Jalaram Shares a Radiographer Recruitment Notice',
    slug: 'radiographer-recruitment-notice-july-2026',
    date: '2026-07-16',
    category: 'Hospital Updates',
    author: 'Jalaram Hospital',
    readTime: '2 min read',
    image: 'https://img5.findhealthclinics.org/057/132/1577811540571328.jpg',
    featured: false,
    status: 'published',
    excerpt: 'A recruitment notice shared by Jalaram highlighted diagnostic imaging experience across CT, X-ray, ultrasound and Doppler services.',
    content: `
      <p>On 16 July 2026, Jalaram St. Christopher Specialized Hospital shared a recruitment notice for a radiographer to support its diagnostic imaging services.</p>
      <p>The post referenced experience with CT, X-ray, ultrasound and Doppler imaging, alongside the relevant professional licence and clinical experience.</p>
      <p>The hospital's recruitment artwork lists CT Scan, X-Ray, Ultrasound and Doppler imaging, a valid radiography licence and at least two years of experience. It describes the opportunity as full-time / locum. Please contact the hospital to confirm whether applications are still being accepted.</p>
    `
  },
  {
    id: 'social-2026-04-28-community-expo',
    title: 'Jalaram Thanks Visitors at the Kingdom Seekers Business Expo',
    slug: 'jalaram-kingdom-seekers-business-expo-april-2026',
    date: '2026-04-28',
    category: 'Community',
    author: 'Jalaram Hospital',
    readTime: '2 min read',
    image: 'https://img3.findhealthclinics.org/061/817/1510676420618174.jpg',
    featured: false,
    status: 'published',
    excerpt: 'Jalaram shared a thank-you message to visitors who connected with the hospital team at the Kingdom Seekers Business Expo.',
    content: `
      <p>Following the Kingdom Seekers Business Expo, Jalaram Hospital shared a message of appreciation to everyone who visited its booth and connected with the team. The photograph accompanying this update shows the hospital team engaging with visitors at the event.</p>
      <p>The hospital described the event as an opportunity to build relationships, meet members of the community and strengthen its commitment to service.</p>
      <p>Thank you to everyone who took time to meet the Jalaram team. We look forward to continuing to serve Nakuru and the surrounding communities.</p>
    `
  }
]

export const AVAILABLE_BLOG_IMAGES = [
  { label: 'Hospital Hero / Building', value: '/assets/hospital-about-hero.jpg' },
  { label: 'Hospital Reception', value: '/assets/hospital-reception.jpg' },
  { label: 'Hospital Building Exterior', value: '/assets/hospital-building.jpg' },
  { label: 'Surgical Theatre', value: '/assets/surgery.jpg' },
  { label: 'Radiology / CT Scan', value: '/assets/radiology-hero.jpg' },
  { label: 'Pediatrics / Child Health', value: '/assets/pediatrics-video-poster.jpg' },
  { label: 'Oncology / Cancer Care', value: '/assets/oncology-video-poster.jpg' },
  { label: 'Physician / Doctor Consultation', value: '/assets/physician-clinic-hero.jpg' },
  { label: 'Emergency Trauma Ward', value: '/assets/emergency-hero.jpg' },
  { label: 'Dental Clinic', value: '/assets/dental-hero.jpg' },
  { label: 'Clinical Laboratory', value: '/assets/laboratory-hero.jpg' },
  { label: 'Pharmacy Services', value: '/assets/pharmacy-hero.jpg' }
]

class BlogService {
  constructor() {
    this.listeners = []
    this.initialize()
  }

  migrateStoredArticles(parsed) {
    const retained = parsed.filter((article) => !LEGACY_SEED_IDS.has(String(article.id)))
    const existingIds = new Set(retained.map((article) => String(article.id)))
    const additions = DEFAULT_BLOG_ARTICLES.filter((article) => !existingIds.has(String(article.id)))
    return [...additions, ...retained]
  }

  initialize() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_BLOG_ARTICLES))
        return
      }
      const parsed = JSON.parse(stored)
      if (Array.isArray(parsed)) {
        const migrated = this.migrateStoredArticles(parsed)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated))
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
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch (e) {
      console.error('Error reading blogs from localStorage:', e)
    }
    return DEFAULT_BLOG_ARTICLES
  }

  getPublishedArticles() {
    return this.getAllArticles().filter((article) => article.status === 'published')
  }

  getArticleById(id) {
    const articles = this.getAllArticles()
    return articles.find((article) => String(article.id) === String(id) || article.slug === id) || null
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
      status: data.status || 'draft',
      excerpt: data.excerpt || '',
      content: data.content || '<p>New article content...</p>'
    }

    this._save([newArticle, ...articles])
    return newArticle
  }

  updateArticle(id, updatedFields) {
    const articles = this.getAllArticles()
    const index = articles.findIndex((article) => String(article.id) === String(id))
    if (index === -1) throw new Error(`Article with ID ${id} not found`)

    const updated = { ...articles[index], ...updatedFields, id: articles[index].id }
    articles[index] = updated
    this._save(articles)
    return updated
  }

  deleteArticle(id) {
    this._save(this.getAllArticles().filter((article) => String(article.id) !== String(id)))
    return true
  }

  resetToDefaults() {
    this._save(DEFAULT_BLOG_ARTICLES)
    return DEFAULT_BLOG_ARTICLES
  }

  subscribe(callback) {
    this.listeners.push(callback)
    return () => { this.listeners = this.listeners.filter((listener) => listener !== callback) }
  }

  _notify() {
    const articles = this.getAllArticles()
    this.listeners.forEach((callback) => {
      try { callback(articles) } catch (e) { console.error('Error in blog subscriber:', e) }
    })
  }

  _save(articles) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(articles)) }
    catch (e) { console.error('Failed to save blogs to localStorage:', e) }
    this._notify()
  }
}

export const blogService = new BlogService()
export default blogService
