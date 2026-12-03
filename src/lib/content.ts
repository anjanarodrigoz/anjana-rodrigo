/**
 * All portfolio facts live here. Nothing in this file is invented for effect:
 * roles, dates and projects come from the existing portfolio; the research
 * entry is the published IEEE record.
 */

export const profile = {
  name: "Anjana Rodrigo",
  tagline: "Engineering Ideas Into Digital Reality.",
  roles: "Founder of MineBook | Founder of Sperock | Mining Engineer",
  intro:
    "I build intelligent software solutions that transform manual processes into streamlined digital platforms, combining engineering knowledge, software development, and emerging AI technologies.",
  email: "anjanarodrigoz@gmail.com",
  phone: "+94 76 980 9256",
  phoneRaw: "+94769809256",
  whatsapp: "https://wa.me/94769809256",
  linkedin: "https://linkedin.com/in/anjana-rodrigo-a41539191",
  github: "https://github.com/anjanarodrigoz",
  youtube: "https://www.youtube.com/@anjanarodrigoz",
}

export const minebook = {
  url: "https://minebook.lk/",
  line: "My digital mining operations and planning platform.",
  manages: ["Workforce", "Equipment", "Shifts", "Downtime", "Site onboarding", "Reporting", "Planning experiments"],
}

export type SoftwareProject = {
  id: string
  title: string
  meta: string
  line: string
  /** What happens when you select its 3D exhibit. */
  action: string
  device: "web" | "mobile" | "desktop"
  /** Who uses it. */
  who: string
  /** What it does, as short plain points. */
  does: string[]
  url?: string
  /** Other places to follow the product. */
  links?: { label: "LinkedIn" | "YouTube"; url: string }[]
}

export const software: SoftwareProject[] = [
  {
    id: "minebook",
    action: "Select it to change shift",
    title: "MineBook",
    meta: "Founder | 2024 - Present",
    line: "A connected operations platform for production, equipment, alerts and reporting.",
    device: "web",
    who: "Mine managers and site supervisors",
    does: ["Connects the whole mine: pit, fleet, crew and workshop", "Keeps workforce, shifts and equipment in one place", "Records downtime and why it happened", "Turns the shift log into daily reports and plans"],
    url: "https://minebook.lk/",
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/company/mine-book" },
      { label: "YouTube", url: "https://www.youtube.com/@mine-book" },
    ],
  },
  {
    id: "mis",
    action: "Select it to switch to the next module",
    title: "University LMS and MIS",
    meta: "React | Redux | React Query",
    line: "My first web application: a large-scale Management Information System for the University of Moratuwa.",
    device: "web",
    who: "Students, examiners, module coordinators and administrators",
    does: [
      "A student portal and an admin portal",
      "Runs enrolment, marks, results and payments",
      "Customisable for each degree programme",
    ],
  },
  {
    id: "restaurant",
    action: "",
    title: "Restora",
    meta: "Restaurant POS | Flutter | A Sperock product",
    line: "A restaurant POS for waiters, kitchen, cashiers and owners. A big milestone: migrated to Flutter, and now running in several restaurants in Sri Lanka.",
    device: "mobile",
    who: "Waiters, kitchen staff, cashiers and restaurant owners",
    does: [
      "Orders, billing, stock and reports",
      "Runs on tablets and phones",
      "Works in English and Sinhala",
      "Started as a build for Zomato, now my own product",
    ],
    url: "https://restora.sperock.com/",
  },
  {
    id: "melbourne-mover",
    action: "Select it to skip to the next step of a job",
    title: "Melbourne Mover",
    meta: "Native Android | Firebase | MVVM | GetX",
    line: "The first Android apps I built: two native apps where a moving company takes bookings, assigns drivers and tracks every job. 2020 - 2024.",
    device: "mobile",
    who: "The Melbourne Mover office and its drivers",
    does: [
      "The company takes and manages bookings",
      "A driver is assigned and gets the job by SMS",
      "Drivers see job details, start the job and add its data in their app",
      "The company tracks driver locations and job times",
      "Job times feed driver salaries",
      "Customers get an email with their invoice when the job is done",
    ],
  },
  {
    id: "cycle-time",
    action: "Select it to skip to the next stage of the haul cycle",
    title: "Cycle Time Tracking",
    meta: "Mobile App | INSEE",
    line: "A mobile app for tracking equipment cycle time, built for INSEE.",
    device: "mobile",
    who: "Site teams at INSEE",
    does: ["Records each stage of the haul cycle", "Shows where time is lost to queuing and delays"],
  },
  {
    id: "acorn-travel",
    action: "Select it to send the plane on a new trip",
    title: "Acorn Travel",
    meta: "Business Trip Planner",
    line: "A mobile app where customers of the Acorn Travel agency see their whole business trip in one place.",
    device: "mobile",
    who: "Business travellers booked through Acorn Travel",
    does: [
      "Shows the full trip plan and every scheduled item",
      "Customers view their quotations",
      "Flight bookings",
      "Local transport",
      "Hotel stays",
    ],
  },
  {
    id: "pos",
    action: "Select it to ring up a sale",
    title: "Desktop POS",
    meta: "Flutter Desktop",
    line: "A point-of-sale app for desktop, built with Flutter.",
    device: "desktop",
    who: "Shops and counters",
    does: ["Runs as a desktop application", "Built with Flutter"],
  },
  {
    id: "chinabridge",
    action: "Select it to send a delivery across",
    title: "ChinaBridge",
    meta: "Web | chinabridge.lk",
    line: "The chinabridge.lk website.",
    device: "web",
    who: "Visitors to chinabridge.lk",
    does: [],
    url: "https://chinabridge.lk/",
  },
  {
    id: "local-apps",
    action: "Select it to switch between the apps",
    title: "Local Business Apps",
    meta: "Experiments",
    line: "Experiments in apps for local businesses.",
    device: "mobile",
    who: "Local businesses",
    does: ["Laundry", "Salon", "School management system", "Clinic app"],
  },
]

