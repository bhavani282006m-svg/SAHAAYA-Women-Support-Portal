require("dotenv").config();
const connectDB = require("../config/db");
const Resource = require("../models/Resource");

const verifiedAt = new Date("2026-12-17");

const resources = [
  {
    title: "Constitutional Equality and Protection",
    category: "Rights",
    description: "The Constitution of India contains provisions aimed at equality and protection from discrimination. Use India Code and official constitutional resources to understand the Articles, their scope, and any applicable exceptions before relying on them.",
    websiteLink: "https://www.indiacode.nic.in/",
    sourceUrl: "https://www.indiacode.nic.in/handle/123456789/1960",
    lastVerifiedAt: verifiedAt
  },
  {
    title: "Protection of Women from Domestic Violence",
    category: "Rights",
    description: "The Protection of Women from Domestic Violence Act provides a legal framework intended to protect women from domestic violence and support relief and protection orders. Consult the official India Code text and qualified legal aid services for current guidance.",
    websiteLink: "https://www.indiacode.nic.in/",
    sourceUrl: "https://www.indiacode.nic.in/handle/123456789/2064",
    lastVerifiedAt: verifiedAt
  },
  {
    title: "Mission Shakti",
    category: "Scheme",
    description: "Mission Shakti is the Ministry of Women and Child Development initiative framework for safety, security and empowerment of women. The official portal provides current programme information and links to centrally and state-supported services.",
    websiteLink: "https://wcd.gov.in/schemes/mission-shakti",
    sourceUrl: "https://wcd.gov.in/schemes/mission-shakti",
    lastVerifiedAt: verifiedAt
  },
  {
    title: "Pradhan Mantri Matru Vandana Yojana",
    category: "Scheme",
    description: "PMMVY is a maternity benefit programme administered under government of India guidelines. Official WCD resources explain eligibility, benefit stages, application processes and the documents required; visitors should verify current terms before applying.",
    websiteLink: "https://wcd.gov.in/schemes/pradhan-mantri-matru-vandana-yojana",
    sourceUrl: "https://wcd.gov.in/schemes/pradhan-mantri-matru-vandana-yojana",
    lastVerifiedAt: verifiedAt
  },
  {
    title: "Women Helpline 181",
    category: "Helpline",
    description: "Women Helpline 181 is an emergency response support service identified by the Ministry of Women and Child Development for women facing distress or violence. Availability and routing can vary by state or union territory; use official WCD information for local details.",
    contactNumber: "181",
    websiteLink: "https://wcd.gov.in/schemes/women-helpline",
    sourceUrl: "https://wcd.gov.in/schemes/women-helpline",
    lastVerifiedAt: verifiedAt
  },
  {
    title: "National Emergency Response Service",
    category: "Helpline",
    description: "Dial 112 is India's national emergency number for immediate police, fire or medical assistance. Use it in emergencies; for non-emergency government support, consult the relevant official department or helpline directory.",
    contactNumber: "112",
    websiteLink: "https://112.gov.in/",
    sourceUrl: "https://112.gov.in/",
    lastVerifiedAt: verifiedAt
  },
  {
    title: "National Commission for Women",
    category: "Organization",
    description: "The National Commission for Women is a statutory body that advises and assists government on policy and matters concerning women's rights. Its official portal provides information on complaints, programmes and official communications.",
    websiteLink: "https://ncw.gov.in/",
    sourceUrl: "https://ncw.gov.in/",
    lastVerifiedAt: verifiedAt
  },
  {
    title: "National Legal Services Authority",
    category: "Organization",
    description: "NALSA supports access to legal services and aims to provide free legal aid to eligible persons. State Legal Services Authorities and district legal services authorities can provide local information, applications and referrals.",
    websiteLink: "https://nalsa.gov.in/",
    sourceUrl: "https://nalsa.gov.in/",
    lastVerifiedAt: verifiedAt
  }
];

const seedResources = async () => {
  await connectDB();
  await Resource.deleteMany({});
  await Resource.insertMany(resources);
  console.log(`Seeded ${resources.length} resources`);
  process.exit(0);
};

seedResources().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
