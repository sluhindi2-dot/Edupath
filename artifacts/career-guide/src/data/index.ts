export type CareerGuide = {
  overview: string;
  dayInLife: string;
  skills: string[];
  subjects: string[];
  pathways: string[];
  salary: string;
  employers: string[];
  resources: string[];
};

export type Career = {
  id: string;
  name: string;
  description: string;
  requirements: string;
  studyTips: string;
  roles: string[];
  course: { title: string; lessons: string[] };
  guide: CareerGuide;
};

export type Grade = 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D+' | 'D' | 'D-' | 'E';
export const GRADE_RANKING: Record<Grade, number> = {
  'A': 12, 'A-': 11, 'B+': 10, 'B': 9, 'B-': 8, 'C+': 7, 
  'C': 6, 'C-': 5, 'D+': 4, 'D': 3, 'D-': 2, 'E': 1
};

export const GRADES = Object.keys(GRADE_RANKING) as Grade[];

export type University = {
  id: string;
  name: string;
  location: 'Kenya' | 'Abroad';
  courses: string[];
  minGrade: Grade;
  cost: 'Low' | 'Medium' | 'High';
  scholarship: string;
};

export type Scholarship = {
  id: string;
  name: string;
  description: string;
};

export const CAREERS: Career[] = [
  {
    id: "medicine",
    name: "Medicine",
    description: "Become a doctor and treat patients, saving lives and improving health outcomes in your community.",
    requirements: "KCSE: Mean Grade A-, Biology A-, Chemistry A-, English B+",
    studyTips: "Focus intensely on sciences. Practice past papers daily and join science clubs.",
    roles: ["General Practitioner", "Surgeon", "Pediatrician", "Pharmacist", "Public Health Officer"],
    course: {
      title: "Intro to Medicine",
      lessons: [
        "What does a doctor actually do? Day-to-day, specialties, and where they work.",
        "The KCSE subjects that matter most: Biology, Chemistry, and how to study them effectively.",
        "Inside medical school: 6 years of MBChB, what each year looks like.",
        "Internship, registration with KMPDC, and choosing a specialty.",
        "Career paths beyond clinical practice: research, public health, medical tech."
      ]
    },
    guide: {
      overview: "Medicine is one of the most respected and demanding careers in the world. Doctors diagnose, treat, and prevent illness in patients, working in hospitals, clinics, research centers, and communities. In Kenya, the demand for qualified medical professionals is high, particularly in rural and underserved regions.",
      dayInLife: "A typical doctor's day starts early with hospital ward rounds, reviewing patients admitted overnight. The day continues with consultations in outpatient clinics, ordering tests, performing procedures, and updating medical records. Senior doctors also teach medical students and conduct research. Long shifts and on-call nights are common, especially during internship and residency.",
      skills: ["Strong scientific reasoning", "Empathy and bedside manner", "Stamina and resilience", "Attention to detail", "Communication with patients and families", "Critical decision-making under pressure"],
      subjects: ["Biology", "Chemistry", "Physics", "Mathematics", "English"],
      pathways: ["MBChB (6 years) at a recognized university", "Internship year in an approved hospital", "Registration with the Kenya Medical Practitioners and Dentists Council (KMPDC)", "Optional specialization (Master of Medicine, 3-5 years) in fields like Surgery, Pediatrics, or Obstetrics"],
      salary: "Intern: KSh 70,000 - 100,000/month. Medical Officer: KSh 120,000 - 200,000/month. Specialist Consultant: KSh 300,000 - 800,000+/month.",
      employers: ["Kenyatta National Hospital", "Aga Khan University Hospital", "Nairobi Hospital", "Ministry of Health", "County referral hospitals", "Mission and private hospitals", "WHO and international NGOs"],
      resources: ["Khan Academy (Biology and Chemistry)", "Osmosis.org for medical concepts", "KCSE past papers from KNEC", "Join Pre-Medical clubs at school", "Volunteer at local health centers"]
    }
  },
  {
    id: "architecture",
    name: "Architecture",
    description: "Design buildings and structures, shaping the physical environment of tomorrow's cities.",
    requirements: "KCSE: Mean Grade B+, Maths B+, Physics B",
    studyTips: "Improve drawing, creativity, and math skills. Study existing buildings around you.",
    roles: ["Architect", "Urban Planner", "Interior Designer", "Landscape Architect", "Sustainability Consultant"],
    course: {
      title: "Intro to Architecture",
      lessons: [
        "What architects actually do — from sketch to skyscraper.",
        "Build your eye: how to read and analyze the buildings around you.",
        "Design tools you should learn now: pencil, AutoCAD, SketchUp, Revit.",
        "The 5-year B.Arch journey and the BORAQS pathway in Kenya.",
        "Career options: residential, commercial, urban planning, and beyond."
      ]
    },
    guide: {
      overview: "Architects blend art, science, and technology to design buildings and spaces that are functional, safe, and beautiful. As Kenya's cities grow rapidly, architects are central to shaping sustainable urban environments, residential developments, and iconic public spaces.",
      dayInLife: "Architects split their time between studio work (sketching, drafting on CAD software, modeling) and site visits to supervise construction. They meet with clients to understand needs, collaborate with engineers and contractors, and ensure designs comply with building codes and budgets.",
      skills: ["Creativity and visual thinking", "Strong mathematical and spatial reasoning", "Proficiency with CAD software (AutoCAD, Revit, SketchUp)", "Project management", "Communication and presentation", "Sustainability awareness"],
      subjects: ["Mathematics", "Physics", "Art and Design", "Geography", "English"],
      pathways: ["Bachelor of Architecture (5-6 years)", "2 years of supervised practice as a graduate architect", "Pass the Board of Registration of Architects and Quantity Surveyors (BORAQS) exam", "Optional Masters in Urban Planning, Landscape, or Sustainable Design"],
      salary: "Graduate Architect: KSh 60,000 - 100,000/month. Registered Architect: KSh 150,000 - 350,000/month. Principal/Partner: KSh 500,000+/month.",
      employers: ["Planning Systems Services", "Symbion Kenya", "Triad Architects", "Ministry of Lands and Public Works", "Real estate developers", "Self-employment / private practice"],
      resources: ["YouTube tutorials on AutoCAD and SketchUp", "ArchDaily.com for inspiration", "Build a portfolio of your sketches and models", "Visit construction sites and notable buildings"]
    }
  },
  {
    id: "engineering",
    name: "Engineering",
    description: "Solve complex problems using science and technology to build infrastructure, systems, and devices.",
    requirements: "KCSE: Mean Grade B+, Maths B+, Physics B+",
    studyTips: "Strong focus in math and physics. Do practical DIY projects and learn basic coding.",
    roles: ["Civil Engineer", "Electrical Engineer", "Mechanical Engineer", "Mechatronics Engineer", "Chemical Engineer"],
    course: {
      title: "Intro to Engineering",
      lessons: [
        "What engineers do and the major branches: civil, electrical, mechanical, chemical, software.",
        "Why math and physics matter: the foundations every engineer needs.",
        "Hands-on practice: simple Arduino projects and DIY experiments to start now.",
        "Inside engineering school: 5-year curriculum and what to expect each year.",
        "Becoming a Professional Engineer: EBK registration and career growth."
      ]
    },
    guide: {
      overview: "Engineers design, build, and maintain the systems that power modern life - from roads and bridges to power grids, water systems, and electronics. Kenya's Vision 2030 and major infrastructure projects mean engineers are in constant demand across civil, electrical, mechanical, and software disciplines.",
      dayInLife: "An engineer's day depends on their specialty. Civil engineers visit construction sites and review designs. Electrical engineers test circuits and supervise installations. Mechanical engineers work on machinery and manufacturing lines. All engineers spend significant time analyzing data, drafting reports, and collaborating with multi-disciplinary teams.",
      skills: ["Strong math and analytical thinking", "Problem-solving mindset", "Technical drawing and CAD", "Project management", "Teamwork", "Lifelong learning - tech evolves fast"],
      subjects: ["Mathematics", "Physics", "Chemistry", "English", "Computer Studies"],
      pathways: ["Bachelor of Engineering (5 years) - Civil, Electrical, Mechanical, Mechatronic, Chemical, etc.", "3 years of supervised practical training as a Graduate Engineer", "Registration with the Engineers Board of Kenya (EBK) as a Professional Engineer", "Optional Masters or PhD for specialization or academia"],
      salary: "Graduate Engineer: KSh 70,000 - 120,000/month. Professional Engineer: KSh 200,000 - 500,000/month. Senior/Consulting Engineer: KSh 600,000+/month.",
      employers: ["Kenya National Highways Authority (KeNHA)", "Kenya Power", "Safaricom", "East African Breweries", "Bamburi Cement", "Oil and gas companies", "Engineering consulting firms"],
      resources: ["Khan Academy and MIT OpenCourseware for math/physics", "Arduino and Raspberry Pi DIY projects", "Coursera engineering courses", "Join robotics or science clubs"]
    }
  },
  {
    id: "teaching",
    name: "Teaching",
    description: "Educate and guide the next generation of learners, shaping the future of the nation.",
    requirements: "KCSE: Mean Grade C+",
    studyTips: "Develop communication, empathy, and leadership skills. Volunteer to tutor younger students.",
    roles: ["Primary Teacher", "Secondary Teacher", "ECDE Teacher", "University Lecturer", "Curriculum Developer"],
    course: {
      title: "Intro to Teaching",
      lessons: [
        "Why teaching matters and the kinds of teachers Kenya needs today.",
        "The CBC curriculum and what it means for new teachers.",
        "B.Ed vs Diploma: choosing your training path.",
        "TSC registration and how to land your first posting.",
        "Growing beyond the classroom: leadership, edtech, and curriculum design."
      ]
    },
    guide: {
      overview: "Teachers shape minds and futures. Whether at primary, secondary, or tertiary level, teaching is one of the most impactful careers - especially in Kenya where the new CBC curriculum has expanded opportunities. Beyond the classroom, teachers can move into curriculum development, education management, and counseling.",
      dayInLife: "Teachers prepare lesson plans, deliver classes, mark assignments, supervise extracurricular activities, and meet with parents. Effective teachers also offer guidance and counseling, run clubs, and continually learn new pedagogical methods.",
      skills: ["Excellent communication", "Patience and empathy", "Subject mastery", "Classroom management", "Creativity in lesson design", "Leadership and mentorship"],
      subjects: ["Strong performance in your chosen teaching subjects", "English", "Education-related electives where available"],
      pathways: ["Bachelor of Education (4 years) in Arts, Science, or Early Childhood", "OR Diploma in Education (3 years) for primary teaching", "Registration with the Teachers Service Commission (TSC)", "Optional Masters in Education, Curriculum Studies, or Educational Leadership"],
      salary: "Primary Teacher: KSh 25,000 - 50,000/month. Secondary Teacher: KSh 35,000 - 80,000/month. Senior/Principal: KSh 100,000 - 200,000/month. Lecturer: KSh 100,000 - 300,000/month.",
      employers: ["Teachers Service Commission (TSC)", "Private schools and academies", "International schools", "Universities and colleges", "NGOs in education", "Online tutoring platforms"],
      resources: ["TSC website for requirements", "Khan Academy for free teaching resources", "Volunteer to tutor at your local school", "Join Future Teachers clubs"]
    }
  },
  {
    id: "law",
    name: "Law",
    description: "Advocate for justice, defend rights, and navigate the complex legal systems to help individuals and corporations.",
    requirements: "KCSE: Mean Grade B+, English B+, History B",
    studyTips: "Read widely, participate in debate clubs, and practice critical thinking and writing.",
    roles: ["Advocate / Litigator", "Corporate Lawyer", "Public Prosecutor", "Legal Advisor", "Magistrate / Judge"],
    course: {
      title: "Intro to Law",
      lessons: [
        "What lawyers really do — courtroom myths vs reality.",
        "The Kenyan legal system: Constitution, courts, and devolution.",
        "How to read a case and think like a lawyer.",
        "LLB, KSL, and pupillage: the road to becoming an Advocate.",
        "Specialties to consider: corporate, criminal, human rights, IP, family."
      ]
    },
    guide: {
      overview: "Lawyers interpret and apply the law to protect rights and resolve disputes. Kenya has a vibrant legal sector with opportunities in litigation, corporate law, human rights, public service, and academia. The 2010 Constitution opened up new fields like devolution and constitutional law.",
      dayInLife: "Lawyers research cases, draft legal documents, meet clients, negotiate settlements, and appear in court. Corporate lawyers spend more time in offices reviewing contracts, while litigators are frequently in court. Long hours during trials are common.",
      skills: ["Excellent reading and writing", "Logical reasoning", "Public speaking", "Research and analysis", "Negotiation", "Ethical judgment"],
      subjects: ["English", "History", "Government / Civics", "CRE or IRE", "Mathematics"],
      pathways: ["Bachelor of Laws (LLB, 4 years)", "Postgraduate Diploma at the Kenya School of Law (1-2 years)", "Pupillage (6 months attachment)", "Admission to the bar by the Chief Justice as an Advocate of the High Court"],
      salary: "Pupil/Junior Associate: KSh 30,000 - 80,000/month. Mid-level Lawyer: KSh 100,000 - 300,000/month. Senior Partner / Senior Counsel: KSh 500,000 - 2,000,000+/month.",
      employers: ["Major law firms (Anjarwalla & Khanna, Bowmans, Kaplan & Stratton)", "Office of the Director of Public Prosecutions", "Judiciary", "Corporate legal departments", "NGOs and human rights organizations", "Self-employment / private practice"],
      resources: ["Read Kenya Law reports (kenyalaw.org)", "Join debate and mock trial clubs", "Read newspapers and law journals daily", "Watch parliamentary proceedings"]
    }
  },
  {
    id: "computer-science",
    name: "Computer Science / Software Engineering",
    description: "Build software, apps, and systems that power the modern digital world.",
    requirements: "KCSE: Mean Grade B, Maths B",
    studyTips: "Start coding early using free online resources. Build small projects to test your skills.",
    roles: ["Software Engineer", "Mobile App Developer", "Data Scientist", "DevOps Engineer", "Product Manager"],
    course: {
      title: "Intro to Software Engineering",
      lessons: [
        "What software engineers do and where they work in Kenya and remotely.",
        "Pick your first language: HTML/CSS, then JavaScript or Python.",
        "Build something real: your first website in one weekend.",
        "Learn Git and GitHub: version control basics.",
        "Land your first job: portfolios, internships, and bootcamps vs degrees."
      ]
    },
    guide: {
      overview: "Software engineers design and build the apps, websites, and systems that run the modern world. Kenya has emerged as a tech hub (Silicon Savannah) with companies like Safaricom, Andela, Twiga, and dozens of startups hiring developers. Remote work for global companies is also booming.",
      dayInLife: "A typical day involves writing and reviewing code, attending stand-up meetings, debugging issues, designing system architecture, and collaborating with designers and product managers. Many developers work flexible hours and increasingly from home.",
      skills: ["Logical problem-solving", "Programming (JavaScript, Python, Java, etc.)", "Version control with Git", "Database knowledge (SQL, NoSQL)", "Communication and teamwork", "Continuous learning - the field evolves rapidly"],
      subjects: ["Mathematics", "Computer Studies", "Physics", "English"],
      pathways: ["Bachelor of Science in Computer Science / Software Engineering (4 years)", "OR Diploma in IT (2-3 years)", "OR self-taught / bootcamp route (Moringa School, ALX, etc.)", "Optional certifications (AWS, Google Cloud, Microsoft Azure)"],
      salary: "Junior Developer: KSh 60,000 - 150,000/month. Mid-level: KSh 200,000 - 400,000/month. Senior / Lead Engineer: KSh 500,000 - 2,000,000+/month (especially with remote international roles).",
      employers: ["Safaricom", "Andela", "iHub-affiliated startups", "Microsoft ADC Nairobi", "Google", "Twiga Foods", "Cellulant", "Remote work for US/EU companies"],
      resources: ["freeCodeCamp.org (free)", "Codecademy", "The Odin Project", "Build a GitHub portfolio", "Join local developer meetups (Nairobi JS, PyCon Kenya)"]
    }
  },
  {
    id: "nursing",
    name: "Nursing",
    description: "Provide essential care to patients, working on the frontlines of healthcare and wellness.",
    requirements: "KCSE: Mean Grade C+, Biology C+, Chemistry C+",
    studyTips: "Focus on biology and develop strong interpersonal and compassionate skills.",
    roles: ["Registered Nurse", "Midwife", "Critical Care Nurse", "Community Health Nurse", "Nurse Educator"],
    course: {
      title: "Intro to Nursing",
      lessons: [
        "Why nursing is the backbone of healthcare in Kenya and globally.",
        "KRN, KRM, BScN: choosing your nursing pathway.",
        "Inside clinical training: what attachments are really like.",
        "Specializations and where you can work after qualifying.",
        "International opportunities: UK NHS, Gulf, USA, and how to qualify."
      ]
    },
    guide: {
      overview: "Nurses are the backbone of healthcare. They provide direct patient care, administer treatments, support doctors, and offer emotional support to patients and families. Kenya has a critical shortage of nurses, and qualified Kenyan nurses are also in high demand internationally (UK, Gulf states, USA).",
      dayInLife: "Nurses work in shifts (day, night, weekends). They take patient vitals, administer medication, dress wounds, monitor recovery, document care, and assist in procedures. The work is physically and emotionally demanding but deeply rewarding.",
      skills: ["Compassion and empathy", "Physical stamina", "Attention to detail", "Calm under pressure", "Strong communication", "Teamwork"],
      subjects: ["Biology", "Chemistry", "English", "Mathematics"],
      pathways: ["Bachelor of Science in Nursing (BScN, 4 years)", "OR Diploma in Nursing (Kenya Registered Nurse, 3 years)", "Internship / clinical attachment", "Registration with the Nursing Council of Kenya", "Optional specialization (Critical Care, Midwifery, Pediatric Nursing)"],
      salary: "KRN/KRM: KSh 35,000 - 70,000/month. Registered Nurse (BScN): KSh 60,000 - 130,000/month. Nurse Specialist / Manager: KSh 150,000 - 300,000/month. Internationally: $3,000 - $7,000/month.",
      employers: ["Public hospitals (KNH, MTRH)", "Aga Khan University Hospital", "Nairobi Hospital", "Mater Hospital", "County governments", "International recruiters for UK NHS, Saudi, USA"],
      resources: ["Nursing Council of Kenya website", "Volunteer at local clinics", "Join St. John Ambulance for first aid training", "Free nursing courses on Coursera"]
    }
  },
  {
    id: "agriculture",
    name: "Agriculture / Agribusiness",
    description: "Modernize farming, manage food production, and innovate in sustainable agricultural practices.",
    requirements: "KCSE: Mean Grade C+",
    studyTips: "Get hands-on experience with farming or gardening. Learn about modern tech in agriculture.",
    roles: ["Agronomist", "Agribusiness Manager", "Food Scientist", "Extension Officer", "Agritech Founder"],
    course: {
      title: "Intro to Agribusiness",
      lessons: [
        "Why agriculture is Kenya's biggest economic opportunity.",
        "Modern farming: tech, drones, and data-driven decisions.",
        "From farm to market: understanding value chains.",
        "Choosing a degree: Agriculture, Agribusiness, Food Science, or Agricultural Economics.",
        "Building a small agribusiness while still in school."
      ]
    },
    guide: {
      overview: "Agriculture is the backbone of Kenya's economy, employing over 40% of the population. Modern agribusiness combines farming with technology, finance, and supply chains. Careers range from agronomy and food science to agritech startups, agribusiness management, and export trading.",
      dayInLife: "An agronomist visits farms to advise on crop management, soil testing, and pest control. An agribusiness manager oversees operations, finances, and market access. A food scientist works in labs developing new products or improving processing. Many roles involve fieldwork combined with office and lab time.",
      skills: ["Knowledge of crops, soil, and livestock", "Business and financial literacy", "Data analysis", "Problem-solving in unpredictable conditions", "Communication with farmers and stakeholders", "Tech-savviness (drone use, GIS, mobile apps)"],
      subjects: ["Biology", "Chemistry", "Mathematics", "Geography", "Agriculture (if offered)"],
      pathways: ["Bachelor of Science in Agriculture / Agribusiness Management / Food Science / Agricultural Economics (4 years)", "OR Diploma in Agriculture (2-3 years)", "Optional postgraduate specialization in irrigation, agroforestry, or supply chain"],
      salary: "Field Officer: KSh 40,000 - 80,000/month. Agronomist / Manager: KSh 100,000 - 250,000/month. Senior Manager / Entrepreneur: KSh 300,000+ (highly variable).",
      employers: ["Kenya Tea Development Agency (KTDA)", "Twiga Foods", "Bidco Africa", "Bayer East Africa", "Ministry of Agriculture", "Research institutions (KALRO, ICIPE)", "Cooperative societies", "Agritech startups"],
      resources: ["Start a small kitchen garden", "Follow Kenyan agribusiness news (Mkulima Young)", "YouTube channels on modern farming", "Visit local farms and cooperatives"]
    }
  },
  {
    id: "business",
    name: "Business & Finance",
    description: "Manage companies, analyze markets, and handle investments to drive economic growth.",
    requirements: "KCSE: Mean Grade C+, Maths C+",
    studyTips: "Learn basic accounting, follow business news, and understand how markets work.",
    roles: ["Accountant", "Financial Analyst", "Marketing Manager", "Entrepreneur", "Investment Banker"],
    course: {
      title: "Intro to Business & Finance",
      lessons: [
        "What business and finance careers actually look like in Kenya.",
        "Money basics: how income, expenses, savings, and investing work.",
        "Reading a business: revenue, profit, and how companies make money.",
        "B.Com vs CPA vs ACCA vs CFA: choosing your professional path.",
        "Side hustles and starting your own business while still studying."
      ]
    },
    guide: {
      overview: "Business and finance professionals run, fund, and grow organizations of every size. Kenya's expanding financial sector, vibrant SME ecosystem, and integration with regional and global markets make this one of the broadest career paths - covering accounting, banking, marketing, entrepreneurship, and investment.",
      dayInLife: "A finance analyst spends time in spreadsheets and meetings analyzing performance. A marketer plans campaigns and tracks engagement. An accountant prepares statements and ensures compliance. An entrepreneur juggles everything. Most roles involve a mix of analysis, communication, and decision-making.",
      skills: ["Numerical literacy", "Strategic thinking", "Communication and presentation", "Negotiation", "Tech tools (Excel, accounting software, CRM systems)", "Leadership"],
      subjects: ["Mathematics", "English", "Business Studies (if offered)", "Geography", "Computer Studies"],
      pathways: ["Bachelor of Commerce / Business Administration / Finance / Economics (4 years)", "Professional certifications: CPA, ACCA, CFA, CIM", "Optional MBA after work experience"],
      salary: "Junior Analyst / Officer: KSh 50,000 - 120,000/month. Manager: KSh 150,000 - 400,000/month. Senior Executive / CFO: KSh 500,000 - 3,000,000+/month.",
      employers: ["Equity Bank", "KCB Group", "Safaricom", "Deloitte, PwC, KPMG, EY", "Nairobi Securities Exchange", "Startups and SMEs", "Self-employment / entrepreneurship"],
      resources: ["Investopedia for finance basics", "Coursera financial accounting course", "Read Business Daily and The Economist", "Start a small side hustle to learn by doing"]
    }
  }
];