/** Software technology stack. */
export const softwareStack = ["AWS", "Docker", "Flutter", "React", "Android", "iOS", "Firebase", "SQL databases", "NoSQL databases", "Data lake experiments"]

export type Role = {
  id: string
  role: string
  org: string
  period: string
  line: string
  /** Specific things done in the role, shown as short points. */
  points?: string[]
  place: "studio" | "tunnel" | "university" | "office" | "mine" | "tower"
  /** The organisation's website, where there is one. */
  url?: string
}

/** Oldest first, so the path through the experience world runs forward in time. */
export const experience: Role[] = [
  {
    id: "melbourne-mover",
    role: "Mobile Application Developer",
    org: "Melbourne Mover",
    period: "2020 - 2024",
    line: "Built the booking system and driver app: job assignment by SMS, live driver tracking, salaries, and emailed invoices.",
    place: "studio",
  },
  {
    id: "cscec",
    role: "Trainee Mining Engineer",
    org: "China State Construction (CSCEC) | MWSIP",
    period: "Feb - Aug 2022",
    line: "Six-month internship on the canal projects of the Mahaweli Water Security Investment Program.",
    points: [
      "Worked on the North Western Province Canal Project (NWPCP) and the North Central Province (NCP) canal project",
      "Tunnel construction with a tunnel boring machine (TBM)",
      "Setting-out surveys",
      "Canal construction",
    ],
    place: "tunnel",
  },
  {
    id: "uom",
    role: "Team Leader, Lead Developer and Teaching Assistant",
    org: "University of Moratuwa",
    period: "2024 - Apr 2026",
    line: "Led the team and the development of a large-scale Management Information System for the university, and taught as a teaching assistant.",
    points: [
      "Team leader and lead developer of the university's large-scale MIS",
      "Taught Fundamentals of Programming",
      "Taught Object-Oriented Programming",
      "Taught Object-Oriented Analysis and Design",
      "Taught Database Management",
    ],
    place: "university",
  },
  {
    id: "idea8",
    role: "Software Engineering Consultant",
    org: "Idea8",
    period: "2024 - Apr 2026",
    line: "Designed reliable software products and translated operational needs into usable systems.",
    place: "office",
  },
  {
    id: "minebook",
    role: "Founder",
    org: "MineBook",
    period: "2024 - Present",
    line: "Founded and still building MineBook, connecting the pit, fleet, plant and office in one system.",
    url: "https://minebook.lk/",
    place: "mine",
  },
  {
    id: "starloge",
    role: "Chief Technology Officer",
    org: "Starloge (Pvt) Ltd",
    period: "Apr - Nov 2026",
    line: "Designed, developed and added features to business digitalisation products.",
    points: [
      "Laundry management",
      "Salon management",
      "School management",
      "Physiotherapy clinics",
      "Ayurveda clinics",
      "Many other B2B products",
    ],
    place: "tower",
  },
  {
    id: "sperock",
    role: "Founder",
    org: "Sperock",
    period: "2026 - Present",
    line: "A multidisciplinary engineering and technology company. We turn complex challenges into digital systems, engineered processes and automation.",
    url: "https://www.sperock.com/",
    place: "office",
  },
]

