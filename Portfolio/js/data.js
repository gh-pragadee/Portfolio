/* =====================================================================
   ALL CONTENT LIVES HERE.  Edit this file, save, refresh the page.
   Everything is taken from Pragadeeshwari's resume + certificates.
   Lines marked  // EDIT  need details only she knows.
   ===================================================================== */

const PROFILE = {
  name: "Pragadeeshwari T",
  roles: ["AI & Data Science Student", "Machine Learning Enthusiast", "NLP Developer", "Data Analyst"],
  tagline: "I turn raw data into models that make better decisions.",
  summary:
    "B.Tech Artificial Intelligence & Data Science student from Chennai. I build machine learning and NLP projects with Python, NumPy, Pandas and Scikit-learn — from cleaning messy data to predicting click-through rates and classifying news. Four internships, including AI work at CKM Buildbase and Velozity, and cyber crime exposure at the Tamil Nadu Police.",
  location: "Chennai, India",
  email: "pragadeeshwarimailbox@gmail.com",
  phone: "+91 90876 65905", // remove this line's value if she does not want her number public
  linkedin: "https://www.linkedin.com/in/pragadeeshwari-tamilarasan-55245a394",
  github: "", // EDIT – add GitHub profile link, e.g. "https://github.com/yourname"
  resume: "assets/Pragadeeshwari_T_Resume_ATS.pdf",
  photo: "assets/portrait.jpg",
  stats: [
    { v: 9, s: "", l: "Certificates" },
    { v: 4, s: "", l: "Internships" },
    { v: 3, s: "", l: "Projects" },
    { v: 2, s: "", l: "Case Studies" },
  ],
  whoami: [
    ["role", "B.Tech AI & Data Science"],
    ["batch", "2023 – 2027"],
    ["focus", "Machine Learning · NLP · Analytics"],
    ["languages", "Python, Java, SQL"],
    ["status", "Open to AI / data internships & roles"],
  ],
};

const EDUCATION = [
  {
    title: "B.Tech Artificial Intelligence & Data Science",
    place: "New Prince Shri Bhavani College of Engineering and Technology, Chennai",
    period: "2023 – 2027",
    note: "CGPA 7.04 / 10",
  },
  {
    title: "HSC — Bio-Maths",
    place: "Alwin Memorial Public School",
    period: "2022 – 2023",
    note: "66.66%",
  },
];

