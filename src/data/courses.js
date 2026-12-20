export const BUSINESS_INFO = {
  brandName: "Awari's APEX",
  brandSub: 'Spoken English',
  taglineEnglish: 'Way Towards Success',
  taglineMarathi: 'मराठी बोलता येतं ना...! मग इंग्रजी नक्कीच येईल...',
  mentorName: 'Prof. Awari Sir',
  mentorNameMarathi: 'प्रा. आवारी सर',
  mentorCredentialMarathi: 'विदेशात इंग्लिश शिकविण्याचा प्रदीर्घ अनुभव असलेले',
  mentorCredentialEnglish: 'Vast International English Teaching Experience',
  city: 'Sangamner',
  region: 'Sangamner, Ahilyanagar, Maharashtra',
  primaryPhone: '9890099628',
  secondaryPhone: '9763666818',
  whatsappNumber: '919890099628',
};

export const COURSE_CATEGORIES = [
  { id: 'all', label: 'All 12 Programs' },
  { id: 'spoken', label: 'Spoken & Fluency' },
  { id: 'stage', label: 'Stage & Personality' },
  { id: 'career', label: 'Career & Competitive' },
];

export const COURSES = [
  {
    id: 'professional-spoken-english',
    category: 'spoken',
    title: 'Professional Spoken English',
    marathiTitle: 'प्रोफेशनल स्पोकन इंग्लिश',
    badge: 'Most Popular',
    description:
      'Think and speak naturally in English without hesitation. Built for Marathi-medium learners, college students, and working professionals.',
    outcome: 'Daily fluency & real-life conversation',
  },
  {
    id: 'group-discussion',
    category: 'stage',
    title: 'Group Discussion (GD)',
    marathiTitle: 'ग्रुप डिस्कशन',
    badge: 'Campus & Job Ready',
    description:
      'Master structured arguments, active listening, and confident entry-points for campus placements and corporate selection rounds.',
    outcome: 'Stand out in panel discussions',
  },
  {
    id: 'hot-chair-program',
    category: 'stage',
    title: 'Hot Chair Program',
    marathiTitle: 'हॉट चेअर प्रोग्राम',
    badge: 'Apex Signature',
    description:
      'Our signature rapid-response confidence drill that eliminates stage fear and builds instant thinking-on-your-feet ability.',
    outcome: 'Zero hesitation under pressure',
  },
  {
    id: 'public-speaking',
    category: 'stage',
    title: 'Public Speaking',
    marathiTitle: 'पब्लिक स्पिकिंग',
    badge: null,
    description:
      'Learn voice modulation, audience connection, and impactful speech delivery to command attention in any gathering.',
    outcome: 'Speak powerfully to any crowd',
  },
  {
    id: 'stage-daring',
    category: 'stage',
    title: 'Stage Daring',
    marathiTitle: 'स्टेज डेअरिंग',
    badge: 'Confidence Booster',
    description:
      'Step-by-step practical stage exposure that transforms shyness and nervousness into bold, poised self-expression.',
    outcome: 'Conquer stage fright permanently',
  },
  {
    id: 'communication-skills',
    category: 'spoken',
    title: 'Communication Skills',
    marathiTitle: 'कम्युनिकेशन स्किल',
    badge: null,
    description:
      'Improve clarity, body language, tone, and active listening for workplace emails, client calls, and everyday leadership.',
    outcome: 'Polished verbal & non-verbal clarity',
  },
  {
    id: 'interview-skills',
    category: 'career',
    title: 'Interview Skills',
    marathiTitle: 'इंटरव्ह्यू स्किल्स',
    badge: 'High Demand',
    description:
      'One-on-one mock interviews, HR & technical answer framing, body language coaching, and salary/introduction mastery.',
    outcome: 'Crack job interviews with poise',
  },
  {
    id: 'personality-development',
    category: 'stage',
    title: 'Personality Development',
    marathiTitle: 'व्यक्तीमत्व विकास',
    badge: null,
    description:
      'Holistic grooming covering confidence, positive mindset, etiquette, dressing sense, and leadership presence.',
    outcome: 'Magnetic, confident persona',
  },
  {
    id: 'intelligence-development',
    category: 'career',
    title: 'Intelligence & Mental Ability',
    marathiTitle: 'बुद्धीमता विकास',
    badge: null,
    description:
      'Sharpen analytical thinking, quick decision-making, vocabulary recall, and structured problem-solving.',
    outcome: 'Faster thinking & sharper expression',
  },
  {
    id: 'soft-skill-management',
    category: 'career',
    title: 'Soft Skill Management',
    marathiTitle: 'सॉफ्ट स्किल मॅनेजमेंट',
    badge: null,
    description:
      'Essential workplace skills including teamwork, time management, emotional intelligence, and professional etiquette.',
    outcome: 'Corporate & leadership readiness',
  },
  {
    id: 'seminar-presentation',
    category: 'career',
    title: 'Seminar Presentation Skills',
    marathiTitle: 'सेमिनार प्रेझेंटेशन स्किल्स',
    badge: null,
    description:
      'Design and deliver compelling college seminars, project vivas, and business presentations with Q&A handling.',
    outcome: 'Ace college vivas & presentations',
  },
  {
    id: 'mpsc-upsc-grammar',
    category: 'career',
    title: 'MPSC, UPSC & Competitive English Grammar',
    marathiTitle: 'MPSC, UPSC व इतर सर्व स्पर्धा परीक्षांचे इंग्लिश ग्रामर',
    badge: 'Exam Special',
    description:
      'In-depth grammar, comprehension, vocabulary, and error-spotting strategies tailored for MPSC, UPSC, Banking, SSC & Talathi exams.',
    outcome: 'High-scoring accuracy in exams',
  },
];