export const UNIVERSITIES: University[] = [
  {
    id: "uon",
    name: "University of Nairobi",
    location: "Kenya",
    courses: ["Medicine", "Engineering", "Law", "Architecture", "Computer Science / Software Engineering", "Business & Finance", "Agriculture / Agribusiness"],
    minGrade: "A-",
    cost: "Low",
    scholarship: "Government + HELB support"
  },
  {
    id: "ku",
    name: "Kenyatta University",
    location: "Kenya",
    courses: ["Teaching", "Medicine", "Business & Finance", "Nursing", "Computer Science / Software Engineering"],
    minGrade: "B+",
    cost: "Low",
    scholarship: "HELB + internal scholarships"
  },
  {
    id: "jkuat",
    name: "JKUAT",
    location: "Kenya",
    courses: ["Engineering", "Architecture", "Computer Science / Software Engineering", "Agriculture / Agribusiness"],
    minGrade: "B",
    cost: "Low",
    scholarship: "HELB + government sponsorship"
  },
  {
    id: "strathmore",
    name: "Strathmore University",
    location: "Kenya",
    courses: ["Business & Finance", "Law", "Computer Science / Software Engineering"],
    minGrade: "B+",
    cost: "Medium",
    scholarship: "Merit scholarships & sports scholarships available"
  },
  {
    id: "moi",
    name: "Moi University",
    location: "Kenya",
    courses: ["Teaching", "Medicine", "Engineering", "Law"],
    minGrade: "B-",
    cost: "Low",
    scholarship: "HELB support"
  },
  {
    id: "usiu",
    name: "USIU-Africa",
    location: "Kenya",
    courses: ["Business & Finance", "Computer Science / Software Engineering"],
    minGrade: "C+",
    cost: "Medium",
    scholarship: "Partial scholarships for high achievers"
  },
  {
    id: "stanford",
    name: "Stanford University",
    location: "Abroad",
    courses: ["Engineering", "Medicine", "Computer Science / Software Engineering", "Business & Finance"],
    minGrade: "A",
    cost: "High",
    scholarship: "Full scholarships available for needy students"
  },
  {
    id: "toronto",
    name: "University of Toronto",
    location: "Abroad",
    courses: ["Engineering", "Business & Finance", "Architecture", "Medicine"],
    minGrade: "A-",
    cost: "Medium",
    scholarship: "International scholarships available"
  },
  {
    id: "makerere",
    name: "Makerere University",
    location: "Abroad",
    courses: ["Medicine", "Law", "Agriculture / Agribusiness", "Teaching"],
    minGrade: "B+",
    cost: "Medium",
    scholarship: "East African community rates"
  },
  {
    id: "ashesi",
    name: "Ashesi University",
    location: "Abroad",
    courses: ["Engineering", "Computer Science / Software Engineering", "Business & Finance"],
    minGrade: "B",
    cost: "Medium",
    scholarship: "Mastercard Foundation full scholarships"
  },
  {
    id: "cape-town",
    name: "University of Cape Town",
    location: "Abroad",
    courses: ["Medicine", "Architecture", "Law", "Business & Finance"],
    minGrade: "A-",
    cost: "High",
    scholarship: "Mastercard Foundation & Merit scholarships"
  }
];

export const SCHOLARSHIPS: Scholarship[] = [
  {
    id: "mastercard",
    name: "Mastercard Foundation Scholarship",
    description: "Full scholarship for African students (tuition + living) at partner universities."
  },
  {
    id: "daad",
    name: "DAAD Scholarship (Germany)",
    description: "Fully funded for undergraduate & postgraduate studies for students from developing countries."
  },
  {
    id: "chevening",
    name: "Chevening Scholarship (UK)",
    description: "Fully funded Master's degree for future leaders and influencers."
  },
  {
    id: "equity-wings",
    name: "Equity Wings to Fly",
    description: "Comprehensive scholarship for bright but needy students in Kenya transitioning to university."
  },
  {
    id: "kcb-foundation",
    name: "KCB Foundation",
    description: "Scholarships for university students pursuing specific technical and business courses."
  },
  {
    id: "rhodes",
    name: "Rhodes Scholarship",
    description: "Fully funded postgraduate award for outstanding students to study at the University of Oxford."
  },
  {
    id: "aga-khan",
    name: "Aga Khan Foundation",
    description: "Provides limited number of scholarships each year for postgraduate studies to outstanding students."
  }
];
