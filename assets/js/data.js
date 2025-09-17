// Courses and Team data to render dynamically on relevant pages
// Update these arrays to change the site content without editing HTML

export const courses = [
  {
    id: "cs-bs",
    title: "B.S. Computer Science",
    duration: "4 Years",
    mode: "On Campus",
    level: "Undergraduate",
    highlights: ["Data Structures", "Web Development", "AI Fundamentals"],
    price: 120000,
    currency: "PKR",
    thumbnail: "assets/img/cs.jpg"
  },
  {
    id: "bba",
    title: "BBA - Business Administration",
    duration: "4 Years",
    mode: "On Campus",
    level: "Undergraduate",
    highlights: ["Marketing", "Finance", "Entrepreneurship"],
    price: 110000,
    currency: "PKR",
    thumbnail: "assets/img/bba.jpg"
  },
  {
    id: "eng",
    title: "English Language & Literature",
    duration: "4 Years",
    mode: "On Campus",
    level: "Undergraduate",
    highlights: ["Linguistics", "Literary Criticism", "Creative Writing"],
    price: 90000,
    currency: "PKR",
    thumbnail: "assets/img/eng.jpg"
  },
  {
    id: "it-diploma",
    title: "Diploma in Information Technology",
    duration: "1 Year",
    mode: "Hybrid",
    level: "Diploma",
    highlights: ["Office Suite", "Web Basics", "Networking"],
    price: 30000,
    currency: "PKR",
    thumbnail: "assets/img/dit.jpg"
  }
];

export const team = [
  {
    id: "principal",
    name: "Dr. Ayesha Khan",
    role: "Principal",
    dept: "Administration",
    subjectCategory: "Leadership",
    education: "PhD Education Management",
    specialization: "Policy & Governance",
    avatar: "assets/img/t1.jpg",
    socials: { linkedin: "#", twitter: "#" }
  },
  {
    id: "hod-cs",
    name: "Engr. Hamza Ahmed",
    role: "HOD, Computer Science",
    dept: "Computer Science",
    subjectCategory: "Computer Science",
    education: "MS Computer Science",
    specialization: "Machine Learning",
    avatar: "assets/img/t2.jpg",
    socials: { linkedin: "#", twitter: "#" }
  },
  {
    id: "hod-biz",
    name: "Sara Malik",
    role: "Lecturer, Business",
    dept: "Business",
    subjectCategory: "Business",
    education: "MBA Finance",
    specialization: "Marketing Strategy",
    avatar: "assets/img/t3.jpg",
    socials: { linkedin: "#", twitter: "#" }
  },
  {
    id: "warden",
    name: "Capt. (R) Imran",
    role: "Hostel Warden",
    dept: "Hostel",
    subjectCategory: "Student Affairs",
    education: "MA Administration",
    specialization: "Discipline & Welfare",
    avatar: "assets/img/t4.jpg",
    socials: { linkedin: "#", twitter: "#" }
  },
  // Added subject teachers
  {
    id: "t-bio",
    name: "Dr. Nadia Rehman",
    role: "Lecturer",
    dept: "Sciences",
    subjectCategory: "Biology",
    education: "MPhil Biology",
    specialization: "Microbiology",
    avatar: "assets/img/t-bio.jpg",
    socials: { linkedin: "#", twitter: "#" }
  },
  {
    id: "t-math",
    name: "Muhammad Ali",
    role: "Senior Lecturer",
    dept: "Mathematics",
    subjectCategory: "Mathematics",
    education: "MS Applied Mathematics",
    specialization: "Calculus & Algebra",
    avatar: "assets/img/t-math.jpg",
    socials: { linkedin: "#", twitter: "#" }
  },
  {
    id: "t-phy",
    name: "Sadia Qureshi",
    role: "Lecturer",
    dept: "Physics",
    subjectCategory: "Physics",
    education: "MS Physics",
    specialization: "Electromagnetism",
    avatar: "assets/img/t-phy.jpg",
    socials: { linkedin: "#", twitter: "#" }
  },
  {
    id: "t-chem",
    name: "Imran Shaikh",
    role: "Lecturer",
    dept: "Chemistry",
    subjectCategory: "Chemistry",
    education: "MS Chemistry",
    specialization: "Organic Chemistry",
    avatar: "assets/img/t-chem.jpg",
    socials: { linkedin: "#", twitter: "#" }
  },
  {
    id: "t-urdu",
    name: "Farah Khan",
    role: "Lecturer",
    dept: "Languages",
    subjectCategory: "Urdu",
    education: "MA Urdu",
    specialization: "Classical Literature",
    avatar: "assets/img/t-urdu.jpg",
    socials: { linkedin: "#", twitter: "#" }
  },
  {
    id: "t-eng",
    name: "Adeel Raza",
    role: "Lecturer",
    dept: "Languages",
    subjectCategory: "English",
    education: "MA English",
    specialization: "Linguistics",
    avatar: "assets/img/t-eng.jpg",
    socials: { linkedin: "#", twitter: "#" }
  },
  {
    id: "t-isl",
    name: "Zainab Noor",
    role: "Lecturer",
    dept: "Social Sciences",
    subjectCategory: "Islamiat",
    education: "MA Islamic Studies",
    specialization: "Fiqh & Seerah",
    avatar: "assets/img/t-isl.jpg",
    socials: { linkedin: "#", twitter: "#" }
  }
];

export const fees = [
  { name: "Admission Fee", amount: 5000 },
  { name: "Tuition (per semester)", amount: 60000 },
  { name: "Library / Lab", amount: 3000 },
  { name: "Examination", amount: 2500 },
  { name: "Security (refundable)", amount: 10000 }
];

export const hostel = {
  capacity: 300,
  amenities: ["24/7 Security", "High-speed WiFi", "Study Rooms", "Laundry", "Mess"],
  rooms: [
    { type: "Single", fee: 15000 },
    { type: "Double", fee: 10000 },
    { type: "Quad", fee: 7000 }
  ]
};

export const contactDetails = {
  phone: "+92 300 1234567",
  email: "info@collage.edu.pk",
  address: "GT Road, Lahore, Pakistan"
};

