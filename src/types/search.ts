// Static homepage content. Replace with CMS/API calls in the Server Components when available.
export const developers = ["Palm Olympia", "M3M", "Lodha", "DLF", "Sobha Realty", "Omaxe", "Emaar India"];

export const projectFilters = ["Newest", "Highest ROI", "Luxury", "Ready To Move", "Under construction"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export interface Project {
  name: string; location: string; price: string; config: string;
  possession: string; score: string; badge: string; tags: ProjectFilter[];
}

export const projects: Project[] = [
  { name: "Samsara Vilasa 2.0", location: "Sector 63, Gurgaon", price: "₹ 4.97 Cr*", config: "3,4 BHK", possession: "Dec 2027", score: "9.2/10", badge: "Luxury", tags: ["Newest", "Luxury", "Under construction"] },
  { name: "Ace The Nest Noida", location: "Sector 22A, Greater Noida", price: "₹ 55 Lakhs*", config: "1 BHK residences", possession: "Dec 2026", score: "9.5/10", badge: "New Launch", tags: ["Newest", "Ready To Move"] },
  { name: "M3M Capital Gurgaon", location: "Sector 113, Gurugram", price: "₹ 2.93 Cr*", config: "2,4 BHK residences", possession: "Dec 2026", score: "9.6/10", badge: "Premium", tags: ["Newest", "Luxury", "Ready To Move"] },
  { name: "Emaar Urban Oasis", location: "Sector 71, Gurgaon", price: "₹ 4 Cr*", config: "3,4 BHK residences", possession: "Dec 2027", score: "9.5/10", badge: "High ROI", tags: ["Newest", "Highest ROI", "Under construction"] },
];

export const markets = [
  { city: "Gurgaon", price: "16,500" }, { city: "Noida", price: "6,250" }, { city: "Pune", price: "9,200" },
  { city: "Mumbai", price: "27,000" }, { city: "Bangalore", price: "11,000" },
];

export const insights = [
  // Listed column by column to match the two-row desktop grid
  { id: 1, title: "Regional Plan 2041: A New Era for NCR", text: "Featured by United News of India...", source: "UNI" },
  { id: 3, title: "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%", text: "Analyzing how the Jewar Airport corridor has transformed Yamuna Expressway into one of NCR's fastest-growing investment", source: "News18" },
  { id: 2, title: "What Really Determines Real Estate Returns Today", text: "Why infrastructure-led growth is becoming the biggest driver of long-term real estate wealth creation.", source: "Outlook" },
  { id: 4, title: "North Chennai's New Momentum", text: "Exploring the transformation of North Chennai from an industrial hub to an emerging residential destination.", source: "TimesProperty" },
];

export const awards = [
  { tag: "Award", title: "Excellent Iconic Real Estate Consultancy", text: "Awarded at ET Now Business Conclave & Awards", source: "Economic Times" },
  { tag: "Award", title: "Excellence in Real Estate Consultancy (2025)", text: "Awarded in ET Leadership Excellence Awards (North)", source: "Media Coverage" },
  { tag: "Award", title: "Emerging Proptech Brand of the Year", text: "Awarded at ET Young Industry Leaders Awards 2025", source: "Economic Times" },
  { tag: "Media Coverage", title: "Excellence in Real Estate Advisory Services (2024)", text: "Awarded in Times Realty & Infrastructure Conclave", source: "" },
];

export const reasons = [
  { icon: "shield", tint: "#fbe0e8", color: "#e51a4b", title: "Verified Network", text: "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects." },
  { icon: "rupee", tint: "#dcfce7", color: "#15803d", title: "Strategic Advisory", text: "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans." },
  { icon: "trend", tint: "#e0f4ff", color: "#0284c7", title: "Research-Led Insights", text: "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance" },
  { icon: "handshake", tint: "#fff1d6", color: "#d97706", title: "End-to-End Assistance", text: "From property selection to post-sales support, we stay with you throughout your investment journey." },
] as const;

export const offices = [
  { city: "Noida HQ", badge: "Head Office", address: "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305" },
  { city: "Gurgaon", badge: "Experience Centre", address: "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018" },
  { city: "Dubai", badge: "Experience Centre", address: "2107, Conrad Business Towers, Next to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE" },
  { city: "Mumbai (Thane West)", badge: "Experience Centre", address: "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607" },
  { city: "Pune", badge: "Head Office", address: "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045" },
  { city: "Bangalore", badge: "Head Office", address: "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043" },
  { city: "Hyderabad", badge: "Head Office", address: "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072" },
  { city: "Kolkata", badge: "Head Office", address: "Mani Casadona, Unit No. 5WS2E, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156" },
];

export const contact = { phone: "+91 98800 83870", tel: "+919880083870", email: "info@investoxpert.com", hours: "Mon - Fri: 9:30 AM - 6:30 PM" };

export const stats = [
  { icon: "building", value: "8", label: "Experience Centres", note: "Across India's key markets" },
  { icon: "people", value: "200+", label: "Investment Advisors", note: "Certified real estate experts" },
  { icon: "handshake", value: "5,000+", label: "Client Meetings", note: "Successful consultations" },
  { icon: "pin", value: "", label: "Pan India Presence", note: "Strong footprint. Local expertise. National reach." },
] as const;

export const stories = [
  { name: "Rahul & Nisha Malhotra", role: "Homebuyers, Noida", city: "Noida", quote: "Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure." },
  { name: "Vikram Mehta", role: "", city: "Mumbai", quote: "" },
  { name: "Rahul Sharma", role: "", city: "Gurugram", quote: "" },
  { name: "Rajeev Mehta", role: "", city: "Pune", quote: "" },
];

export const events = [
  { name: "MAPPIC 2025", city: "Delhi", attendees: "150+" },
  { name: "InvestoXpert Property Expo", city: "Noida", attendees: "350+" },
  { name: "Maha Property Day 2024", city: "Noida", attendees: "500+" },
  { name: "Maha Property Day", city: "Noida", attendees: "500+" },
];

export const steps = [
  { icon: "search", title: "Select Property", subtitle: "Find Your Perfect Match", text: "Browse verified properties and choose the one that fits your needs and budget." },
  { icon: "person", title: "Meet Our Expert", subtitle: "Guidance Every Step Of The Way", text: "Get expert advice to help you make the right decision with confidence." },
  { icon: "building", title: "Visit Property", subtitle: "See It For Yourself", text: "Schedule a visit and experience the property firsthand before making your choice." },
  { icon: "rupee", title: "Loan Assistance", subtitle: "Easy Financing Options", text: "We help you find the right home loan with guidance throughout the process." },
  { icon: "handshake", title: "Book Your Home", subtitle: "Make It Yours", text: "Complete the paperwork with our support and book your new home." },
  { icon: "headset", title: "Customer Support", subtitle: "We’re Here for You", text: "Even after your purchase, we're here to help with any questions or assistance you need." },
] as const;

export const values = [
  { icon: "shield", title: "Integrity", text: "We believe every relationship begins with trust. That's why transparency guides every recommendation we make." },
  { icon: "clipboard", title: "Accountability", text: "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset." },
  { icon: "handshake", title: "Client Commitment", text: "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind." },
  { icon: "trophy", title: "Excellence", text: "We continuously raise our standards and strive for exceptional execution in everything we do." },
] as const;

// Answers are not in the design: replace these with approved copy.
export const faqs = [
  "How does InvestoXpert help me choose the right property?",
  "Do you charge any fees for consultation?",
  "Can I get expert guidance for NRI investments?",
  "How do I schedule a site visit or consultation?",
  "What documents are required to book a property?",
].map((question) => ({ question, answer: "Our advisors can walk you through this. Please contact us for details." }));
