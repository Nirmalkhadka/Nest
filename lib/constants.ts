// Import all Google Workspace logos
import gmailLogo from '@/public/images/gmail.png';
import calendarLogo from '@/public/images/cla.png';
import driveLogo from '@/public/images/drive.jpg';
import meetLogo from '@/public/images/meet.png';
import workspaceLogo from '@/public/images/work.jpg';

// Import Nest Nepal logos
import nestNepalLogo from '@/public/images/download.png';
import googleCloudPartnerLogo from '@/public/images/download1.jpg';

// Import partner logos
import healthLogo from '@/public/images/health.jpg';
import gurkhaLogo from '@/public/images/can.jpg';

export const CONTACT = {
  phone: "+977 986-160-1174",
  whatsapp: "+9779864333517",
  email: "support@nestsms.com",
  address: "Kupondole, Lalitpur, Nepal",
} as const;

export const WHATSAPP_LINK = `https://wa.me/${CONTACT.whatsapp.replace(/\s/g, "")}`;

// Centralized Google Workspace logos with actual images
export const GOOGLE_WORKSPACE_LOGOS = [
  { name: "Gmail", logo: gmailLogo, bg: "bg-[#ea4335]" },
  { name: "Drive", logo: driveLogo, bg: "bg-gradient-to-br from-[#4285f4] via-[#34a853] to-[#fbbc04]" },
  { name: "Meet", logo: meetLogo, bg: "bg-[#00897b]" },
  { name: "Calendar", logo: calendarLogo, bg: "bg-[#4285f4]" },
  { name: "Workspace", logo: workspaceLogo, bg: "bg-[#4285f4]" },
  { name: "Docs", logo: null, bg: "bg-[#4285f4]" },
  { name: "Sheets", logo: null, bg: "bg-[#34a853]" },
  { name: "Slides", logo: null, bg: "bg-[#fbbc04]" },
  { name: "Vids", logo: null, bg: "bg-[#9c27b0]" },
  { name: "Keep", logo: null, bg: "bg-[#fbbc04]" },
  { name: "Sites", logo: null, bg: "bg-[#4285f4]" },
  { name: "Forms", logo: null, bg: "bg-[#ea4335]" },
  { name: "Tasks", logo: null, bg: "bg-[#4285f4]" },
  { name: "NotebookLM", logo: null, bg: "bg-[#4285f4]" },
  { name: "AppSheet", logo: null, bg: "bg-[#4285f4]" },
] as const;

// Legacy version for backward compatibility
export const GOOGLE_WORKSPACE_APPS = [
  { name: "Gmail", bg: "bg-[#ea4335]" },
  { name: "Drive", bg: "bg-gradient-to-br from-[#4285f4] via-[#34a853] to-[#fbbc04]" },
  { name: "Meet", bg: "bg-[#00897b]" },
  { name: "Calendar", bg: "bg-[#4285f4]" },
  { name: "Chat", bg: "bg-[#34a853]" },
  { name: "Gemini", bg: "bg-[#4285f4]" },
  { name: "Docs", bg: "bg-[#4285f4]" },
  { name: "Sheets", bg: "bg-[#34a853]" },
  { name: "Slides", bg: "bg-[#fbbc04]" },
  { name: "Vids", bg: "bg-[#9c27b0]" },
  { name: "Keep", bg: "bg-[#fbbc04]" },
  { name: "Sites", bg: "bg-[#4285f4]" },
  { name: "Forms", bg: "bg-[#ea4335]" },
  { name: "Tasks", bg: "bg-[#4285f4]" },
  { name: "NotebookLM", bg: "bg-[#4285f4]" },
  { name: "AppSheet", bg: "bg-[#4285f4]" },
] as const;

// Nest Nepal company logos
export const NEST_LOGOS = {
  nestNepal: nestNepalLogo,
  googleCloudPartner: googleCloudPartnerLogo,
} as const;

// Partner logos with actual images
export const PARTNER_LOGOS = [
  { name: "Government of Nepal Ministry of Health", logo: healthLogo, src: "./images/healthjpg" },
  { name: "Gurkha", logo: gurkhaLogo, src: "/logos/gurkha.svg" },
  { name: "Sita Air", logo: undefined, src: "/logos/sita-air.svg" },
  { name: "Nagarik", logo: undefined, src: "/logos/nagarik.svg" },
  { name: "IMS Group", logo: undefined, src: "/logos/ims-group.svg" },
  { name: "DHI", logo: undefined, src: "/logos/dhi.svg" },
  { name: "Keystone", logo: undefined, src: "/logos/keystone.svg" },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Is Google Workspace compatible with my current email client?",
    answer: "Yes, Google Workspace is compatible with major email clients including Outlook, Apple Mail, and others through IMAP/POP3. You can also access Gmail through any web browser.",
  },
  {
    question: "Can I transfer my current Google Workspace account to Nest Nepal?",
    answer: "Yes, we can help you transfer your existing Google Workspace account. Our team will guide you through the seamless migration process.",
  },
  {
    question: "Are there any fees for transferring a domain to Nest Nepal?",
    answer: "Domain transfer fees vary. Contact our sales team for a detailed quotation based on your specific requirements.",
  },
  {
    question: "Are there any hidden charges for Nest Nepal Customers?",
    answer: "No hidden charges. We believe in transparent pricing. All costs will be clearly communicated in your quotation.",
  },
  {
    question: "What all does Gsuite productivity suite include?",
    answer: "Google Workspace includes Gmail, Drive, Docs, Sheets, Slides, Calendar, Meet, Chat, and many more tools for communication, collaboration, and productivity.",
  },
] as const;