export const STATS = [
  { value: 15, suffix: '+', label: 'Years Teaching Excellence' },
  { value: 5000, suffix: '+', label: 'Students Transformed' },
  { value: 12, suffix: '', label: 'Specialized Skill Modules' },
  { value: 100, suffix: '%', label: 'Practical Speaking Focus' },
];

export const GOAL_MATCHES = [
  {
    id: 'fluency',
    prompt: 'Speak English fluently without hesitation',
    category: 'spoken',
    recommendedCourse: 'Professional Spoken English',
    note: 'Start speaking from Day 1 with our Marathi-to-English natural bridge method.',
  },
  {
    id: 'stage',
    prompt: 'Overcome stage fear & build confidence',
    category: 'stage',
    recommendedCourse: 'Hot Chair Program',
    note: 'Daily mic practice, Hot Chair drills & Stage Daring remove shyness permanently.',
  },
  {
    id: 'interview',
    prompt: 'Crack job interviews & campus GD rounds',
    category: 'career',
    recommendedCourse: 'Interview Skills',
    note: 'Mock interviews, HR answer framing, GD & Soft Skill Management.',
  },
  {
    id: 'exams',
    prompt: 'Score high in MPSC, UPSC & competitive exams',
    category: 'career',
    recommendedCourse: 'MPSC, UPSC & Competitive English Grammar',
    note: 'Focused grammar, comprehension & error-spotting mastery.',
  },
];

export const BATCH_TIMINGS = [
  {
    name: 'Morning Batch',
    time: '7:00 AM – 10:00 AM',
    idealFor: 'College Students & Early Learners',
  },
  {
    name: 'Afternoon Batch',
    time: '12:00 PM – 3:00 PM',
    idealFor: 'MPSC/UPSC Aspirants & Homemakers',
  },
  {
    name: 'Evening Batch',
    time: '5:00 PM – 8:00 PM',
    idealFor: 'Working Professionals & Job Seekers',
  },
  {
    name: 'Weekend / Special Batch',
    time: 'Sat & Sun Special',
    idealFor: 'Stage Daring, GD & Mock Interviews',
  },
];

export const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Marathi-to-English Bridge',
    description:
      'We start from what you already know. No scary grammar jargon—learn to form natural sentences from Day 1.',
  },
  {
    step: '02',
    title: 'Stage Daring & Hot Chair',
    description:
      'Daily mic practice, impromptu speaking, and our signature Hot Chair drills eliminate hesitation permanently.',
  },
  {
    step: '03',
    title: 'GD, Seminars & Mock Interviews',
    description:
      'Real-world simulations prepare you for campus placements, MPSC interviews, and corporate boardrooms.',
  },
  {
    step: '04',
    title: 'Lifelong Fluency & Confidence',
    description:
      'Walk out with international-standard pronunciation, sharp personality, and the confidence to lead anywhere.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Sanket Deshmukh',
    role: 'Software Engineer • Sangamner',
    quote:
      'Being from a Marathi-medium school, I used to freeze during HR interviews. Prof. Awari Sir’s Hot Chair and Stage Daring sessions changed my life—I cleared my Pune IT placement in the first attempt.',
  },
  {
    name: 'Pooja Kulkarni',
    role: 'MPSC Aspirant • Sangamner',
    quote:
      'The MPSC & UPSC English Grammar batch made tough concepts crystal clear. My score in the English section jumped dramatically, and my interview confidence is at an all-time high.',
  },
  {
    name: 'Rohan Shinde',
    role: 'MBA Student & Presenter',
    quote:
      'Prof. Awari Sir brings true international teaching standards right here in Sangamner. From seminar presentations to group discussions, every session is practical and energetic.',
  },
];

export const FAQS = [
  {
    question: 'I studied in Marathi medium and hesitate to speak. Can I join?',
    answer:
      'Yes! That is our exact specialty. As our motto says, "मराठी बोलता येतं ना...! मग इंग्रजी नक्कीच येईल..." — Prof. Awari Sir uses a practical Marathi-to-English bridge method so you start speaking comfortably from the very first week.',
  },
  {
    question: 'What makes Awari’s APEX different from other classes in Sangamner?',
    answer:
      'Prof. Awari Sir brings vast international English teaching experience, combined with unique practical modules like the Hot Chair Program, Stage Daring, Group Discussions, and Personal Interview coaching—not just boring textbook rules.',
  },
  {
    question: 'Are separate batches available for college students, job seekers, and MPSC/UPSC aspirants?',
    answer:
      'Yes, we offer flexible Morning, Afternoon, and Evening batches tailored for school/college students, working professionals, and competitive exam (MPSC/UPSC) aspirants.',
  },
  {
    question: 'How can I take admission or visit the Sangamner class?',
    answer:
      'Simply fill out the inquiry form on this page or call/WhatsApp us on 9890099628 / 9763666818. Our team will share the exact Sangamner class address, batch timings, and fee details.',
  },
];
