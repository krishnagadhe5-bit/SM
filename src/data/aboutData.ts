import aniketPortrait from '../assets/team-aniket.jpg';
import guruprasadPortrait from '../assets/team-guruprasad.png';
import krushnaPortrait from '../assets/team-krushna.jpg';
import sohamPortrait from '../assets/team-soham.jpg';
import vaishnavPortrait from '../assets/team-vaishnav.jpg';

export interface ProblemItem {
  number: string;
  title: string;
  description: string;
  iconKey: 'search' | 'shield' | 'clock' | 'message';
}

export interface SolutionStep {
  step: string;
  title: string;
  description: string;
  iconKey: 'report' | 'notify' | 'accept' | 'road';
}

export interface TrustPillar {
  number: string;
  title: string;
  description: string;
  iconKey: 'verified' | 'location' | 'transparency' | 'driver' | 'mechanic' | 'tech';
  accent: 'blue' | 'orange';
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  description: string;
  status: 'completed' | 'active' | 'upcoming';
}

export interface FounderProfile {
  id: string;
  name: string;
  designation: string;
  accent: 'blue' | 'orange';
  portraitUrl?: string;
  portraitClassName?: string;
  bio?: string;
  linkedinUrl?: string;
  isComplete: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ABOUT_SEO = {
  title: 'About SaarthiMitra | Our Mission, Vision and Story',
  description:
    'Discover SaarthiMitra, an Indian roadside assistance startup connecting drivers with nearby verified mechanics. Learn about our mission, vision and journey.',
};

export const BRAND_INFO = {
  name: 'SaarthiMitra',
  tagline: 'Driving Safety, Delivering Trust',
  initialCorridor: 'Kolhapur–Sangli',
  initialRegion: 'Maharashtra',
};

export const HERO_DATA = {
  label: 'ABOUT SAARTHIMITRA',
  headingPrefix: 'Making Every Journey',
  headingBlue: 'Safer',
  headingConnector: 'and',
  headingOrange: 'More Reliable.',
  paragraphs: [
    "A vehicle breakdown can happen anywhere, at any time. Finding the right help shouldn't be another challenge.",
    'SaarthiMitra connects drivers with nearby verified mechanics, making roadside assistance simpler, more accessible and more transparent.',
    'From family road trips to long-distance commercial journeys, we are building a support network that helps people get back on the road with confidence.',
  ],
  primaryCta: 'Explore How It Works',
  secondaryCta: 'Our Vision',
  supportedVehiclesNote:
    'Built for private & family cars, commercial vehicles, trucks, buses, heavy-duty vehicles & fleet operators.',
};

export const WHO_WE_ARE_DATA = {
  label: 'WHO WE ARE',
  headingLine1: 'Your Reliable Partner',
  headingLine2: 'On Every Road.',
  paragraphs: [
    'At SaarthiMitra, we believe that no driver should feel helpless because their vehicle has broken down on an unfamiliar road.',
    'We are a technology-driven Indian startup working to bridge the gap between drivers who need immediate mechanical assistance and local mechanics who have the skills to help them.',
    'Through our location-based platform, drivers can share their vehicle problem, upload photographs, send assistance requests and connect with available nearby mechanics.',
    "We also create opportunities for local mechanics to reach more customers, expand their businesses and participate in India's growing digital mobility ecosystem.",
  ],
  closingLine:
    'Our purpose is simple — to make roadside assistance easier to find and easier to trust.',
};

export const WHY_WE_STARTED_DATA = {
  label: 'THE PROBLEM WE SAW',
  headingLine1: "A Breakdown Shouldn't",
  headingLine2: 'Leave You Stranded.',
  intro: [
    'Imagine being stranded on an unfamiliar highway at midnight. Your vehicle has suddenly stopped working. You are unsure where the nearest garage is, whom to contact or how long help will take to arrive.',
    'For families, it can be a frightening experience. For truck drivers, it can mean delayed deliveries and lost income. For fleet operators, it can disrupt an entire schedule.',
  ],
  leadIn: 'These are the challenges that inspired SaarthiMitra.',
  problems: [
    {
      number: '01',
      title: 'Difficulty Finding Mechanics',
      description:
        'Drivers often struggle to locate available mechanics in unfamiliar locations.',
      iconKey: 'search',
    },
    {
      number: '02',
      title: 'Uncertain Reliability',
      description:
        'Finding a trustworthy mechanic without local knowledge can be difficult.',
      iconKey: 'shield',
    },
    {
      number: '03',
      title: 'Unexpected Delays',
      description:
        'Vehicle breakdowns can disrupt personal journeys, business operations and delivery schedules.',
      iconKey: 'clock',
    },
    {
      number: '04',
      title: 'Limited Communication',
      description:
        'Explaining a vehicle problem or sharing an exact breakdown location over a phone call can be challenging.',
      iconKey: 'message',
    },
  ] satisfies ProblemItem[],
  closingStatement: 'We started SaarthiMitra to change this experience.',
};

export const SOLUTION_DATA = {
  label: 'WHAT WE DO',
  headingLine1: 'Connecting Drivers With',
  headingLine2: 'The Right Help.',
  description: [
    'SaarthiMitra brings drivers and mechanics together through one connected digital platform.',
    'By combining location technology, real-time notifications, problem reporting and mechanic location sharing, we make it easier to request and coordinate roadside assistance.',
  ],
  steps: [
    {
      step: 'STEP 01',
      title: 'Report Your Problem',
      description:
        'Select your vehicle problem, describe the issue, upload a photograph if needed and share your breakdown location.',
      iconKey: 'report',
    },
    {
      step: 'STEP 02',
      title: 'Notify Nearby Mechanics',
      description:
        'The assistance request is sent to eligible nearby mechanics through their mechanic dashboard and push notifications.',
      iconKey: 'notify',
    },
    {
      step: 'STEP 03',
      title: 'Mechanic Accepts',
      description:
        "An available mechanic reviews the request, accepts it and begins travelling towards the vehicle's location. The driver can follow the mechanic's shared location.",
      iconKey: 'accept',
    },
    {
      step: 'STEP 04',
      title: 'Get Back on the Road',
      description:
        'The mechanic arrives, inspects the vehicle and provides the appropriate assistance based on the problem.',
      iconKey: 'road',
    },
  ] satisfies SolutionStep[],
  supportedCategories: [
    'Private & Family Cars',
    'Commercial Vehicles',
    'Trucks & Heavy-Duty',
    'Buses & Transport',
    'Logistics & Fleet Operators',
  ],
  exclusionNote: 'Currently designed for four-wheeled and larger vehicles; two-wheelers are excluded.',
};

export const TRUST_STANDARD_DATA = {
  label: 'WHAT WE STAND FOR',
  headingLine1: 'Built on Trust.',
  headingLine2: 'Driven by Responsibility.',
  intro:
    'Every assistance request represents a person who needs help. That responsibility shapes how we build our technology, support our mechanics and serve our drivers.',
  pillars: [
    {
      number: '01',
      title: 'Verified Mechanic Network',
      description:
        'We focus on building a network of verified mechanics to help drivers connect with trustworthy service providers.',
      iconKey: 'verified',
      accent: 'blue',
    },
    {
      number: '02',
      title: 'Location-Based Assistance',
      description:
        'Our platform uses location information to connect drivers with relevant nearby mechanics.',
      iconKey: 'location',
      accent: 'orange',
    },
    {
      number: '03',
      title: 'Greater Transparency',
      description:
        'Request updates and mechanic location sharing help drivers stay informed throughout the assistance process.',
      iconKey: 'transparency',
      accent: 'blue',
    },
    {
      number: '04',
      title: 'Driver-First Approach',
      description:
        'We design our platform around the practical challenges drivers experience during unexpected breakdowns.',
      iconKey: 'driver',
      accent: 'orange',
    },
    {
      number: '05',
      title: 'Empowering Local Mechanics',
      description:
        'We help skilled local mechanics become more discoverable, receive service requests and grow their businesses.',
      iconKey: 'mechanic',
      accent: 'blue',
    },
    {
      number: '06',
      title: 'Technology With Purpose',
      description:
        'We use technology to solve real roadside problems and make coordination between drivers and mechanics easier.',
      iconKey: 'tech',
      accent: 'orange',
    },
  ] satisfies TrustPillar[],
};

export const MISSION_DATA = {
  label: 'OUR MISSION',
  headingLine1: 'Making Roadside Assistance',
  headingLine2: 'Accessible to Everyone.',
  paragraphs: [
    'Our mission is to make dependable roadside assistance accessible to drivers whenever and wherever they need it within our service network.',
    'We aim to reduce the uncertainty and inconvenience of vehicle breakdowns by connecting drivers with verified nearby mechanics through a simple, transparent and location-based digital platform.',
    'At the same time, we are committed to empowering local mechanics by creating new business opportunities and helping them become part of an organised digital service network.',
  ],
  highlights: [
    { text: 'Helping Drivers.', tone: 'blue' as const },
    { text: 'Empowering Mechanics.', tone: 'orange' as const },
    { text: 'Keeping India Moving.', tone: 'dark' as const },
  ],
};

export const VISION_DATA = {
  label: 'OUR VISION',
  headingPrefix: "To Build India's Most",
  headingHighlight: 'Trusted',
  headingSuffix: 'Roadside Assistance Network.',
  paragraphs: [
    'We envision an India where no driver is left stranded simply because they cannot find reliable mechanical help.',
    'Whether it is a family travelling to a new destination, a truck driver transporting essential goods or a fleet operator managing hundreds of vehicles, our vision is to make dependable roadside assistance accessible across highways, cities and rural roads.',
    'Starting with Maharashtra, we aspire to build a nationwide network of verified mechanics, connected through technology and united by a shared commitment to safety, reliability and trust.',
    'Our long-term goal is to create a future where every journey begins with confidence and every driver knows that help is within reach.',
  ],
  concludingLines: [
    { text: 'Every Road.', highlight: false },
    { text: 'Every Journey.', highlight: false },
    { text: 'A Trusted Saarthi.', highlight: true },
  ],
  stageLegend: {
    current: 'Active Initial Focus: Kolhapur–Sangli Corridor, Maharashtra',
    planned: 'Future Expansion Vision: Across India',
  },
};

export const JOURNEY_DATA = {
  label: 'OUR JOURNEY',
  headingLine1: 'Starting Locally.',
  headingLine2: 'Thinking Nationally.',
  paragraphs: [
    'Every nationwide network begins with a single road.',
    'Our journey starts along the Kolhapur–Sangli corridor in Maharashtra, where we are building relationships with local mechanics, understanding real driver challenges and developing our roadside assistance platform.',
    'Our focus is to build a dependable local network, learn from real-world experiences and expand responsibly into new regions.',
  ],
  milestones: [
    {
      value: '150+',
      label: 'Verified Mechanics',
    },
    {
      value: 'Kolhapur–Sangli',
      label: 'Initial Service Corridor',
    },
  ],
  phases: [
    {
      phase: 'Phase 01',
      title: 'Understanding the Problem',
      description: 'Identifying the challenges faced by drivers and mechanics.',
      status: 'completed',
    },
    {
      phase: 'Phase 02',
      title: 'Building the Platform',
      description:
        'Developing connected driver, mechanic and administration platforms.',
      status: 'completed',
    },
    {
      phase: 'Phase 03',
      title: 'Building Our Local Network',
      description:
        'Connecting with mechanics along the Kolhapur–Sangli corridor.',
      status: 'active',
    },
    {
      phase: 'Phase 04',
      title: 'Expanding Across Maharashtra',
      description: 'Future expansion into additional highways and cities.',
      status: 'upcoming',
    },
    {
      phase: 'Phase 05',
      title: 'Connecting India',
      description: 'Long-term nationwide roadside assistance network.',
      status: 'upcoming',
    },
  ] satisfies RoadmapPhase[],
};

export const FOUNDERS_DATA: {
  label: string;
  headingPrefix: string;
  headingBlue: string;
  headingOrange: string;
  members: FounderProfile[];
} = {
  label: 'LEADERSHIP & CORE TEAM',
  headingPrefix: 'Meet the people',
  headingBlue: 'powering',
  headingOrange: 'safer roads!',
  members: [
    {
      id: 'guruprasad-godamgave',
      name: 'Guruprasad Baburav Godamgave',
      designation: 'CEO',
      accent: 'blue',
      portraitUrl: guruprasadPortrait,
      isComplete: true,
    },
    {
      id: 'krushna-gadhe',
      name: 'Krushna Jalindar Gadhe',
      designation: 'CTO',
      accent: 'orange',
      portraitUrl: krushnaPortrait,
      portraitClassName: 'object-contain object-bottom',
      isComplete: true,
    },
    {
      id: 'aniket-salunke',
      name: 'Aniket Kailas Salunke',
      designation: 'CBO',
      accent: 'blue',
      portraitUrl: aniketPortrait,
      portraitClassName: 'object-contain object-bottom scale-[1.06] origin-bottom',
      isComplete: true,
    },
    {
      id: 'soham-zade',
      name: 'Soham Kishor Zade',
      designation: 'CAIO',
      accent: 'orange',
      portraitUrl: sohamPortrait,
      portraitClassName: 'object-contain object-bottom scale-[1.28] origin-bottom',
      isComplete: true,
    },
    {
      id: 'vaishnav-musmade',
      name: 'Vaishnav Dipak Musmade',
      designation: 'CMO',
      accent: 'blue',
      portraitUrl: vaishnavPortrait,
      portraitClassName: 'object-contain object-bottom scale-[1.22] origin-bottom',
      isComplete: true,
    },
  ],
};

export const FAQ_DATA = {
  label: 'FREQUENTLY ASKED QUESTIONS',
  heading: 'Common Questions About SaarthiMitra',
  items: [
    {
      id: 'what-is-saarthimitra',
      question: 'What is SaarthiMitra?',
      answer:
        'SaarthiMitra is a technology-driven roadside assistance platform that connects drivers with nearby verified mechanics during vehicle breakdowns.',
    },
    {
      id: 'supported-vehicles',
      question: 'Which vehicles does SaarthiMitra support?',
      answer:
        'SaarthiMitra is designed for private cars, family vehicles, trucks, buses, commercial vehicles and heavy-duty vehicles. Two-wheelers are currently excluded.',
    },
    {
      id: 'how-it-works',
      question: 'How does SaarthiMitra work?',
      answer:
        'Drivers share their location and vehicle problem through the application. Nearby mechanics receive the request, and an available mechanic can accept it and travel to the breakdown location.',
    },
    {
      id: 'share-photograph',
      question: 'Can I share a photograph of my vehicle problem?',
      answer:
        'Yes. Drivers can upload a photograph while submitting an assistance request to help mechanics understand the issue before arriving.',
    },
    {
      id: 'track-mechanic',
      question: 'Can I track the mechanic?',
      answer:
        "The platform supports mechanic location sharing, helping drivers follow the mechanic's journey towards their breakdown location.",
    },
    {
      id: 'current-focus',
      question: 'Where is SaarthiMitra currently focused?',
      answer:
        'Our initial focus is the Kolhapur–Sangli corridor in Maharashtra. We plan to expand into additional regions as our mechanic network grows.',
    },
    {
      id: 'join-as-mechanic',
      question: 'Can mechanics join SaarthiMitra?',
      answer:
        'Mechanics can apply to join the SaarthiMitra network and complete the applicable verification process to receive relevant service requests.',
    },
  ] satisfies FaqItem[],
};

export const FINAL_CTA_DATA = {
  headingLine1: "Together, Let's Make",
  headingLine2: 'Every Journey Safer.',
  description:
    'Whether you are a driver looking for dependable assistance, a mechanic looking to grow your business or a logistics company seeking a roadside support partner, we would love to connect with you.',
  buttons: [
    { id: 'driver', label: "I'm a Driver", variant: 'primary' as const },
    { id: 'mechanic', label: 'Join as a Mechanic', variant: 'orange' as const },
    { id: 'partner', label: 'Partner With Us', variant: 'outline' as const },
  ],
};
