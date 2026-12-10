/**
 * Site settings used when no SiteSettings document exists yet.
 * Shared by GET /api/settings and server-rendered pages.
 */
export const DEFAULT_SETTINGS = {
  bio: "Professor of Practice in Design at IIT Gandhinagar",
  tagline: "10 traits, 1 digital identity",
  profileImage: "",
  heroTitle: "Sameer Sahasrabudhe",
  heroSubtitle: "Professor of Practice, IIT Gandhinagar",
  logoText: "1000brains",
  stats: { learners: 100000, blogVisits: 176181, yearsExperience: 25, phdScholars: 3 },
  socialLinks: {
    email: "sameerss@iitgn.ac.in",
    gmail: "iamsameerss@gmail.com",
    blog: "https://ssameers.wordpress.com/?share=twitter&nb=1",
    twitter: "https://x.com/drsameerss",
    facebook: "https://www.facebook.com/sameerss23",
    instagram: "https://www.instagram.com/sameerss_insta/",
    linkedin: "https://www.linkedin.com/in/sssameer/",
    scholar: "https://scholar.google.com/citations?user=fEZp1N8AAAAJ&hl=en&authuser=1",
  },
  cvUrl: "",
  phdScholars: [
    { name: "Adithi Iyer", institution: "IIT Gandhinagar" },
    { name: "Devesh Kumar", institution: "IIT Gandhinagar" },
    { name: "Pyla Gangatathalli", institution: "IIT Gandhinagar" },
  ],
};
