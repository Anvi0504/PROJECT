export const placementTrend = [
  { month: "Jul", offers: 18, applications: 120 },
  { month: "Aug", offers: 34, applications: 210 },
  { month: "Sep", offers: 52, applications: 288 },
  { month: "Oct", offers: 78, applications: 340 },
  { month: "Nov", offers: 96, applications: 402 },
  { month: "Dec", offers: 121, applications: 455 },
  { month: "Jan", offers: 148, applications: 498 },
];

export const branchWise = [
  { branch: "CSE", placed: 182, total: 210 },
  { branch: "IT", placed: 128, total: 160 },
  { branch: "ECE", placed: 96, total: 150 },
  { branch: "EEE", placed: 62, total: 120 },
  { branch: "MECH", placed: 54, total: 130 },
  { branch: "CIVIL", placed: 33, total: 110 },
];

export const packageBuckets = [
  { name: "3-6 LPA", value: 210 },
  { name: "6-10 LPA", value: 168 },
  { name: "10-18 LPA", value: 96 },
  { name: "18+ LPA", value: 41 },
];

export const funnel = [
  { stage: "Applied", count: 498 },
  { stage: "Shortlisted", count: 312 },
  { stage: "Interviewed", count: 204 },
  { stage: "Selected", count: 148 },
  { stage: "Offer Accepted", count: 131 },
];

export const skillRadar = [
  { skill: "DSA", score: 82 },
  { skill: "Web Dev", score: 74 },
  { skill: "ML/AI", score: 66 },
  { skill: "DBMS", score: 88 },
  { skill: "Aptitude", score: 71 },
  { skill: "Communication", score: 63 },
];

export const companies = [
  { name: "Infosys", role: "Systems Engineer", ctc: "4.5 LPA", hires: 42, status: "Ongoing" },
  { name: "TCS Digital", role: "Software Engineer", ctc: "7.0 LPA", hires: 28, status: "Ongoing" },
  { name: "Zoho", role: "Member Technical Staff", ctc: "9.5 LPA", hires: 12, status: "Closed" },
  { name: "Amazon", role: "SDE-1", ctc: "22.0 LPA", hires: 4, status: "Interviews" },
  { name: "Deloitte", role: "Analyst", ctc: "6.8 LPA", hires: 19, status: "Closed" },
];

export const jobs = [
  {
    id: "JD-1042",
    company: "Amazon",
    role: "SDE-1",
    location: "Bengaluru",
    ctc: "22.0 LPA",
    deadline: "12 Feb",
    match: 91,
    skills: ["DSA", "Java", "System Design"],
  },
  {
    id: "JD-1039",
    company: "Zoho",
    role: "Member Technical Staff",
    location: "Chennai",
    ctc: "9.5 LPA",
    deadline: "09 Feb",
    match: 84,
    skills: ["C++", "DBMS", "OS"],
  },
  {
    id: "JD-1031",
    company: "Freshworks",
    role: "Data Analyst",
    location: "Hybrid",
    ctc: "8.2 LPA",
    deadline: "18 Feb",
    match: 78,
    skills: ["SQL", "Python", "Power BI"],
  },
  {
    id: "JD-1027",
    company: "TCS Digital",
    role: "ML Engineer Trainee",
    location: "Pune",
    ctc: "7.0 LPA",
    deadline: "22 Feb",
    match: 72,
    skills: ["scikit-learn", "pandas", "Statistics"],
  },
];

export const students = [
  { name: "Aarav Menon", branch: "CSE", cgpa: 8.9, score: 88, risk: "Low", status: "Placed" },
  { name: "Diya Sharma", branch: "IT", cgpa: 8.4, score: 81, risk: "Low", status: "Interviewing" },
  { name: "Rohit Verma", branch: "ECE", cgpa: 7.1, score: 58, risk: "Medium", status: "Applying" },
  { name: "Sneha Iyer", branch: "CSE", cgpa: 9.2, score: 93, risk: "Low", status: "Placed" },
  { name: "Karan Patel", branch: "MECH", cgpa: 6.4, score: 41, risk: "High", status: "Not Ready" },
  { name: "Meera Nair", branch: "EEE", cgpa: 7.8, score: 69, risk: "Medium", status: "Applying" },
];

export const aiFeatures = [
  {
    title: "Resume Analyzer",
    body: "Parses PDFs, extracts skills and experience, and returns a structured profile.",
  },
  {
    title: "ATS Score",
    body: "Keyword coverage, formatting checks and section-level scoring against the JD.",
  },
  {
    title: "JD Matching",
    body: "Semantic match between a student profile and every open job description.",
  },
  {
    title: "Interview Questions",
    body: "Role-aware technical and HR question sets generated per company.",
  },
  {
    title: "Cover Letter Writer",
    body: "Drafts a tailored cover letter from the resume plus the target job description.",
  },
  {
    title: "Career Chatbot",
    body: "Answers placement queries and recommends the next best skill to learn.",
  },
];

export const mlModels = [
  { name: "Placement Prediction", algo: "XGBoost", accuracy: 91.4, target: "Will the student be placed?" },
  { name: "Company Recommendation", algo: "Cosine Similarity", accuracy: 87.2, target: "Top-5 best fit companies" },
  { name: "Salary Prediction", algo: "Gradient Boosting Reg.", accuracy: 84.0, target: "Expected CTC band" },
  { name: "At-Risk Detection", algo: "Random Forest", accuracy: 89.6, target: "Students needing mentoring" },
];

export const reports = [
  { name: "Placement Statistics 2025-26", type: "Analytics", pages: 14 },
  { name: "AI Resume Analysis Report", type: "Student", pages: 6 },
  { name: "Interview Schedule - Amazon", type: "Schedule", pages: 3 },
  { name: "Offer Letter Template", type: "Offer", pages: 2 },
  { name: "Recruiter Engagement Report", type: "Recruiter", pages: 9 },
  { name: "Placement Cell Annual Report", type: "Annual", pages: 32 },
];
