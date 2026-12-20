export type ProjectCategory = 'Own Product' | 'Professional' | 'Client Work' | 'Innovation';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectBrand {
  /** Company the work was done for, shown as "Built at <company>". */
  company: string;
  companyLogo: string;
  /** Product name shown as text. Used when no productLogo is provided. */
  productName: string;
  productLogo?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  overview: string;
  purpose?: string;
  role: string;
  contributions: string[];
  features?: string[];
  technologies: string[];
  challenges?: string;
  learnings?: string;
  note?: string;
  brand?: ProjectBrand;
  /** Small extra pill next to the category badge, e.g. a registration. */
  highlight?: string;
  recognition?: string[];
  thumbnail?: string;
  screenshots?: string[];
  links?: ProjectLink[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'digital-cyber-seva',
    title: 'Digital Cyber Seva',
    category: 'Own Product',
    summary:
      'A full-stack platform for service requests, document handling and manual payment verification, with a customer app and a separate admin panel.',
    overview:
      'Digital Cyber Seva lets customers browse services, raise a request, upload documents and submit payment proof. An operator then verifies the payment, updates the request status and uploads the final document for the customer to download. It is made up of three parts: a Spring Boot backend, an Angular admin panel and an Ionic Angular customer app.',
    purpose:
      'To move the request, document and payment follow-up of a service centre into one trackable flow, with every request identified by a tracking ID.',
    role: 'Product owner, designer and developer of Version 1. I conceived the idea and took it from planning to the first working version.',
    contributions: [
      'Defined the original idea, product scope and the customer and admin flows',
      'Designed the product structure and user experience',
      'Developed Version 1 across the backend, admin panel and customer app',
      'Chose the authentication model: mobile number with a 4-digit security PIN for customers, password login for admins, and no OTP',
      'Continue to own the product direction'
    ],
    features: [
      'Browse categories and services',
      'Create a request with a tracking ID',
      'Upload and delete request documents',
      'Submit payment proof (UPI ID or screenshot) for manual verification',
      'Admin queue to verify payments, update status and upload the final document',
      'Account deletion requests with admin approval and delayed cleanup'
    ],
    technologies: ['Spring Boot', 'Java 17', 'MySQL', 'Angular', 'Ionic', 'Capacitor', 'JWT'],
    thumbnail: '/assets/projects/cyber-seva-concept.svg',
    links: [{ label: 'Source on GitHub', url: 'https://github.com/Subhadeep075/digital-cyber-seva' }]
  },
  {
    slug: 'medics-easy-subscription',
    title: 'Medics Easy Subscription',
    category: 'Professional',
    summary:
      'A healthcare subscription application with four plans, invoice generation and online payment, built during my time at UBQ Technologies.',
    overview:
      'Medics Easy is a subscription-based healthcare application built on the MEAN stack. Users choose from four subscription plans, pay online and receive an invoice.',
    role: 'Developer at UBQ Technologies, working on the frontend, invoicing and payment integration.',
    contributions: [
      'Built the application frontend',
      'Implemented invoice generation',
      'Integrated the Razorpay payment gateway'
    ],
    features: ['Four subscription plans', 'Subscription management', 'Invoice generation', 'Online payment with Razorpay'],
    technologies: ['MongoDB', 'Express', 'Angular', 'Node.js', 'Razorpay'],
    note: 'This is a company project. Source code and internal details are not shared.',
    brand: {
      company: 'UBQ Technologies',
      companyLogo: '/assets/projects/ubq-technologies.png',
      productName: 'medics easy'
    },
    links: [{ label: 'Visit website', url: 'https://www.medicseasy.com/' }]
  },
  {
    slug: 'doctor-appointment-portal',
    title: 'Doctor Appointment Portal',
    category: 'Professional',
    summary:
      'An Angular appointment booking application with a four-step offline booking flow and Razorpay payment, including a pay-later option.',
    overview:
      'A healthcare appointment booking application where a patient books an offline (in-person) appointment through a guided four-step flow and can either pay online or choose to pay later.',
    role: 'Frontend developer at UBQ Technologies.',
    contributions: [
      'Built the Angular frontend and the UI/UX of the booking flow',
      'Implemented the four-step offline appointment booking workflow',
      'Integrated Razorpay for online payment',
      'Implemented the pay-later option'
    ],
    features: ['Four-step offline appointment booking', 'Razorpay online payment', 'Pay-later option'],
    technologies: ['Angular', 'Razorpay'],
    note: 'This is a company project. Source code and internal details are not shared.',
    brand: {
      company: 'UBQ Technologies',
      companyLogo: '/assets/projects/ubq-technologies.png',
      productName: 'medics prime'
    }
  },
  {
    slug: 'medics-hospital-management',
    title: 'Medics – Hospital Management Application',
    category: 'Professional',
    summary:
      'A healthcare product used in hospital environments, where I worked on frontend features, product support and issue resolution.',
    overview:
      'Medics is a hospital management product used in hospital environments. It is built and maintained by a team; this entry describes only my part of the work.',
    role: 'Developer and later support engineer on an existing company product, as part of a team.',
    contributions: [
      'Frontend and application work on the product',
      'Adapting features between the BO Desktop and user versions',
      'Product support, including handling critical and high-priority issues',
      'Feature enhancements and issue resolution'
    ],
    technologies: [],
    note: 'This is a company product built by a team. Source code and internal details are not shared.',
    brand: {
      company: 'UBQ Technologies',
      companyLogo: '/assets/projects/ubq-technologies.png',
      productName: 'medics prime'
    },
    links: [{ label: 'Visit website', url: 'https://www.medicsprime.com/' }]
  },
  {
    slug: 'agro-companion-solar-drone',
    title: 'Agro Companion Solar Drone',
    category: 'Innovation',
    summary:
      'A concept design for a solar-assisted agricultural drone that sprays pesticide and spreads dry fertilizer. A team concept, not a software product.',
    overview:
      'A concept for a quadcopter drone that carries two removable containers: a 10 kg dry fertilizer container with a rotational stopper mechanism, and a 15 litre pesticide tank with two centrifugal pumps feeding a rotating sprayer. A thin-film solar panel charges a secondary battery that takes over when the main battery drops below 10%. The design is documented with working principles, formulas, flowcharts and a material list.',
    purpose:
      'To reduce farmers\u2019 direct contact with fertilizers and pesticides and to cover a field faster than manual or vehicle-based spraying.',
    role: 'One of the co-authors of the concept, developed with a team.',
    contributions: [
      'Co-authored the concept and its documentation with the team'
    ],
    features: [
      'Removable fertilizer and pesticide containers',
      'Thread-direction based rotational stopper for dry fertilizer release',
      'Solar-assisted secondary battery with changeover',
      'GPS navigation, camera and sensor feedback in the proposed flow'
    ],
    technologies: ['Quadcopter', 'BLDC motors', 'Solar charging', 'GPS', 'Ultrasonic sensor'],
    note: 'This is a concept and design document. A working prototype is not claimed.',
    highlight: 'Copyright registered',
    recognition: [
      'The concept document is registered with the Copyright Office, Government of India, as a literary/dramatic work titled "Agro Companion Solar Drone".',
      'Registration No. L-98123/2021, dated 5 January 2021 (application filed 10 February 2020).',
      'The work is unpublished and has five listed co-authors, including me. The registered owner of the copyright is one of the co-authors.'
    ],
    thumbnail: '/assets/projects/drone-concept.svg'
  }
];
