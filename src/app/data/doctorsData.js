// src/app/data/dataDoctors.js
import bbkumar from "../assets/doctors/DR-B.B-Kumar.png";
import drbarundatta from "../assets/doctors/DR-Barun-Datta.png";
import drKundanKumar from "../assets/doctors/DR-Kundan-Kumar.png";
import drYRadhakrishna from "../assets/doctors/DR-Y-Radhakrishna.png";
import drChayanKumarRoy from "../assets/doctors/DR-Chayan-Kumar-Roy.png";
import drMaitreyeeSarkar from "../assets/doctors/DR-Maitreyee-Sarkar.png";
import drSarwarHossain from "../assets/doctors/DR-Sarwar-Hossain.png";
import drSagarMantri from "../assets/doctors/DR-Sagar-Mantri.png";
import drMahendram from "../assets/doctors/DR-Mahendra_M.png";
import drKunalHaldar from "../assets/doctors/DR-Kunal_Halder.png";
import drMohitNahata from "../assets/doctors/DR-Mohit-Nahata.png";
import drMrinalMandal from "../assets/doctors/DR-Mrinal-Mandal.png";


const MONTHS = {
  January: 0,
  February: 1,
  March: 2,
  April: 3,
  May: 4,
  June: 5,
  July: 6,
  August: 7,
  September: 8,
  October: 9,
  November: 10,
  December: 11,
};

