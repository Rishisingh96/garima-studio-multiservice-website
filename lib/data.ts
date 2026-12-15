export interface ServiceSubItem {
  name: string
  detail: string
}

export interface WorkflowStep {
  step: string
  title: string
  description: string
}

export interface ServiceFaq {
  question: string
  answer: string
}

export interface Package {
  name: string
  price: string
  features: string[]
  popular?: boolean
}

export interface Service {
  id: string
  index: string
  title: string
  hindiTitle: string
  shortDescription: string
  description: string
  image: string
  imageAlt: string
  contactType: 'studio' | 'development'
  features: string[]
  subServices: ServiceSubItem[]
  workflow: WorkflowStep[]
  packages: Package[]
  faqs: ServiceFaq[]
  relatedIds: string[]
}

export type PortfolioCategory =
  | 'all'
  | 'websites'
  | 'software-projects'
  | 'digital-designs'
  | 'photography'
  | 'wedding'
  | 'videography'
  | 'mobile-apps'

export interface RealProject {
  id: string
  title: string
  category: 'websites' | 'software-projects'
  categoryLabel: string
  tier: string
  status: string
  shortDescription: string
  tags: string[]
  liveUrl?: string | null
  githubUrl?: string | null
  relatedServiceId: string
  featuredOnHome?: boolean
}

export interface Inquiry {
  id: string
  name: string
  phone: string
  service: string
  message: string
  createdAt: string
  contacted: boolean
}

export const STUDIO_INFO = {
  name: 'Garima Studio',
  brandMark: 'GarimaStudio',
  establishedYear: 2008,
  hindiTagline: 'फ़ोटो से वेबसाइट तक, सब एक जगह',
  heroHeadline: 'From Photography to Digital Innovation.',
  heroHindiSubheadline: 'आपके हर क्रिएटिव और डिजिटल काम का एक भरोसेमंद साथी।',
  closingStatement:
    'GARIMA STUDIO — From Photography to Websites, Software & Digital Innovation.',
  studioPhoneDisplay: '+91 9838630282',
  studioPhoneRaw: '919838630282',
  devPhoneDisplay: '+91 7800017055',
  devPhoneRaw: '917800017055',
  email: 'garimastudiodev@gmail.com',
  devEmail: 'rishisinghdev98@gmail.com',
  shortLocation: 'Kudraha, Basti, Uttar Pradesh',
  fullAddress: 'Garima Studio, Kudraha, Basti, Uttar Pradesh 272301',
  instagramUrl: 'https://www.instagram.com/garima_studio_0282/',
  instagramHandle: '@garima_studio_0282',
  developerPortfolioUrl: 'https://rishi-singh-portfolio.vercel.app/',
  developerGithubUrl: 'https://github.com/Rishisingh96',
  developerLinkedinUrl: 'https://www.linkedin.com/in/rishi-singh-in',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Garima+Studio+Kudraha+Basti+Uttar+Pradesh+272301',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Kudraha%2C%20Basti%2C%20Uttar%20Pradesh%20272301&t=&z=14&ie=UTF8&iwloc=&output=embed',
} as const

export const DEVELOPER_PROFILE = {
  name: 'Rishi Singh',
  role: 'Full Stack Developer with AI',
  summary:
    'Building fast websites, backend APIs, business accounting/ERP dashboards, and AI-enabled applications using React.js, Next.js, TypeScript, Node.js, Express, Python FastAPI, Java Spring Boot, PostgreSQL, MongoDB, and Gemini AI.',
  coreStacks: [
    'Next.js & React.js',
    'TypeScript & Tailwind CSS',
    'Node.js & Express.js',
    'Python FastAPI & Java Spring Boot',
    'PostgreSQL, MongoDB & MySQL',
    'Gemini AI & LangChain / LangGraph',
  ],
} as const

export const LEGACY_SERVICE_REDIRECTS: Record<string, string> = {
  'wedding-booking': 'videography-events',
  'photo-shooting': 'photography',
  'party-event-booking': 'videography-events',
  'bulero-booking': 'additional-services',
  'bolero-booking': 'additional-services',
  'album-services': 'photography',
  'banner-card-designing': 'advertising-printing',
}