export const research = {
  title: "Machine Learning-Based Prediction of Machine Hours and Fuel Consumption: A Case Study in Aruwakkalu Limestone Quarry, Sri Lanka",
  authors: ["R.K.H. Surangani", "H.S. Dawalagala", "S.S. Reval", "M.A.J. Rodrigo", "W.M.N.C. Wijerathnayake", "M.A.D.M.G. Wickrama", "W.N. Wedage"],
  me: "M.A.J. Rodrigo",
  venue: "2023 Moratuwa Engineering Research Conference (MERCon)",
  detail: "IEEE | 2023 | pp. 368-372",
  url: "https://ieeexplore.ieee.org/document/10355468",
  line: "Four machine learning models trained on three years of monthly quarry reports to predict machine hours and fuel use for dump trucks, excavators and dozers.",
  /** How the study was done, one step per exhibit in the lab. */
  steps: [
    { id: "question", title: "The question", line: "Machine hours drive production, cost and efficiency in a mine. Can they, and the fuel they burn, be predicted ahead of time?" },
    { id: "data", title: "The data", line: "Monthly reports from Aruwakkalu Limestone Quarry, covering three years of operation. Thirty-six months of records became the training set." },
    { id: "equipment", title: "The equipment", line: "Three kinds of machine were studied separately, because each works differently: dump trucks, excavators and dozers." },
    { id: "models", title: "The models", line: "Four machine learning models were trained and compared: Decision Tree, Linear Regression, LGBM Regressor and Random Forest." },
    { id: "predictions", title: "The predictions", line: "Each model predicted two things for each machine type: machine hours and fuel consumption. The best model was picked per machine." },
    { id: "paper", title: "The paper", line: "Published by IEEE at the 2023 Moratuwa Engineering Research Conference (MERCon), pages 368-372." },
  ],
  models: ["Decision Tree", "Linear Regression", "LGBM Regressor", "Random Forest"],
  equipment: ["Dump trucks", "Excavators", "Dozers"],
  targets: ["Machine hours", "Fuel consumption"],
}

export const about = {
  line: "Earth Resources Engineer from the University of Moratuwa. I started building software in 2020 and never stopped.",
  credentials: [
    "BScEng (Hons) Earth Resources Engineering | University of Moratuwa | 2018 - 2023",
    "IESL Associate Member | Since 2024",
    "Engineers Australia Associate Member | Since 2024",
  ],
}

/** Videos from the YouTube channel. Posters are saved in public/assets/videos. */
export const videos: { id: string; title: string; poster: string; tall: boolean }[] = [
  { id: "oKk9WsxZbyc", title: "Flutter desktop POS application", poster: "/assets/videos/pos.jpg", tall: false },
  { id: "9upvMspAF1A", title: "Crumble Cookie website in 3D", poster: "/assets/videos/cookie.jpg", tall: true },
  { id: "ot2RAcW7TRI", title: "Hotzy 3D web reel", poster: "/assets/videos/hotzy.jpg", tall: true },
  { id: "MVsFurQGJdM", title: "Flutter mobile app with clean architecture", poster: "/assets/videos/flutter.jpg", tall: true },
]