const SKILLS = [
  { t: "Programming", i: "code", items: ["Python", "Java", "SQL"] },
  { t: "Machine Learning", i: "brain", items: ["Supervised Learning", "CTR Prediction", "Recommendation Systems", "Naive Bayes", "Scikit-learn"] },
  { t: "NLP", i: "text", items: ["Tokenization", "Stop-word Removal", "TF-IDF", "Text Classification"] },
  { t: "Data Analytics", i: "chart", items: ["NumPy", "Pandas", "Matplotlib", "EDA", "Data Cleaning", "Feature Engineering"] },
  { t: "Tools & Apps", i: "terminal", items: ["Git", "GitHub", "Streamlit", "Jupyter"] },
  { t: "Web & Other", i: "layout", items: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap", "REST APIs", "Digital Forensics (exposure)"] },
];

/* ------------------------------ CASE STUDIES + PROJECTS ------------------------------ */
const PROJECTS = [
  {
    id: "cyber-unit",
    group: "case",
    tag: "Internship Case Study",
    title: "Data Meets Crime: Inside a Cyber Crime Wing",
    year: "Jul 2025",
    blurb: "Two weeks with the Tamil Nadu Police cyber crime wing — seeing how digital threat patterns are mapped and evidence is recovered.",
    stack: ["Digital Forensics", "Data Recovery", "Pattern Analysis"],
    accent: "#f472b6",
    problem:
      "Cyber crimes leave scattered digital traces. Investigators have to connect them into patterns and recover data in a way that can be trusted as evidence.",
    role: "Cyber Crime Intern — assisted officers with analysis. (Case details are confidential and not shared here.)",
    approach: [
      ["Observe", "Studied how digital cyber crime cases are structured and handled."],
      ["Analyse", "Helped analyse complex cases and map patterns of emerging digital threats."],
      ["Forensics", "Gained hands-on exposure to digital forensic toolsets."],
      ["Recover", "Learned industry-accepted data recovery procedures."],
    ],
    outcome: ["Internship completed 01 – 15 July 2025, certified by the Deputy Commissioner of Police, Tambaram City", "Saw how data analysis supports real investigations"],
    learned: "Data skills matter beyond business — pattern-finding and careful handling of data are what make an investigation work.",
    cert: "police",
  },
  {
    id: "real-data",
    group: "case",
    tag: "Internship Case Study · AI / ML",
    title: "From Messy Data to Working Models",
    year: "Jun – Jul 2025",
    blurb: "My first AI internship at Velozity: real-world datasets, cleaning, EDA and the first prediction and classification models.",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    accent: "#c084fc",
    problem:
      "Real datasets are never clean. Models are only as good as the preprocessing and analysis done before training.",
    role: "AI Intern — worked directly on real-world datasets from preprocessing through to model evaluation.",
    approach: [
      ["Clean", "Data cleaning and preprocessing on real-world datasets."],
      ["Explore", "Exploratory data analysis (EDA) to extract meaningful insights."],
      ["Model", "Built foundational ML models for prediction and classification tasks."],
      ["Evaluate", "Used NumPy, Pandas and Scikit-learn to develop, evaluate and optimise the models."],
    ],
    outcome: ["Internship completed 05 June – 08 July 2025", "Hands-on workflow I reused later at CKM Buildbase and in my projects"],
    learned: "Most of the work — and most of the accuracy — comes before the model: understanding and cleaning the data.",
  },
  {
    id: "ad-reco",
    group: "project",
    tag: "Machine Learning · CKM Buildbase",
    title: "AI-Based Personalized Ad Recommendation System",
    year: "Mar 2026",
    blurb: "An end-to-end recommender that predicts click-through rate to show each user more relevant ads.",
    stack: ["Python", "Machine Learning", "Scikit-learn"],
    accent: "#c084fc",
    problem:
      "Showing everyone the same ads wastes impressions. Ads need to match what each user actually does and likes.",
    role: "AI Developer Intern — built the recommendation pipeline during the internship at CKM Buildbase Private Limited.",
    approach: [
      ["Behaviour", "Analysed user behaviour and built dynamic item profiles."],
      ["Prepare", "Data preprocessing, feature engineering and feature selection."],
      ["Encode", "Scaling and handling of high-cardinality categorical data."],
      ["Predict", "Implemented Click-Through Rate (CTR) prediction models."],
      ["Recommend", "Combined everything into an end-to-end ad recommendation pipeline."],
    ],
    outcome: ["Working recommendation pipeline built with CTR prediction", "Certificate of Excellence from CKM Buildbase for the AI Developer internship"],
    learned: "Handling high-cardinality categories and choosing the right features changed the results more than switching algorithms.",
    cert: "ckm-buildbase",
  },
  {
    id: "news-nlp",
    group: "project",
    tag: "NLP",
    title: "Automated News Article Classification",
    year: "2026",
    blurb: "An NLP system that reads a news article and files it under Technology, Sports, Business and more.",
    stack: ["Python", "NLP", "Naive Bayes", "TF-IDF"],
    accent: "#f472b6",
    problem:
      "News arrives as unstructured text in huge volumes. Sorting it into sections by hand is slow and inconsistent.",
    role: "Built the full pipeline — text preprocessing, vectorisation, training and evaluation.",
    approach: [
      ["Clean text", "Tokenization and stop-word removal."],
      ["Vectorise", "TF-IDF to turn text into numbers."],
      ["Train", "Trained a Naive Bayes classifier on labelled articles."],
      ["Evaluate", "Evaluated on multi-class data using precision and recall."],
    ],
    outcome: ["Classifies articles into domain sections such as Technology, Sports and Business", "Evaluated with precision and recall across all classes"],
    learned: "Simple models with good text preprocessing are a strong baseline — TF-IDF plus Naive Bayes goes a long way.",
    link: "",
  },
  {
    id: "portfolio",
    group: "project",
    tag: "Design & Front-end",
    title: "Personal Portfolio Website",
    year: "2026",
    blurb: "A responsive, animated portfolio to present projects, internships and certificates in one place.",
    stack: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    accent: "#fbbf24",
    problem:
      "A resume is flat. Recruiters need to see projects, proof and personality quickly on any device.",
    role: "Designer and developer of the whole site.",
    approach: [
      ["Plan", "Decided what a recruiter should see first."],
      ["Design", "Clean, responsive layout for mobile and desktop."],
      ["Build", "Interactive contact section and modular project sections."],
      ["Optimise", "Improved asset loading time and UI responsiveness."],
    ],
    outcome: ["Responsive on mobile and desktop", "Every certificate viewable in one click"],
    learned: "A portfolio is a product: clear structure and quick loading beat heavy decoration.",
    link: "",
  },
];

/* ------------------------------ EXPERIENCE ------------------------------ */
const EXPERIENCE = [
  {
    role: "Artificial Intelligence Intern",
    org: "CKM Buildbase Private Limited, Chennai",
    period: "16 – 31 Mar 2026",
    pts: [
      "Developed an AI-based personalised advertisement recommendation engine using machine learning.",
      "Implemented Click-Through Rate (CTR) prediction and user behaviour analysis models to improve ad relevance.",
      "Performed data preprocessing, feature engineering and feature selection for model optimisation.",
    ],
    cert: "ckm-buildbase",
  },
  {
    role: "Artificial Intelligence Intern",
    org: "Velozity Global Solution, Chennai",
    period: "05 Jun – 08 Jul 2025",
    pts: [
      "Worked on real-world datasets in AI and machine learning: preprocessing, cleaning and exploratory data analysis (EDA).",
      "Built foundational ML models in Python for prediction and classification tasks.",
      "Used NumPy, Pandas and Scikit-learn to develop, evaluate and optimise models.",
    ],
  },
  {
    role: "Cyber Crime Intern",
    org: "Tamil Nadu Police — Cyber Crime Wing, Chennai",
    period: "01 – 15 Jul 2025",
    pts: [
      "Assisted officials in analysing digital cybercrime cases and mapping patterns of emerging threats.",
      "Gained hands-on exposure to digital forensic toolsets and data recovery procedures.",
    ],
    cert: "police",
  },
  {
    role: "Web Development Intern",
    org: "Velozity Global Solution, Chennai",
    period: "08 – 22 Jul 2024",
    pts: [
      "Built responsive web pages with HTML5, CSS3, JavaScript, React and Bootstrap.",
      "Integrated RESTful APIs with backend developers for smooth data flow.",
      "Used Git and GitHub in an Agile development team.",
    ],
    cert: "velozity-web",
  },
];

/* ------------------------------ CERTIFICATES ------------------------------ */
// cat: ai | intern | event
const CERTS = [
  { id: "ckm-buildbase", t: "Certificate of Excellence — AI Developer Internship", o: "CKM Buildbase Private Limited", d: "Mar 2026", cat: "intern" },
  { id: "novitech", t: "30 Days MasterClass in Data Analytics", o: "NoviTech R&D Private Limited", d: "Mar – May 2026", cat: "ai" },
  { id: "nptel-python", t: "Python for Data Science — Elite (63%)", o: "NPTEL · IIT Madras", d: "Jul – Aug 2025", cat: "ai" },
  { id: "nptel-scd", t: "Software Conceptual Design (66%)", o: "NPTEL · IIT Bombay", d: "Aug – Sep 2024", cat: "ai" },
  { id: "nptel-renewable", t: "Renewable Energy Sources — Elite (66%)", o: "NPTEL · IIT Roorkee", d: "Aug – Oct 2026", cat: "ai" },
  { id: "police", t: "Internship Certificate — Cyber Crime", o: "Tambaram City Police, Tamil Nadu Police", d: "Jul 2025", cat: "intern" },
  { id: "velozity-web", t: "Internship Completion — Web Development", o: "Velozity Global Solution", d: "Jul 2024", cat: "intern" },
  { id: "space-spectrum", t: "Space Spectrum 2026 — Ideathon", o: "Saranathan College of Engineering, Tiruchirappalli", d: "Aug 2026", cat: "event" },
  { id: "roboquest", t: "RoboQuest — Autonetics 4.0", o: "Sri Sairam Engineering College", d: "Oct 2025", cat: "event" },
];
