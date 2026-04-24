export type Career = {
  id: string;
  name: string;
  description: string;
  requirements: string;
  studyTips: string;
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
    studyTips: "Focus intensely on sciences. Practice past papers daily and join science clubs."
  },
  {
    id: "architecture",
    name: "Architecture",
    description: "Design buildings and structures, shaping the physical environment of tomorrow's cities.",
    requirements: "KCSE: Mean Grade B+, Maths B+, Physics B",
    studyTips: "Improve drawing, creativity, and math skills. Study existing buildings around you."
  },
  {
    id: "engineering",
    name: "Engineering",
    description: "Solve complex problems using science and technology to build infrastructure, systems, and devices.",
    requirements: "KCSE: Mean Grade B+, Maths B+, Physics B+",
    studyTips: "Strong focus in math and physics. Do practical DIY projects and learn basic coding."
  },
  {
    id: "teaching",
    name: "Teaching",
    description: "Educate and guide the next generation of learners, shaping the future of the nation.",
    requirements: "KCSE: Mean Grade C+",
    studyTips: "Develop communication, empathy, and leadership skills. Volunteer to tutor younger students."
  },
  {
    id: "law",
    name: "Law",
    description: "Advocate for justice, defend rights, and navigate the complex legal systems to help individuals and corporations.",
    requirements: "KCSE: Mean Grade B+, English B+, History B",
    studyTips: "Read widely, participate in debate clubs, and practice critical thinking and writing."
  },
  {
    id: "computer-science",
    name: "Computer Science / Software Engineering",
    description: "Build software, apps, and systems that power the modern digital world.",
    requirements: "KCSE: Mean Grade B, Maths B",
    studyTips: "Start coding early using free online resources. Build small projects to test your skills."
  },
  {
    id: "nursing",
    name: "Nursing",
    description: "Provide essential care to patients, working on the frontlines of healthcare and wellness.",
    requirements: "KCSE: Mean Grade C+, Biology C+, Chemistry C+",
    studyTips: "Focus on biology and develop strong interpersonal and compassionate skills."
  },
  {
    id: "agriculture",
    name: "Agriculture / Agribusiness",
    description: "Modernize farming, manage food production, and innovate in sustainable agricultural practices.",
    requirements: "KCSE: Mean Grade C+",
    studyTips: "Get hands-on experience with farming or gardening. Learn about modern tech in agriculture."
  },
  {
    id: "business",
    name: "Business & Finance",
    description: "Manage companies, analyze markets, and handle investments to drive economic growth.",
    requirements: "KCSE: Mean Grade C+, Maths C+",
    studyTips: "Learn basic accounting, follow business news, and understand how markets work."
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