export function parseDoctorDate(dateText) {
  if (!dateText || typeof dateText !== "string") return null;

  const value = dateText.trim();
  if (!value) return null;

  if (/Every|Daily|Daily in the afternoon|Thursday & Sunday|Saturday|Sunday|Monday|Tuesday|Wednesday|Friday|Weekend/i.test(value)) {
    return "recurring";
  }

  const slashMatch = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (slashMatch) {
    const [, day, month, year] = slashMatch;
    return new Date(Number(year), Number(month) - 1, Number(day));
  }

  const longMatch = value.match(/^(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/i);
  if (longMatch) {
    const [, day, monthName, year] = longMatch;
    const monthIndex = MONTHS[monthName];
    if (monthIndex !== undefined) {
      return new Date(Number(year), monthIndex, Number(day));
    }
  }

  return null;
}

export function isDoctorLive(doctor) {
  if (!doctor) return false;
  if (doctor.disabled) return false;

  const appointmentDate = doctor.appointment?.date;
  const parsed = parseDoctorDate(appointmentDate);

  if (parsed === "recurring") return true;
  if (!parsed) return false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return parsed >= today;
}

export const doctorsData = [
  {
    category: "Gynecologists",
    doctors: [
      {
        name: "Dr. Mita Haldar (Ghosh)",
        info: "D.G.O., M.S., D.N.B.",
        timing: "(Daily)",
      },
      { name: "Dr. Rajmohan Ghosh", info: "D.G.O., M.S.", timing: "" },
      {
        name: "Dr. Souvik Das",
        info: "M.B.B.S (S.S.K.M), D.G.O (Kolkata Medical college)",
        timing: "",
      },
      {
        name: "Dr. Maitreyee Sarkar",
        info: "M.B.B.S, M.S (Kolkata Medical college)",
        timing: "",
      },
    ],
  },
  {
    category: "General Surgeons",
    doctors: [
      {
        name: "Dr. Raja Basak",
        info: "M.S. General and Laparoscopic Surgery, Assistant Professor, Raiganj Medical College",
        timing: "",
      },
    ],
  },
  {
    category: "General Physicians",
    doctors: [
      {
        name: "Dr. Rajiv Kumar",
        info: "M.B.B.S.",
        timing: "(Daily in the afternoon)",
      },
      { name: "Dr. Tanmoy Chaki", info: "M.B.B.S., M.D", timing: "" },
    ],
  },
  {
    category: "ENT Surgeons",
    doctors: [
      {
        name: "Dr. Kawsar Ahmed",
        info: "M.B.B.S., M.S. (ENT), PG Hospital",
        timing:
          "(Every Saturday, Sunday, Monday, Tuesday, and Wednesday ), 10 AM to 2 PM",
      },
    ],
  },
  // {
  //   category: "Neurologist",
  //   doctors: [
  //     {
  //       name: "Dr. Satyadeep Sarkar",
  //       info: "MBBS (Hons.), MD (International Medicine), MD (Neuro), P.D.T",
  //       timing: "",
  //     },
  //   ],
  // },
  {
    category: "Urologists",
    doctors: [
      {
        name: "Dr. Kundan Kumar",
        info: "M.B.B.S., M.S., Ex-Senior Resident A.I.I.M.S., New Delhi M.Ch Urology",
        timing: "",
      },
      // {
      //   name: "Dr. Bappana Venkata Bhargava",
      //   info: "Onco-Urologist, M.B.B.S., M.S., M.Ch (Urology), Dual fellowship in Robotic Surgery",
      //   timing: "",
      // },
    ],
  },
  {
    category: "Rehumatologist",
    doctors: [
      {
        name: "Dr. B.B. Kumar",
        info: "M.B.B.S, M.D, General Medicine, FIPM, Fellowship in Rehumatology (John Hopkins University)",
        timing: "",
      },
    ],
  },
  // {
  //   category: "Cardiac Surgeons",
  //   doctors: [
  //     {
  //       name: "Dr. Kaushik Mukherjee",
  //       info: "M.I.C.G., B.A.B.G., Heart Surgery",
  //       timing: "",
  //     },
  //   ],
  // },
  // {
  //   category: "Cardiologist",
  //   doctors: [
  //     {
  //       name: "Dr. Shekhar Das",
  //       info: "M.B.B.S., M.D. (Cardiologist)",
  //       timing: "",
  //     },
  //   ],
  // },
  {
    category: "Gastroenterologists",
    doctors: [
      {
        name: "Dr. Chayan Kumar Roy",
        info: "M.D. (General Medicine), D.N.B. (Gastroenterology)",
        timing: "",
      },
      {
        name: "Dr. Y. Radhakrishna",
        info: "M.D. Medicine (PGI), D.M. Gastroenterology (SGPGI), Fellow in Transplant Hepatology (New York, USA), Fellow in Therapeutic Endoscopy, La Paz, South America",
        timing: "",
      },
      {
        name: "Dr. Sagar Mantri",
        info: "M.B.B.S., M.D. (General Medicine), D.M. (Gastroenterology)",
        timing: "28th June 2026, 8:00 AM onwards",
      },
    ],
  },

  {
    category: "Oncologist",
    doctors: [
      {
        name: "Dr. Arnab Roy",
        info: "M.B.B.S., M.D. (Oncologist Specialist)",
        timing: "",
      },
    ],
  },
  {
    category: "Pediatricians",
    doctors: [
      {
        name: "Dr. Shubhajit De",
        info: "M.B.B.S., M.D. (Pediatrics), Pediatrician and Neonatologist, Attached with Institute of Child Health, Kolkata",
        timing: "",
      },
      {
        name: "Dr. MD Sarwar Hossain",
        info: "Doctor of Medicine (MD) in Paediatrics",
        timing: "",
      },
    ],
  },
  {
    category: "Neurosurgeons",
    doctors: [
      {
        name: "Dr. Mahendra M",
        info: "M.B.B.S., M.S. (General Surgery), M.Ch (Neuro Surgery)",
        timing: "4th October 2026, 10:00 AM",
      },
    ],
  },
  {
    category: "Nephrologists",
    doctors: [
      {
        name: "Dr. Kunal Haldar",
        info: "M.B.B.S. Hons, M.D. Medicine, D.M. Nephrology",
        timing: "10th October 2026, 10:00 AM",
      },
    ],
  },
  {
    category: "Physiotherapists",
    doctors: [
      {
        name: "Dr. Mrinal Mandal",
        info: "B.P.T., M.P.T. (Musculoskeletal), Certified Cupping Therapist, Certified Kinesio Taping Practitioner",
        timing: "Thursday & Sunday, 10:00 AM onwards",
      },
    ],
  },
  {
    category: "Orthopedic Surgeon",
    doctors: [
      {
        name: "Dr. Barun Dutta",
        info: "Master Of Surgery, Diplomat of National Board",
        timing: "",
      },
      {
        name: "Dr. Jishan Azad",
        info: "M.B.B.S., M.S. (Orthopaedics)",
        timing: "",
      },
      {
        name: "Dr. Mohit Nahata",
        info: "MBBS, DNB (Orthopedics), Joint Replacement and Arthroscopy Specialist",
        timing: "9.00 AM onwards, 26/09/2026",
      },
    ],
  },
  // Add other categories like Oncologist, Orthopedic etc. following same pattern
];

export const detailedDoctors = [
  // Barun Dutta
  {
    slug: "dr-barun-datta",
    name: "Dr. Barun Datta",
    displayName: "BRIGADIER DR. BARUN DATTA",
    specialty: "SENIOR ORTHOPAEDIC SURGEON",
    credentials: [
      { name: "MBBS", type: "normal" },
      { name: "MS (Orthopaedics)", type: "normal" },
      { name: "DNB (Orthopaedics)", type: "normal" },
      { name: "Arthroplasty Fellow (Australia)", type: "highlight" },
    ],
    metaItems: [
      { icon: "work_history", text: "27+ Years Experience" },
      { icon: "military_tech", text: "Retd. Brigadier, AFMC Pune" },
    ],
    hospital: "B.R Diagnostic Center",
    location: {
      name: "B.R Diagnostic Center - Malda",
      address: "B.R Diagnostic Center",
      city: "Malda, West Bengal",
    },
    appointment: {
      date: "12th December 2026",
      time: "10:00 AM to 12:00 PM",
      displayDate: "12th December 2026 (2nd Saturday)",
    },
    notice: {
      title: "Special Consultation Camp at Malda",
      text: "Brigadier Dr. Barun Datta will be available for consultation at B.R Diagnostic Center, Malda on <strong>12th December 2026 (2nd Saturday)</strong>. Book your slot now!",
    },
    appointmentTypes: [
      { value: "", label: "Select Type" },
      { value: "First Consultation", label: "First Consultation" },
      { value: "Follow-up Visit", label: "Follow-up Visit" },
      {
        value: "Joint Replacement Consultation",
        label: "Joint Replacement Consultation",
      },
      { value: "Pain Management", label: "Pain Management" },
    ],
    concernAreas: [
      "Knee Pain",
      "Hip Pain",
      "Back/Spine Pain",
      "Fracture",
      "Arthritis",
      "Other",
    ],
    medicalHistory: {
      label: "Any Previous Surgeries?",
      name: "procedure_history",
      options: [
        { value: "Yes", label: "Yes" },
        { value: "No", label: "No", checked: true },
      ],
    },
    trustCredentials: [
      { icon: "school", title: "MBBS, MS, DNB", subtitle: "Medical Graduate" },
      {
        icon: "military_tech",
        title: "Retd. Brigadier",
        subtitle: "AFMC Pune",
      },
      { icon: "public", title: "Arthroplasty Fellow", subtitle: "Australia" },
    ],
    specializations: [
      { icon: "skeleton", title: "Joint Replacement" },
      { icon: "accessibility_new", title: "Spine & Back Disorders" },
      { icon: "healing", title: "Fractures & Sports Injuries" },
      { icon: "medical_services", title: "Arthritis & Bone Degeneration" },
    ],
    specialtyInterests: [
      { icon: "check_circle", title: "High-precision Joint Replacements" },
      { icon: "check_circle", title: "Complex Bone Disorders" },
    ],
    avatar: drbarundatta,
  },

  // BB Kumar

  {
    slug: "dr-bb-kumar",
    name: "Dr. B.B. Kumar",
    displayName: "DR. B.B. KUMAR",
    specialty: "GENERAL PHYSICIAN | RHEUMATOLOGIST",
    credentials: [
      { name: "MBBS", type: "normal" },
      { name: "MD - General Medicine", type: "normal" },
      { name: "Rheumatology Training (USA)", type: "highlight" },
    ],
    metaItems: [
      { icon: "work_history", text: "17+ Years Experience" },
      { icon: "local_hospital", text: "Wellness Plus Polyclinic, Pune" },
    ],
    hospital: "B.R Diagnostic Center",
    location: {
      name: "B.R Diagnostic Center - Malda",
      address: "B.R Diagnostic Center",
      city: "Malda, West Bengal",
    },
    appointment: {
      date: "01/12/2026",
      time: "8:30 AM to 11:30 AM",
      displayDate: "01/12/2026 (Tuesday)",
    },
    notice: {
      title: "Special Consultation Camp at Malda",
      text: "Dr. B.B. Kumar will be available for consultation at B.R Diagnostic Center, Malda on <strong>01/12/2026</strong> from <strong>8:30 AM onwards</strong>. Book your slot now!",
    },
    appointmentTypes: [
      { value: "", label: "Select Type" },
      { value: "First Consultation", label: "First Consultation" },
      { value: "Follow-up Visit", label: "Follow-up Visit" },
      {
        value: "Rheumatology Consultation",
        label: "Rheumatology Consultation",
      },
      { value: "Pain Management", label: "Pain Management" },
      { value: "General Health Checkup", label: "General Health Checkup" },
    ],
    concernAreas: [
      "Joint Pain",
      "Arthritis",
      "Back Pain",
      "Fever/Infection",
      "Diabetes",
      "Hypertension",
      "Other",
    ],
    medicalHistory: {
      label: "Any Chronic Conditions?",
      name: "procedure_history",
      options: [
        { value: "Yes", label: "Yes" },
        { value: "No", label: "No", checked: true },
      ],
    },
    trustCredentials: [
      {
        icon: "school",
        title: "MBBS, MD (General Medicine)",
        subtitle: "Medical Graduate",
      },
      { icon: "public", title: "Rheumatology Training", subtitle: "USA" },
      {
        icon: "verified",
        title: "Medical Registration Verified",
        subtitle: "17+ Years Experience",
      },
    ],
    specializations: [
      { icon: "medical_services", title: "General Medicine" },
      { icon: "skeleton", title: "Rheumatology" },
      { icon: "healing", title: "Pain Management" },
      { icon: "accessibility_new", title: "Movement Disorders" },
    ],
    specialtyInterests: [
      { icon: "check_circle", title: "Arthritis & Autoimmune Diseases" },
      { icon: "check_circle", title: "Diabetes & Hypertension Control" },
    ],
    avatar: bbkumar,
  },

  // Kundan Kumar

  {
    slug: "dr-kundan-kumar",
    name: "Dr. Kundan Kumar",
    displayName: "DR. KUNDAN KUMAR",
    specialty: "UROLOGIST",
    credentials: [
      { name: "MBBS", type: "normal" },
      { name: "MS (General Surgery)", type: "normal" },
      { name: "MCh (Urology)", type: "highlight" },
    ],
    metaItems: [
      { icon: "work_history", text: "15+ Years Experience" },
      { icon: "local_hospital", text: "Ex-SR AIIMS" },
    ],
    hospital: "B.R Diagnostic Center",
    location: {
      name: "B.R Diagnostic Center - Malda",
      address: "B.R Diagnostic Center",
      city: "Malda, West Bengal",
    },
    appointment: {
      date: "09/01/2027",
      time: "08:30 AM to 10:30 AM",
      displayDate: "09/01/2027 (Saturday)",
    },
    notice: {
      title: "Special Consultation Camp at Malda",
      text: "Dr. Kundan Kumar will be available for consultation at B.R Diagnostic Center, Malda on <strong>09/01/2027 (Saturday)</strong> from <strong>8:30 AM onwards</strong>. Book your slot now!",
    },
    appointmentTypes: [
      { value: "", label: "Select Type" },
      { value: "First Consultation", label: "First Consultation" },
      { value: "Follow-up Visit", label: "Follow-up Visit" },
      { value: "Urology Consultation", label: "Urology Consultation" },
    ],
    concernAreas: [
      "Kidney Stone",
      "Urinary Issues",
      "Prostate Problem",
      "Bladder Pain",
      "Infertility",
      "Other",
    ],
    medicalHistory: {
      label: "Any Previous Surgeries?",
      name: "procedure_history",
      options: [
        { value: "Yes", label: "Yes" },
        { value: "No", label: "No", checked: true },
      ],
    },
    trustCredentials: [
      { icon: "school", title: "MBBS, MS, MCh", subtitle: "Medical Graduate" },
      { icon: "local_hospital", title: "Ex-SR AIIMS", subtitle: "New Delhi" },
      {
        icon: "verified",
        title: "Medical Registration Verified",
        subtitle: "15+ Years Experience",
      },
    ],
    specializations: [
      { icon: "water_drop", title: "Kidney & Ureteric Stones" },
      { icon: "wc", title: "Prostate Enlargement (BPH)" },
      { icon: "healing", title: "Urinary Tract Infections" },
      { icon: "medical_services", title: "Bladder Disorders" },
    ],
    specialtyInterests: [
      { icon: "check_circle", title: "Advanced Urological Procedures" },
      { icon: "check_circle", title: "Male Infertility & Renal Transplants" },
    ],
    avatar: drKundanKumar,
  },

  // Y Radhakrishna

  {
    slug: "dr-y-radhakrishna",
    name: "Dr. Y. Radhakrishna",
    displayName: "DR. Y. RADHAKRISHNA",
    specialty: "GASTROENTEROLOGIST",
    credentials: [
      { name: "MBBS", type: "normal" },
      { name: "MD (General Medicine)", type: "normal" },
      { name: "DM (Gastroenterology)", type: "highlight" },
    ],
    metaItems: [
      { icon: "work_history", text: "22+ Years Experience" },
      { icon: "medical_services", text: "Digestive & Liver Care" },
    ],
    hospital: "B.R Diagnostic Center",
    location: {
      name: "B.R Diagnostic Center - Malda",
      address: "B.R Diagnostic Center",
      city: "Malda, West Bengal",
    },
    appointment: {
      date: "16/01/2027",
      time: "08:00 AM (Full Day)",
      displayDate: "16/01/2027 (Saturday)",
    },
    notice: {
      title: "Special Consultation Camp at Malda",
      text: "Dr. Y. Radhakrishna will be available for consultation at B.R Diagnostic Center, Malda on <strong>16/01/2027 (Saturday)</strong> from <strong>8:00 AM for the full day</strong>. Book your slot now!",
    },
    appointmentTypes: [
      { value: "", label: "Select Type" },
      { value: "First Consultation", label: "First Consultation" },
      { value: "Follow-up Visit", label: "Follow-up Visit" },
      {
        value: "Gastroenterology Consultation",
        label: "Gastroenterology Consultation",
      },
      { value: "Liver Care", label: "Liver Care" },
    ],
    concernAreas: [
      "Stomach Pain",
      "Acid Reflux/Acidity",
      "Liver Issues",
      "Digestion Problem",
      "Bleeding",
      "Other",
    ],
    medicalHistory: {
      label: "Any Chronic Conditions?",
      name: "procedure_history",
      options: [
        { value: "Yes", label: "Yes" },
        { value: "No", label: "No", checked: true },
      ],
    },
    trustCredentials: [
      { icon: "school", title: "MBBS, MD, DM", subtitle: "Medical Graduate" },
      {
        icon: "verified",
        title: "Medical Registration Verified",
        subtitle: "22+ Years Experience",
      },
    ],
    specializations: [
      { icon: "medical_services", title: "Liver Diseases" },
      { icon: "healing", title: "Pancreatic Disorders" },
      { icon: "local_hospital", title: "Acid Reflux (GERD)" },
      { icon: "bloodtype", title: "GI Bleeding" },
    ],
    specialtyInterests: [
      { icon: "check_circle", title: "IBD & IBS Management" },
      { icon: "check_circle", title: "Digestive Cancers" },
    ],
    avatar: drYRadhakrishna,
  },

  // Chayan Kumar Roy

  {
    slug: "dr-chayan-kumar-roy",
    disabled: true,
    name: "Dr. Chayan Kumar Roy",
    displayName: "DR. CHAYAN KUMAR ROY",
    specialty: "GASTROENTEROLOGIST",
    credentials: [
      { name: "MBBS", type: "normal" },
      { name: "MD (General Medicine)", type: "normal" },
      { name: "DNB (Gastroenterology)", type: "highlight" },
    ],
    metaItems: [
      { icon: "work_history", text: "11+ Years Experience" },
      { icon: "medical_services", text: "Digestive & Liver Care" },
    ],
    hospital: "B.R Diagnostic Center",
    location: {
      name: "B.R Diagnostic Center - Malda",
      address: "B.R Diagnostic Center",
      city: "Malda, West Bengal",
    },
    appointment: {
      date: "11/11/2026",
      time: "09:00 AM onwards",
      displayDate: "11/11/2026",
    },
    notice: {
      title: "Special Consultation Camp at Malda",
      text: "Dr. Chayan Kumar Roy will be available for consultation at B.R Diagnostic Center, Malda on <strong>11/11/2026</strong>. Book your slot now!",
    },
    appointmentTypes: [
      { value: "", label: "Select Type" },
      { value: "First Consultation", label: "First Consultation" },
      { value: "Follow-up Visit", label: "Follow-up Visit" },
      {
        value: "Gastroenterology Consultation",
        label: "Gastroenterology Consultation",
      },
      { value: "Stomach Care", label: "Stomach Care" },
    ],
    concernAreas: [
      "Indigestion",
      "Bloating",
      "Acidity",
      "Stomach Discomfort",
      "Digestive Disorders",
      "Other",
    ],
    medicalHistory: {
      label: "Any Chronic Conditions?",
      name: "procedure_history",
      options: [
        { value: "Yes", label: "Yes" },
        { value: "No", label: "No", checked: true },
      ],
    },
    trustCredentials: [
      { icon: "school", title: "MBBS, MD, DNB", subtitle: "Medical Graduate" },
      { icon: "local_hospital", title: "Gastroenterology Specialist", subtitle: "Digestive Care" },
      {
        icon: "verified",
        title: "Medical Registration Verified",
        subtitle: "11+ Years Experience",
      },
    ],
    specializations: [
      { icon: "medical_services", title: "Acid Reflux" },
      { icon: "healing", title: "Abdominal Pain" },
      { icon: "local_hospital", title: "Digestive Disorders" },
      { icon: "bloodtype", title: "Liver Care" },
    ],
    specialtyInterests: [
      { icon: "check_circle", title: "GERD Management" },
      { icon: "check_circle", title: "Functional Gut Disorders" },
    ],
    avatar: drChayanKumarRoy,
  },

  // Mohit Nahata

  {
    slug: "dr-mohit-nahata",
    disabled: true,
    name: "Dr. Mohit Nahata",
    displayName: "DR. MOHIT NAHATA",
    specialty: "CONSULTANT ORTHOPEDIC TRAUMA & JOINT SPECIALIST",
    credentials: [
      { name: "MBBS", type: "normal" },
      { name: "DNB (Orthopedics)", type: "normal" },
      { name: "Fellowship in Robotic Joint Replacement", type: "highlight" },
      { name: "Fellowship in Arthroscopy & Sports Medicine", type: "highlight" },
    ],
    metaItems: [
      { icon: "work_history", text: "9+ Years Experience" },
      { icon: "medical_services", text: "Orthopedic Trauma & Joint Specialist" },
    ],
    hospital: "Even Hospital, HBR Layout; Koshys Hospital, TC Palya",
    location: {
      name: "Bengaluru Consultation Locations",
      address: "Even Hospital, HBR Layout; Koshys Hospital, TC Palya",
      city: "Bengaluru",
    },
    appointment: {
      date: "26/09/2026",
      time: "9.00 AM onwards",
      displayDate: "26/09/2026 (Saturday)",
    },
    notice: {
      title: "Consultation Details",
      text: "Dr. Mohit Nahata is a Consultant Orthopedic Trauma and Joint Specialist at <strong>Even Hospital, HBR Layout</strong> and <strong>Koshys Hospital, TC Palya</strong>. He is also a Visiting Consultant at Manipal Hospital (Yeshwantpur & Yelahanka), Sparsh Hospital (Yeshwantpur & Hennur), and Fortis Hospital (Yeshwantpur & Cunningham Rd.). Consultation date: <strong>26/09/2026 (Saturday)</strong>, from <strong>9.00 AM onwards</strong>.",
    },
    appointmentTypes: [
      { value: "", label: "Select Type" },
      { value: "First Consultation", label: "First Consultation" },
      { value: "Follow-up Visit", label: "Follow-up Visit" },
      { value: "Joint Replacement Consultation", label: "Joint Replacement Consultation" },
      { value: "Arthroscopy and Sports Medicine", label: "Arthroscopy and Sports Medicine" },
      { value: "Trauma Consultation", label: "Trauma Consultation" },
    ],
    concernAreas: [
      "Knee Pain",
      "Hip Pain",
      "Sports Injury",
      "Fracture or Trauma",
      "Joint Replacement",
      "Other",
    ],
    medicalHistory: {
      label: "Any Previous Surgeries?",
      name: "procedure_history",
      options: [
        { value: "Yes", label: "Yes" },
        { value: "No", label: "No", checked: true },
      ],
    },
    trustCredentials: [
      { icon: "school", title: "MBBS, DNB", subtitle: "Orthopedics" },
      { icon: "smart_toy", title: "Robotic Joint Replacement", subtitle: "Fellowship" },
      { icon: "sports_medicine", title: "Arthroscopy & Sports Medicine", subtitle: "Fellowship" },
    ],
    specializations: [
      { icon: "healing", title: "Orthopedic Trauma" },
      { icon: "accessibility_new", title: "Joint Replacement" },
      { icon: "sports_medicine", title: "Arthroscopy & Sports Medicine" },
      { icon: "medical_services", title: "Robotic Joint Replacement" },
    ],
    specialtyInterests: [
      { icon: "local_hospital", title: "Even Hospital, HBR Layout" },
      { icon: "local_hospital", title: "Koshys Hospital, TC Palya" },
      { icon: "check_circle", title: "Visiting Consultant at Manipal, Sparsh & Fortis Hospitals" },
    ],
    avatar: drMohitNahata,
  },

  // maitreyee sarkar

  {
    slug: "dr-maitreyee-sarkar",
    name: "Dr. Maitreyee Sarkar",
    displayName: "DR. MAITREYEE SARKAR",
    specialty: "OBSTETRICS & GYNAECOLOGY",
    credentials: [
      { name: "MS", type: "normal" },
      // { name: "DGO", type: "normal" },
      // { name: "DNB (Gastroenterology)", type: "highlight" },
    ],
    metaItems: [
      { icon: "work_history", text: "5+ Years Experience" },
      { icon: "medical_services", text: "Obstetrics & Gynaecology" },
    ],
    hospital: "B.R Diagnostic Center",
    location: {
      name: "B.R Diagnostic Center - Malda",
      address: "B.R Diagnostic Center",
      city: "Malda, West Bengal",
    },
    appointment: {
      date: "Every Sunday, Monday, Tuesday, Wednesday",
      time: "9.30 AM Onwards",
      displayDate: "Every Sunday, Monday, Tuesday, Wednesday",
    },
    notice: {
      title: "Special Consultation Camp at Malda",
      text: "Dr. Maitreyee Sarkar will be available for consultation at B.R Diagnostic Center, Malda on <strong>Every Sunday, Monday, Tuesday, Wednesday, from 9.30 AM onwards</strong>. Book your slot now!",
    },
    appointmentTypes: [
      { value: "", label: "Select Type" },
      { value: "First Consultation", label: "First Consultation" },
      { value: "Follow-up Visit", label: "Follow-up Visit" },
      {
        value: "Obstetrics & Gynaecology Consultation",
        label: "Obstetrics & Gynaecology Consultation",
      },
    ],
    concernAreas: [
      "Pregnancy Care",
      "Menstrual Irregularities",
      "PCOS",
      "Infertility",
      "Menopause",
      "Other",
    ],
    medicalHistory: {
      label: "Any Chronic Conditions?",
      name: "procedure_history",
      options: [
        { value: "Yes", label: "Yes" },
        { value: "No", label: "No", checked: true },
      ],
    },
    trustCredentials: [
      { icon: "school", title: "MBBS, MD, DM", subtitle: "Medical Graduate" },
      {
        icon: "verified",
        title: "Medical Registration Verified",
        subtitle: "5+ Years Experience",
      },
    ],
    specializations: [
      { icon: "medical_services", title: "Pregnancy Care" },
      { icon: "healing", title: "Menstrual Irregularities" },
      { icon: "local_hospital", title: "PCOS" },
      { icon: "bloodtype", title: "Infertility" },
      { icon: "medical_services", title: "Menopause" },
    ],
    specialtyInterests: [
      { icon: "check_circle", title: "High-Risk Pregnancies" },
      { icon: "check_circle", title: "Laparoscopic Surgeries" },
    ],
    avatar: drMaitreyeeSarkar,
  },

  // sarwar hossain

  {
    slug: "dr-sarwar-hossain",
    name: "Dr. Sarwar Hossain",
    displayName: "DR. SARWAR HOSSAIN",
    specialty: "PEDIATRICS & NEONATOLOGY",
    credentials: [
      { name: "MD Pediatrics", type: "normal" },
      { name: "PGPN (Boston University, USA)", type: "normal" },
      { name: "Ex-AIIMS Kalyani", type: "highlight" },
    ],
    metaItems: [
      { icon: "workspace_premium", text: "Ex-AIIMS Kalyani" },
      { icon: "medical_services", text: "Pediatrician & Neonatologist" },
    ],
    hospital: "B.R Diagnostic Center",
    location: {
      name: "B.R Diagnostic Center - Malda",
      address: "B.R Diagnostic Center",
      city: "Malda, West Bengal",
    },
    appointment: {
      date: "Monday to Saturday",
      time: "8.00 AM to 12.00 PM",
      displayDate: "Everyday (Except Sunday)",
    },
    notice: {
      title: "Special Pediatric Consultation Camp at Malda",
      text: "Dr. Sarwar Hossain will be available for consultation at B.R Diagnostic Center, Malda on <strong>Everyday except Sunday, from 8.00 AM to 12.00 PM</strong>. Book your slot now!",
    },
    appointmentTypes: [
      { value: "", label: "Select Type" },
      { value: "First Consultation", label: "First Consultation" },
      { value: "Follow-up Visit", label: "Follow-up Visit" },
      {
        value: "Pediatric Consultation",
        label: "Pediatric Consultation",
      },
      {
        value: "Vaccination",
        label: "Vaccination",
      },
    ],
    concernAreas: [
      "Newborn Care",
      "Vaccination",
      "Growth Monitoring",
      "Childhood Illnesses",
      "General Pediatrics",
      "Other",
    ],
    medicalHistory: {
      label: "Any Chronic Conditions?",
      name: "procedure_history",
      options: [
        { value: "Yes", label: "Yes" },
        { value: "No", label: "No", checked: true },
      ],
    },
    trustCredentials: [
      {
        icon: "school",
        title: "MBBS (Hons.), MD",
        subtitle: "Medical Graduate",
      },
      {
        icon: "verified",
        title: "PGPN",
        subtitle: "Boston University, USA",
      },
    ],
    specializations: [
      { icon: "child_care", title: "Child Specialist" },
      { icon: "baby_changing_station", title: "Newborn Care Expert" },
      { icon: "vaccines", title: "Vaccination" },
      { icon: "monitor_weight", title: "Growth Monitoring" },
      { icon: "health_and_safety", title: "Trusted Pediatric Consultation" },
    ],
    specialtyInterests: [
      { icon: "check_circle", title: "Neonatology" },
      { icon: "check_circle", title: "Advanced Pediatric Care" },
    ],
    avatar: drSarwarHossain,
  },

  // Sagar Mantri

  {
    slug: "dr-sagar-mantri",
    disabled: true,
    name: "Dr. Sagar Mantri",
    displayName: "DR. SAGAR MANTRI",
    specialty: "GASTROENTEROLOGIST",
    credentials: [
      { name: "MBBS", type: "normal" },
      { name: "MD (General Medicine)", type: "normal" },
      { name: "DM (Gastroenterology)", type: "highlight" },
    ],
    metaItems: [
      { icon: "work_history", text: "5+ Years Experience" },
      { icon: "medical_services", text: "Digestive & Liver Care" },
    ],
    hospital: "B.R Diagnostic Center",
    location: {
      name: "B.R Diagnostic Center - Malda",
      address: "B.R Diagnostic Center",
      city: "Malda, West Bengal",
    },
    appointment: {
      date: "28th June 2026",
      time: "8:00 AM onwards",
      displayDate: "28th June 2026 (Sunday)",
    },
    notice: {
      title: "Special Consultation Camp at Malda",
      text: "Dr. Sagar Mantri will be available for consultation at B.R Diagnostic Center, Malda on <strong>28th June 2026</strong>. Book your slot now!",
    },
    appointmentTypes: [
      { value: "", label: "Select Type" },
      { value: "First Consultation", label: "First Consultation" },
      { value: "Follow-up Visit", label: "Follow-up Visit" },
      {
        value: "Gastroenterology Consultation",
        label: "Gastroenterology Consultation",
      },
      { value: "Liver Care", label: "Liver Care" },
    ],
    concernAreas: [
      "Stomach Pain",
      "Acid Reflux/Acidity",
      "Liver Issues",
      "Digestion Problem",
      "Bleeding",
      "Other",
    ],
    medicalHistory: {
      label: "Any Chronic Conditions?",
      name: "procedure_history",
      options: [
        { value: "Yes", label: "Yes" },
        { value: "No", label: "No", checked: true },
      ],
    },
    trustCredentials: [
      { icon: "school", title: "MBBS, MD, DM", subtitle: "Medical Graduate" },
      {
        icon: "verified",
        title: "Medical Registration Verified",
        subtitle: "5+ Years Experience",
      },
    ],
    specializations: [
      { icon: "medical_services", title: "Liver Diseases" },
      { icon: "healing", title: "Pancreatic Disorders" },
      { icon: "local_hospital", title: "Acid Reflux (GERD)" },
      { icon: "bloodtype", title: "GI Bleeding" },
    ],
    specialtyInterests: [
      { icon: "check_circle", title: "IBD & IBS Management" },
      { icon: "check_circle", title: "Digestive Cancers" },
    ],
    avatar: drSagarMantri,
  },

  // Mahendra M
  {
    slug: "dr-mahendra-m",
    disabled: true,
    name: "Dr. Mahendra M",
    displayName: "DR. MAHENDRA M",
    specialty: "CONSULTANT NEUROSURGEON",
    credentials: [
      { name: "MBBS", type: "normal" },
      { name: "MS (General Surgery)", type: "normal" },
      { name: "MCh (Neuro Surgery)", type: "highlight" },
    ],
    metaItems: [
      { icon: "work_history", text: "13 Years Experience" },
      { icon: "local_hospital", text: "Consultant Neurosurgeon, B.R Diagnostic Centre" },
    ],
    hospital: "B.R Diagnostic Centre Pvt Ltd",
    location: {
      name: "B.R Diagnostic Centre - Malda",
      address: "3 No. Govt Colony, (Near NCC Quarter)",
      city: "Malda-732101, West Bengal, India",
    },
    appointment: {
      date: "4th October 2026",
      time: "10:00 AM",
      displayDate: "4th October 2026",
    },
    notice: {
      title: "Special Consultation Camp at Malda",
      text: "Dr. Mahendra M, Consultant Neurosurgeon will be available for consultation at B.R Diagnostic Centre, Malda on <strong>4th October 2026</strong>. Book your slot now!",
    },
    appointmentTypes: [
      { value: "", label: "Select Type" },
      { value: "First Consultation", label: "First Consultation" },
      { value: "Follow-up Visit", label: "Follow-up Visit" },
      {
        value: "Neurosurgery Consultation",
        label: "Neurosurgery Consultation",
      },
      { value: "Pain Management", label: "Pain Management" },
    ],
    concernAreas: [
      "Headache / Migraine",
      "Spine / Back Pain",
      "Brain Tumor",
      "Nerve Related Issues",
      "Neurological Disorders",
      "Other",
    ],
    medicalHistory: {
      label: "Any Previous Surgeries?",
      name: "procedure_history",
      options: [
        { value: "Yes", label: "Yes" },
        { value: "No", label: "No", checked: true },
      ],
    },
    trustCredentials: [
      { icon: "school", title: "MBBS, MS, MCh", subtitle: "Medical Graduate" },
      {
        icon: "work_history",
        title: "13+ Years",
        subtitle: "Experience",
      },
      { icon: "medical_services", title: "Neurosurgeon", subtitle: "Consultant" },
    ],
    specializations: [
      { icon: "psychology", title: "Brain Tumor Surgery" },
      { icon: "accessibility_new", title: "Spine Surgery" },
      { icon: "bloodtype", title: "Vascular Neurosurgery" },
      { icon: "healing", title: "Peripheral Nerve Surgery" },
      { icon: "emergency", title: "Neurocritical Care" },
    ],
    specialtyInterests: [
      { icon: "check_circle", title: "Advanced Brain Tumor Surgeries" },
      { icon: "check_circle", title: "Complex Spine Procedures" },
    ],
    avatar: drMahendram,
  },

  // Kunal Haldar
  {
    slug: "dr-kunal-haldar",
    disabled: true,
    name: "Dr. Kunal Haldar",
    displayName: "DR. KUNAL HALDAR",
    specialty: "CONSULTANT NEPHROLOGIST",
    credentials: [
      { name: "MBBS Hons", type: "normal" },
      { name: "MD Medicine", type: "normal" },
      { name: "DM Nephrology", type: "highlight" },
    ],
    metaItems: [
      { icon: "work_history", text: "Consultant Nephrologist" },
      { icon: "local_hospital", text: "B.R Diagnostic Centre" },
    ],
    hospital: "B.R Diagnostic Centre Pvt Ltd",
    location: {
      name: "B.R Diagnostic Centre - Malda",
      address: "3 No. Govt Colony, (Near NCC Quarter)",
      city: "Malda-732101, West Bengal, India",
    },
    appointment: {
      date: "10th October 2026",
      time: "10:00 AM",
      displayDate: "10th October 2026 (Saturday)",
    },
    notice: {
      title: "Special Consultation Camp at Malda",
      text: "Dr. Kunal Haldar, DM (Nephrology) will be available for consultation at B.R Diagnostic Centre, Malda on <strong>10th October 2026</strong>. Book your slot now!",
    },
    appointmentTypes: [
      { value: "", label: "Select Type" },
      { value: "First Consultation", label: "First Consultation" },
      { value: "Follow-up Visit", label: "Follow-up Visit" },
      {
        value: "Dialysis Guidance",
        label: "Dialysis Guidance",
      },
      { value: "Hypertension Management", label: "Hypertension Management" },
    ],
    concernAreas: [
      "Kidney Disease",
      "Kidney Stones",
      "Urinary Disorders",
      "Hypertension",
      "Dialysis Guidance",
      "Other",
    ],
    medicalHistory: {
      label: "Any Previous Surgeries?",
      name: "procedure_history",
      options: [
        { value: "Yes", label: "Yes" },
        { value: "No", label: "No", checked: true },
      ],
    },
    trustCredentials: [
      { icon: "school", title: "MBBS Hons, MD, DM", subtitle: "Medical Graduate" },
      {
        icon: "medical_services",
        title: "Nephrologist",
        subtitle: "Consultant",
      },
      { icon: "local_hospital", title: "DM Nephrology", subtitle: "Specialist" },
    ],
    specializations: [
      { icon: "bloodtype", title: "Kidney Disease" },
      { icon: "healing", title: "Kidney Stones" },
      { icon: "water_drop", title: "Urinary Disorders" },
      { icon: "monitor_heart", title: "Hypertension" },
      { icon: "medical_services", title: "Dialysis Guidance" },
    ],
    specialtyInterests: [
      { icon: "check_circle", title: "Early Kidney Disease Diagnosis" },
      { icon: "check_circle", title: "Comprehensive Dialysis Care" },
    ],
    avatar: drKunalHaldar,
  },

  // Mrinal Mandal
  {
    slug: "dr-mrinal-mandal",
    name: "Dr. Mrinal Mandal",
    displayName: "DR. MRINAL MANDAL",
    specialty: "PHYSIOTHERAPIST & REHABILITATION SPECIALIST",
    credentials: [
      { name: "BPT", type: "normal" },
      { name: "MPT (Musculoskeletal)", type: "normal" },
      { name: "Certified Cupping Therapist", type: "highlight" },
      { name: "Certified Kinesio Taping Practitioner", type: "highlight" },
    ],
    metaItems: [
      { icon: "local_hospital", text: "B.R Diagnostic Centre" },
    ],
    hospital: "B.R Diagnostic Centre Pvt Ltd",
    location: {
      name: "B.R Diagnostic Centre - Malda",
      address: "3 No. Govt Colony, (Near NCC Quarter)",
      city: "Malda-732101, West Bengal, India",
    },
    appointment: {
      date: "Thursday & Sunday",
      time: "10:00 AM onwards",
      displayDate: "Thursday & Sunday",
    },
    notice: {
      title: "Physiotherapy & Rehabilitation Consultation",
      text: "Dr. Mrinal Mandal will be available for consultation at B.R Diagnostic Centre, Malda on <strong>Thursday & Sunday from 10:00 AM onwards</strong>. Book your slot now!",
    },
    appointmentTypes: [
      { value: "", label: "Select Type" },
      { value: "First Consultation", label: "First Consultation" },
      { value: "Follow-up Visit", label: "Follow-up Visit" },
      {
        value: "Physiotherapy Assessment",
        label: "Physiotherapy Assessment",
      },
      { value: "Rehabilitation Planning", label: "Rehabilitation Planning" },
      { value: "Pain Management Session", label: "Pain Management Session" },
      { value: "Cupping Therapy", label: "Cupping Therapy" },
    ],
    concernAreas: [
      "Back Pain",
      "Neck Pain",
      "Shoulder Pain",
      "Knee Pain",
      "Ankle Pain",
      "Frozen Shoulder",
      "Tennis Elbow",
      "Sports Injuries",
      "Post-Surgery Rehab",
      "Stroke Rehabilitation",
      "Pediatric Rehabilitation",
      "Other",
    ],
    medicalHistory: {
      label: "Any Previous Physiotherapy Treatment?",
      name: "procedure_history",
      options: [
        { value: "Yes", label: "Yes" },
        { value: "No", label: "No", checked: true },
      ],
    },
    trustCredentials: [
      {
        icon: "school",
        title: "BPT, MPT (Musculoskeletal)",
        subtitle: "Medical Graduate",
      },
      {
        icon: "verified",
        title: "Certified Cupping Therapist",
        subtitle: "International Certification",
      },
      {
        icon: "verified",
        title: "Kinesio Taping Certified",
        subtitle: "Advanced Practitioner",
      },
      {
        icon: "work_history",
        title: "12+ Years",
        subtitle: "Clinical Experience",
      },
    ],
    specializations: [
      { icon: "accessibility_new", title: "Musculoskeletal Physiotherapy" },
      { icon: "healing", title: "Pain Management" },
      { icon: "favorite", title: "Sports Rehabilitation" },
      { icon: "child_care", title: "Pediatric Rehabilitation" },
      { icon: "psychology", title: "Neurological Rehabilitation" },
      { icon: "spa", title: "Cupping Therapy" },
    ],
    specialtyInterests: [
      { icon: "check_circle", title: "Chronic Pain Management" },
      { icon: "check_circle", title: "Post-Operative Rehabilitation" },
      { icon: "check_circle", title: "Pediatric Neurological Conditions" },
    ],
    avatar: drMrinalMandal,
  },
];