export const services: Service[] = [
  {
    id: 'photography',
    index: '01',
    title: 'Photography',
    hindiTitle: 'फ़ोटोग्राफ़ी, एडिटिंग और एल्बम',
    shortDescription:
      'Photo editing & retouching, background removal, old damaged photo restoration, photo colorization, photo albums, and custom frames.',
    description:
      'Since 2008, Garima Studio has been Kudraha & Basti’s trusted photography craft studio. From crisp portraits and clean background replacements to restoring torn black-and-white family prints into vivid color memories, every photo is finished carefully.',
    image: '/image/Album.jpg',
    imageAlt: 'Printed wedding photo album and studio photography craft',
    contactType: 'studio',
    features: [
      'Photo Editing and Retouching',
      'Background Removal and Replacement',
      'Old and Damaged Photo Restoration',
      'Photo Colorization',
      'Photo Albums',
      'Custom Photo Frames',
    ],
    subServices: [
      {
        name: 'Photo Editing and Retouching',
        detail:
          'Natural skin tone balancing, lighting correction, and blemish cleanup for portraits and events.',
      },
      {
        name: 'Background Removal and Replacement',
        detail:
          'Clean cutouts for studio portraits, ID/document photos, products, and custom scenes.',
      },
      {
        name: 'Old and Damaged Photo Restoration',
        detail:
          'Careful digital repair of faded, creased, water-stained, or torn vintage family prints.',
      },
      {
        name: 'Photo Colorization',
        detail:
          'Realistic, respectful color restoration for treasured black-and-white ancestral photographs.',
      },
      {
        name: 'Photo Albums',
        detail:
          'Custom-designed wedding and family photobooks with matte, glossy, or metallic archival pages.',
      },
      {
        name: 'Custom Photo Frames',
        detail:
          'Wall-ready framed portraits and gift frames sized to your home or event.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Visit or Share on WhatsApp',
        description:
          'Bring physical prints to Kudraha studio or send photos on WhatsApp (+91 9838630282).',
      },
      {
        step: '02',
        title: 'Edit, Restore or Shoot',
        description:
          'We perform studio shoots, retouching, colorization, or album layout design.',
      },
      {
        step: '03',
        title: 'Proof Review',
        description:
          'Review preview images on WhatsApp and request adjustments before printing.',
      },
      {
        step: '04',
        title: 'Print, Frame & Deliver',
        description:
          'Collect crisp prints, framed photos, or bound albums along with digital files.',
      },
    ],
    packages: [
      {
        name: 'Editing & Restoration',
        price: 'Call / WhatsApp for Quote',
        features: [
          'Photo retouching & background change',
          'Old & damaged print restoration',
          'Black & white photo colorization',
          'Digital + print delivery option',
        ],
      },
      {
        name: 'Albums & Framing',
        price: 'Call / WhatsApp for Quote',
        popular: true,
        features: [
          'Custom wedding & family album layout',
          'Matte, glossy or metallic finish sheets',
          'Protective album box',
          'Custom photo framing',
        ],
      },
      {
        name: 'Studio Portrait Shoot',
        price: 'Call / WhatsApp for Quote',
        features: [
          'Studio or local outdoor shoot',
          'Professional lighting & posing',
          'Edited high-resolution photos',
          'Print & digital copies',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you restore a physically torn or faded old photograph?',
        answer:
          'Yes. Bring the physical print to Garima Studio in Kudraha or send a clear photo/scan on WhatsApp so we can restore missing parts and colorize it if needed.',
      },
      {
        question: 'Do you design albums for photos clicked elsewhere?',
        answer:
          'Yes, share your existing wedding or family photos and we handle full retouching, sheet design, printing, and binding.',
      },
    ],
    relatedIds: ['videography-events', 'advertising-printing', 'digital-invitations'],
  },
  {
    id: 'videography-events',
    index: '02',
    title: 'Videography & Events',
    hindiTitle: 'शादी, इवेंट और सिनेमैटिक वीडियोग्राफ़ी',
    shortDescription:
      'Wedding photography & cinematic videography, Haldi to Vidaai coverage, birthday & party events, drone shoots, and short reels.',
    description:
      'Complete celebration coverage crafted with warmth and storytelling. From traditional Haldi, Mehendi, Baraat, and Vidaai rituals to energetic birthdays, aerial drone shots, and share-ready Instagram & WhatsApp reels.',
    image: '/image/Drone.jpg',
    imageAlt: 'Aerial drone view of illuminated wedding celebration venue',
    contactType: 'studio',
    features: [
      'Wedding Photography and Cinematic Videography',
      'Haldi to Vidaai Coverage',
      'Birthday Photography and Videography',
      'Party and Event Coverage',
      'Drone Photography and Videography',
      'Short Reels for Instagram and WhatsApp',
    ],
    subServices: [
      {
        name: 'Wedding Photography and Cinematic Videography',
        detail:
          'Candid moments, traditional coverage, multi-camera video, and cinematic wedding films.',
      },
      {
        name: 'Haldi to Vidaai Coverage',
        detail:
          'Complete multi-day coverage of Haldi, Mehendi, Tilak, Baraat, Jaimala, Pheras, and Vidaai.',
      },
      {
        name: 'Birthday Photography and Videography',
        detail:
          'Joyful candid photo and video coverage for kids birthdays and milestone family parties.',
      },
      {
        name: 'Party and Event Coverage',
        detail:
          'Engagements, anniversaries, Mundan, school functions, and community gatherings.',
      },
      {
        name: 'Drone Photography and Videography',
        detail:
          'Aerial views of baraat processions, mandap setups, and grand outdoor celebrations.',
      },
      {
        name: 'Short Reels for Instagram and WhatsApp',
        detail:
          'Crisp vertical highlight reels edited with music for instant family and social sharing.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Date & Venue Discussion',
        description:
          'Share ceremony dates, events, and venue location around Basti or nearby towns.',
      },
      {
        step: '02',
        title: 'Crew & Drone Setup',
        description:
          'We plan cameras, lighting, and drone coverage suited to your celebration.',
      },
      {
        step: '03',
        title: 'Full Event Coverage',
        description:
          'Dedicated coverage capturing key rituals and genuine family moments.',
      },
      {
        step: '04',
        title: 'Reels, Film & Album',
        description:
          'Fast short reels followed by your complete edited wedding film and albums.',
      },
    ],
    packages: [
      {
        name: 'Birthday & Family Events',
        price: 'Call / WhatsApp for Quote',
        features: [
          'Event photography & video coverage',
          'Candid family & guest moments',
          'Short highlight reel for WhatsApp',
          'Edited digital photo gallery',
        ],
      },
      {
        name: 'Haldi to Vidaai Wedding',
        price: 'Call / WhatsApp for Quote',
        popular: true,
        features: [
          'Traditional + candid photography',
          'Cinematic wedding film & teaser',
          'Instagram & WhatsApp short reels',
          'Custom wedding photo album',
        ],
      },
      {
        name: 'Full Production + Drone',
        price: 'Call / WhatsApp for Quote',
        features: [
          'Multi-camera photo & video team',
          'Drone aerial photography & video',
          'Complete multi-day ceremony coverage',
          'Premium album & full edited film',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you cover weddings outside Kudraha and Basti?',
        answer:
          'Yes, our team travels across Basti and nearby districts in Uttar Pradesh. Share your venue when enquiring.',
      },
      {
        question: 'Can we book drone shoots or short reels separately?',
        answer:
          'Yes, drone coverage and Instagram/WhatsApp reel editing can be included or booked as needed.',
      },
    ],
    relatedIds: ['photography', 'digital-invitations', 'additional-services'],
  },
  {
    id: 'digital-invitations',
    index: '03',
    title: 'Digital Invitations',
    hindiTitle: 'डिजिटल वेडिंग कार्ड और ग्रीटिंग्स',
    shortDescription:
      'Animated digital wedding invitations, Google Maps integration, calendar & countdown, WhatsApp sharing, and birthday greeting cards.',
    description:
      'Modern digital cards designed for effortless sharing on WhatsApp. From animated wedding invitation videos and clickable Google Maps venue invites with countdowns to personalized birthday cards for adults and kids.',
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&q=80',
    imageAlt: 'Wedding celebration and digital invitation design',
    contactType: 'studio',
    features: [
      'Animated Digital Wedding Invitations',
      'Google Maps Integration in Invitations',
      'Calendar and Countdown',
      'WhatsApp Sharing',
      'Personalized Birthday Greeting Cards',
      'Kids Birthday Invitation Cards',
    ],
    subServices: [
      {
        name: 'Animated Digital Wedding Invitations',
        detail:
          'Custom animated invitation videos and cards with family names, ceremony dates, and music.',
      },
      {
        name: 'Google Maps Integration in Invitations',
        detail:
          'Clickable venue map pins inside digital invites so guests navigate straight to your venue.',
      },
      {
        name: 'Calendar and Countdown',
        detail:
          'Save-the-date calendar reminders and live countdowns for interactive web invitations.',
      },
      {
        name: 'WhatsApp Sharing',
        detail:
          'Lightweight, sharp vertical formats built to preview cleanly across WhatsApp.',
      },
      {
        name: 'Personalized Birthday Greeting Cards',
        detail:
          'Photo-personalized digital wishes and milestone cards for friends and family.',
      },
      {
        name: 'Kids Birthday Invitation Cards',
        detail:
          'Fun, colorful themed invitations with child portrait, party schedule, and venue map link.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Send Details on WhatsApp',
        description:
          'Share names, dates, venue location pin, and photos on +91 9838630282.',
      },
      {
        step: '02',
        title: 'Choose Style',
        description:
          'Pick traditional royal, modern minimal, or kids celebration themes.',
      },
      {
        step: '03',
        title: 'Verify Draft',
        description:
          'Check Hindi/English spellings, timings, and Google Maps link accuracy.',
      },
      {
        step: '04',
        title: 'Ready to Forward',
        description:
          'Receive your HD video, clickable PDF, or live invite link for WhatsApp.',
      },
    ],
    packages: [
      {
        name: 'Birthday & Kids Cards',
        price: 'Call / WhatsApp for Quote',
        features: [
          'Personalized photo & custom theme',
          'Digital card or short animated video',
          'WhatsApp-ready vertical layout',
        ],
      },
      {
        name: 'Animated Wedding Invite',
        price: 'Call / WhatsApp for Quote',
        popular: true,
        features: [
          'Multi-function animated invite (Haldi, Baraat, Reception)',
          'Hindi or English typography',
          'Music & WhatsApp-optimized video + PDF',
        ],
      },
      {
        name: 'Smart Interactive Invite',
        price: 'Call / WhatsApp for Quote',
        features: [
          'Custom web invitation link',
          'Live event countdown timer',
          'One-tap Google Maps venue button',
          'Add-to-Calendar support',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can guests open Google Maps directly from the invitation?',
        answer:
          'Yes! Both clickable PDF invites and web invitations include a direct Google Maps button for your venue.',
      },
      {
        question: 'Can cards be made in Hindi?',
        answer:
          'Yes, we create invitations in clean Hindi (Devanagari), English, or bilingual formats.',
      },
    ],
    relatedIds: ['videography-events', 'advertising-printing', 'additional-services'],
  },
  {
    id: 'advertising-printing',
    index: '04',
    title: 'Advertising & Printing',
    hindiTitle: 'विज्ञापन, 3D प्रोडक्ट वीडियो और बैनर प्रिंटिंग',
    shortDescription:
      'Product photography and advertising videos, 3D product advertisement videos, banner printing, and wedding & event banners.',
    description:
      'Promote your shop, product, or celebration effectively. We produce commercial product photography, 3D product advertisement videos for social media, and crisp large-format flex & event banners.',
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80',
    imageAlt: 'Commercial printing and creative design studio',
    contactType: 'studio',
    features: [
      'Product Photography and Advertising Videos',
      '3D Product Advertisement Videos',
      'Banner Printing',
      'Wedding and Event Banners',
    ],
    subServices: [
      {
        name: 'Product Photography and Advertising Videos',
        detail:
          'Clean catalog photography and promotional short videos for retail shops and local brands.',
      },
      {
        name: '3D Product Advertisement Videos',
        detail:
          'Dynamic 3D product showcase videos built to grab attention on Instagram, YouTube, and WhatsApp.',
      },
      {
        name: 'Banner Printing',
        detail:
          'Sharp shop signboards, flex banners, festival hoardings, and promotional standees.',
      },
      {
        name: 'Wedding and Event Banners',
        detail:
          'Custom welcome boards, stage backdrops, and ceremony banners printed to exact sizes.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Brief & Size',
        description:
          'Share product details, brand message, or exact banner dimensions.',
      },
      {
        step: '02',
        title: 'Design or 3D Shoot',
        description:
          'We design print layouts, photograph items, or produce your 3D ad video.',
      },
      {
        step: '03',
        title: 'Approval',
        description:
          'Confirm spelling, pricing, phone numbers, and colors before final output.',
      },
      {
        step: '04',
        title: 'Print or Video Delivery',
        description:
          'Pick up finished banners in Kudraha or receive ready-to-post ad videos.',
      },
    ],
    packages: [
      {
        name: 'Wedding & Event Banners',
        price: 'Call / WhatsApp for Quote',
        features: [
          'Welcome & stage backdrop design',
          'Couple photo & event details',
          'High-clarity flex printing',
        ],
      },
      {
        name: 'Shop & Business Banners',
        price: 'Call / WhatsApp for Quote',
        popular: true,
        features: [
          'Commercial shop board & flex design',
          'Clean branding & Hindi/English copy',
          'Print + social media graphic formats',
        ],
      },
      {
        name: 'Product & 3D Ad Video',
        price: 'Call / WhatsApp for Quote',
        features: [
          'Product shoot or 3D motion ad video',
          'Promotional music & titles',
          'Reels & WhatsApp ready export',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you handle both graphic design and printing?',
        answer:
          'Yes, we handle everything from layout design and photo editing to finished flex/banner printing.',
      },
    ],
    relatedIds: ['website-development', 'digital-invitations', 'photography'],
  },
  {
    id: 'additional-services',
    index: '05',
    title: 'Additional Services',
    hindiTitle: 'बायोडाटा, गूगल मैप्स और बोलेरो बुकिंग',
    shortDescription:
      'Marriage biodata design, Google Business Profile / Google Maps listing assistance, and Bolero booking.',
    description:
      'Practical local services under the same roof in Kudraha, Basti—dignified marriage biodata designs, Google Business Profile setup so customers find your shop on Google Maps, and dependable Bolero booking for weddings and travel.',
    image:
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=900&q=80',
    imageAlt: 'Bolero travel and local studio utility services',
    contactType: 'studio',
    features: [
      'Marriage Biodata Design',
      'Google Business Profile / Google Maps Listing Assistance',
      'Bolero Booking',
    ],
    subServices: [
      {
        name: 'Marriage Biodata Design',
        detail:
          'Clean, respectful Hindi or English biodata PDFs and printable layouts with portrait placement.',
      },
      {
        name: 'Google Business Profile / Google Maps Listing Assistance',
        detail:
          'Complete shop listing setup, category selection, photos, and verification guidance on Google Maps.',
      },
      {
        name: 'Bolero Booking',
        detail:
          'Dependable Mahindra Bolero booking for weddings, baraat, family travel, and local/outstation trips.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Call or WhatsApp',
        description:
          'Reach +91 9838630282 with biodata details, shop info, or travel dates.',
      },
      {
        step: '02',
        title: 'Confirm Requirements',
        description:
          'Select biodata layout, Maps profile info, or confirm Bolero availability & route.',
      },
      {
        step: '03',
        title: 'Fast Delivery',
        description:
          'Receive same-day biodata PDF, guided Maps setup, or scheduled vehicle pickup.',
      },
    ],
    packages: [
      {
        name: 'Marriage Biodata Design',
        price: 'Call / WhatsApp for Quote',
        features: [
          'Hindi or English clean template',
          'Photo editing & placement',
          'WhatsApp PDF + printable file',
        ],
      },
      {
        name: 'Google Maps Listing Help',
        price: 'Call / WhatsApp for Quote',
        popular: true,
        features: [
          'Google Business Profile setup',
          'Phone, hours & category setup',
          'Shop photo upload & verification help',
        ],
      },
      {
        name: 'Bolero Booking',
        price: 'Call / WhatsApp for Quote',
        features: [
          'Wedding & family travel',
          'Experienced driver',
          'Local & outstation availability',
        ],
      },
    ],
    faqs: [
      {
        question: 'How quickly can I receive a Marriage Biodata PDF?',
        answer:
          'Most biodata designs are prepared the same day once you share your details and photo on WhatsApp.',
      },
      {
        question: 'Can you help list my shop in Basti on Google Maps?',
        answer:
          'Yes, we assist local businesses, clinics, and shops with setting up and optimizing their Google Business Profile.',
      },
    ],
    relatedIds: ['digital-invitations', 'website-development', 'videography-events'],
  },
  {
    id: 'website-development',
    index: '06',
    title: 'Website Development',
    hindiTitle: 'स्टैटिक, डायनामिक और कस्टम वेबसाइट डेवलपमेंट',
    shortDescription:
      'Static business websites, dynamic websites with admin panels, full business management websites, and custom web development.',
    description:
      'Modern, fast, mobile-first websites engineered using production stacks like Next.js, React.js, TypeScript, Node.js, Python FastAPI, and Java Spring Boot. Backed by real delivered platforms across ePaper publishing, e-commerce, and B2B portals.',
    image: '/image/Dashbord.jpg',
    imageAlt: 'Modern web development dashboard and responsive interface',
    contactType: 'development',
    features: [
      'Static Business Websites',
      'Dynamic Websites with Admin Panels',
      'Full Business Management Websites',
      'Custom Website Development',
    ],
    subServices: [
      {
        name: 'Static Business Websites',
        detail:
          'Fast, SEO-friendly websites for restaurants, clinics, schools, and local businesses (like TenderlyYours).',
      },
      {
        name: 'Dynamic Websites with Admin Panels',
        detail:
          'Manage content, editions, products, and enquiry leads from a secure admin dashboard (like Mahabharat Path ePaper).',
      },
      {
        name: 'Full Business Management Websites',
        detail:
          'Integrated customer storefronts + payments + role-based operations dashboards (like StudioNest & SkillBridge LMS).',
      },
      {
        name: 'Custom Website Development',
        detail:
          'Custom Next.js, MERN, FastAPI, or Spring Boot platforms with AI assistants, Razorpay, and real-time updates.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Requirement Call',
        description:
          'Discuss your business goals directly with Rishi Singh on +91 7800017055.',
      },
      {
        step: '02',
        title: 'UI & Architecture Plan',
        description:
          'Clean mobile-first page structure, SEO setup, and database/admin planning.',
      },
      {
        step: '03',
        title: 'Full-Stack Development',
        description:
          'Built with modern TypeScript, React/Next.js, REST APIs, and tested security.',
      },
      {
        step: '04',
        title: 'Deploy & Support',
        description:
          'Live domain/SSL launch, admin training, and reliable ongoing support.',
      },
    ],
    packages: [
      {
        name: 'Static Business Website',
        price: 'Call / WhatsApp for Quote',
        features: [
          'Responsive multi-section / multi-page site',
          'WhatsApp & Call enquiry integration',
          'Local SEO & Google Maps setup',
          'Fast static loading',
        ],
      },
      {
        name: 'Dynamic + Admin Panel',
        price: 'Call / WhatsApp for Quote',
        popular: true,
        features: [
          'Public site + secure Admin Dashboard',
          'Update products, gallery, or posts anytime',
          'Database-backed lead inbox',
          'Role-based access control',
        ],
      },
      {
        name: 'Full Business / Custom Platform',
        price: 'Call / WhatsApp for Quote',
        features: [
          'Custom workflows & multi-role dashboards',
          'Razorpay payment & AI chatbot integration',
          'REST API & database architecture',
          'Dedicated technical support',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I see live websites you have already built?',
        answer:
          'Yes! Check our Portfolio page for live production websites including Mahabharat Path ePaper, StudioNest, SkillBridge LMS, and DigiChakshu, or view the full developer portfolio at rishi-singh-portfolio.vercel.app.',
      },
      {
        question: 'Who should I contact for website development?',
        answer:
          'Call or WhatsApp our Development Desk directly at +91 7800017055.',
      },
    ],
    relatedIds: ['software-app-development', 'advertising-printing', 'additional-services'],
  },
  {
    id: 'software-app-development',
    index: '07',
    title: 'Software & Mobile App Development',
    hindiTitle: 'बिज़नेस सॉफ़्टवेयर, बिलिंग और एंड्रॉइड ऐप',
    shortDescription:
      'Business management software, multi-store management systems, inventory/billing/accounting systems, Android apps, and custom business applications.',
    description:
      'Practical, battle-tested business software engineered for real wholesale, retail, and multi-branch operations. Proven through live production platforms like B2B Accounting Software (Sales, Purchase, Inventory, GST) and Diamond Batteries multi-shop management.',
    image: '/image/Dashbord.jpg',
    imageAlt: 'Business software analytics dashboard on desktop monitor',
    contactType: 'development',
    features: [
      'Business Management Software',
      'Multi-Store Management Systems',
      'Inventory, Billing and Accounting Systems',
      'Android App Development',
      'Custom Business Applications',
    ],
    subServices: [
      {
        name: 'Business Management Software',
        detail:
          'End-to-end operations dashboards with staff roles (RBAC), JWT security, and real-time updates.',
      },
      {
        name: 'Multi-Store Management Systems',
        detail:
          'Track claims, stock, sales, and operations across multiple shop branches from one console.',
      },
      {
        name: 'Inventory, Billing and Accounting Systems',
        detail:
          'GST-ready sales, purchase, expense, inventory, and party ledger systems (like our live B2B Accounting platform).',
      },
      {
        name: 'Android App Development',
        detail:
          'Custom Android applications for customer ordering, field teams, and owner dashboards.',
      },
      {
        name: 'Custom Business Applications',
        detail:
          'Tailored software, AI automation, and computer-vision/alert tools built around your workflow.',
      },
    ],
    workflow: [
      {
        step: '01',
        title: 'Workflow Understanding',
        description:
          'Discuss your billing, stock, branch, or mobile app needs on +91 7800017055.',
      },
      {
        step: '02',
        title: 'System Design',
        description:
          'Plan database models, user permissions, invoice formats, and clean operator screens.',
      },
      {
        step: '03',
        title: 'Build & Testing',
        description:
          'Develop and test calculations, security, real-time sync, and responsive/Android UX.',
      },
      {
        step: '04',
        title: 'Launch & Training',
        description:
          'Deploy to cloud/devices, onboard your staff, and provide ongoing support.',
      },
    ],
    packages: [
      {
        name: 'Inventory & Billing System',
        price: 'Call / WhatsApp for Quote',
        features: [
          'Sales, purchase & GST billing',
          'Stock tracking & low-stock alerts',
          'Expenses & financial reports',
          'Role-based staff login',
        ],
      },
      {
        name: 'Multi-Store Operations Suite',
        price: 'Call / WhatsApp for Quote',
        popular: true,
        features: [
          'Multi-shop unified dashboard',
          'Real-time branch stock & claims sync',
          'Accounting & party ledgers',
          'Secure JWT & RBAC authentication',
        ],
      },
      {
        name: 'Android App & Custom Build',
        price: 'Call / WhatsApp for Quote',
        features: [
          'Custom Android application',
          'Connected web admin & API backend',
          'AI / WhatsApp / notification integrations',
          'Tailored to your exact business',
        ],
      },
    ],
    faqs: [
      {
        question: 'Have you built live accounting or multi-shop software already?',
        answer:
          'Yes! Our developer portfolio includes live production systems like B2B Accounting Software (Sales, Purchase, Expenses, Inventory, GST) and the Diamond Batteries multi-shop platform.',
      },
      {
        question: 'Can software be customized for my shop or wholesale business?',
        answer:
          'Yes, every module—from invoice print formats to staff permissions and reports—is customized to fit how your business actually operates.',
      },
    ],
    relatedIds: ['website-development', 'advertising-printing', 'additional-services'],
  },
]

export const portfolioCategories: {
  id: PortfolioCategory
  label: string
}[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'websites', label: 'Websites' },
  { id: 'software-projects', label: 'Software Projects' },
  { id: 'digital-designs', label: 'Digital Designs' },
  { id: 'photography', label: 'Photography' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'videography', label: 'Videography' },
  { id: 'mobile-apps', label: 'Mobile Apps' },
]

/**
 * Verified real projects sourced directly from Rishi Singh's portfolio
 * (https://rishi-singh-portfolio.vercel.app/).
 */
export const realProjects: RealProject[] = [
  {
    id: 'b2b-accounting-software',
    title: 'B2B Accounting & Inventory Software',
    category: 'software-projects',
    categoryLabel: 'Full Business Software',
    tier: 'Production Live',
    status: 'Live',
    shortDescription:
      'Live B2B accounting and financial dashboard for wholesale businesses covering Sales, Purchase, Expenses, Inventory, GST, Reports, RBAC, JWT, and real-time updates.',
    tags: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'RBAC', 'GST'],
    liveUrl: 'https://accounting.webixinfotech.com/',
    githubUrl: null,
    relatedServiceId: 'software-app-development',
    featuredOnHome: true,
  },
  {
    id: 'mahabharat-path-epaper',
    title: 'Mahabharat Path ePaper',
    category: 'websites',
    categoryLabel: 'Dynamic Website',
    tier: 'Next.js + FastAPI',
    status: 'Live',
    shortDescription:
      'Live digital newspaper ePaper platform built with Next.js and Python FastAPI featuring edition-wise weekly editions, an online reader, and SEO optimization.',
    tags: ['Next.js', 'React.js', 'Python', 'FastAPI', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://epaper.mahabharatpath.com/',
    githubUrl: null,
    relatedServiceId: 'website-development',
    featuredOnHome: true,
  },
  {
    id: 'diamond-battery-platform',
    title: 'Diamond Batteries — Multi-Shop Platform',
    category: 'software-projects',
    categoryLabel: 'Multi-Store System',
    tier: 'Production Live',
    status: 'Live',
    shortDescription:
      'Completed & live end-to-end Battery Management System tracking claims, faulty units, multi-shop operations, RBAC, JWT auth, and real-time Socket.IO updates.',
    tags: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'JWT', 'RBAC', 'Socket.IO'],
    liveUrl: 'https://stagebattery.webixinfotech.in/login',
    githubUrl: null,
    relatedServiceId: 'software-app-development',
    featuredOnHome: true,
  },
  {
    id: 'digichakshu',
    title: 'DigiChakshu — Banking, AI & Voice Platform',
    category: 'websites',
    categoryLabel: 'Full Business + AI Web',
    tier: 'Production Live',
    status: 'Live',
    shortDescription:
      'Live banking & AI digital assistant platform featuring 33 financial calculators, Gemini API AI + voice capabilities, RBAC, JWT, Socket.IO, and MongoDB.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Gemini API', 'Socket.IO'],
    liveUrl: 'https://digichakshu.in/',
    githubUrl: null,
    relatedServiceId: 'website-development',
    featuredOnHome: true,
  },
  {
    id: 'studionest',
    title: 'StudioNest — Studio & Custom Print Platform',
    category: 'websites',
    categoryLabel: 'Full-Stack E-Commerce',
    tier: 'TypeScript + AI',
    status: 'Live',
    shortDescription:
      'Full-stack TypeScript e-commerce and studio services platform with custom printing, photo albums, 17+ REST modules, Razorpay payments, and Gemini AI chatbot.',
    tags: ['TypeScript', 'React.js', 'Redux Toolkit', 'Node.js', 'MongoDB', 'Razorpay', 'Gemini AI'],
    liveUrl: 'https://studionest-application.vercel.app/',
    githubUrl: 'https://github.com/Rishisingh96/StudioNest-Application',
    relatedServiceId: 'website-development',
  },
  {
    id: 'skillbridge-lms',
    title: 'SkillBridge LMS',
    category: 'websites',
    categoryLabel: 'Full-Stack SaaS + AI',
    tier: 'MERN + AI',
    status: 'Live',
    shortDescription:
      'Production-ready MERN LMS with Admin/Instructor/Student dashboards, 100+ REST APIs, HLS video streaming, Socket.IO chat, Razorpay payments, and a Gemini AI chatbot.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'JWT', 'OAuth2', 'Razorpay', 'Gemini API'],
    liveUrl: 'https://skillbridgelearnbyrishi.vercel.app/',
    githubUrl: 'https://github.com/Rishisingh96/SkillBridge-LMS',
    relatedServiceId: 'website-development',
  },
  {
    id: 'tenderlyyours-restaurant',
    title: 'TenderlyYours — Restaurant Menu Website',
    category: 'websites',
    categoryLabel: 'Static Website',
    tier: 'Client Static Web',
    status: 'Client Project',
    shortDescription:
      'Responsive static restaurant menu website crafted for a dining client with categorized dishes, clear pricing presentation, SEO, and mobile-first browsing.',
    tags: ['React.js', 'Tailwind CSS', 'Responsive UI', 'SEO'],
    liveUrl: null,
    githubUrl: null,
    relatedServiceId: 'website-development',
  },
  {
    id: 'smart-cctv-ai',
    title: 'Smart CCTV AI Surveillance',
    category: 'software-projects',
    categoryLabel: 'AI & Computer Vision',
    tier: 'FastAPI + LangGraph',
    status: 'In Progress',
    shortDescription:
      'AI-powered security system using OpenCV, YOLO, ByteTrack, FastAPI, PostgreSQL, and a LangGraph AI Agent for intrusion detection and automated WhatsApp/SMS/call alerts.',
    tags: ['Python', 'OpenCV', 'YOLO', 'FastAPI', 'PostgreSQL', 'LangGraph'],
    liveUrl: null,
    githubUrl: 'https://github.com/Rishisingh96/Smart-CCTV-AI',
    relatedServiceId: 'software-app-development',
  },
  {
    id: 'bazaaro',
    title: 'Bazaaro — E-Commerce Suite',
    category: 'software-projects',
    categoryLabel: 'Java Spring Boot + React',
    tier: 'Full Stack',
    status: 'Completed',
    shortDescription:
      'Full-stack e-commerce platform featuring User, Seller, Product, Category, Cart, Coupon, and Order modules with JWT & Google OAuth2 security.',
    tags: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'React.js'],
    liveUrl: null,
    githubUrl: 'https://github.com/Rishisingh96/Bazaaro-app',
    relatedServiceId: 'software-app-development',
  },
  {
    id: 'smart-email-assistant',
    title: 'Smart Email Assistant (Gmail + AI)',
    category: 'software-projects',
    categoryLabel: 'Spring Boot + Gemini AI',
    tier: 'Chrome Extension + API',
    status: 'Completed',
    shortDescription:
      'AI-powered email reply generator integrating with Gmail via a Chrome Extension, Spring Boot backend, React testing UI, and Google Gemini API.',
    tags: ['Java', 'Spring Boot', 'Gemini API', 'React.js', 'Chrome Extension'],
    liveUrl: null,
    githubUrl: 'https://github.com/Rishisingh96/Smart-Email-Assistant-App',
    relatedServiceId: 'software-app-development',
  },
]
