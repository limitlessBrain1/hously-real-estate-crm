/**
 * Initial Realistic Seed Data for Hously CRM
 * Pre-populates localStorage for smooth out-of-the-box demonstration
 */

export const INITIAL_USER = {
  id: 'usr-101',
  name: 'Vikram Malhotra',
  email: 'vikram.m@hously.in',
  role: 'Senior Sales Executive',
  department: 'Premium Real Estate Advisory',
  phone: '+91 98765 43210',
  avatar: 'VM',
  bio: 'Specialized in ultra-luxury residential properties and high-yield commercial assets across Mumbai & NCR.',
  notificationsEnabled: true,
  smsAlerts: false,
};

export const INITIAL_PROPERTIES = [
  {
    id: 'prop-101',
    title: 'The Skyview Residences - Sea Facing 3BHK',
    type: 'Apartment',
    purpose: 'Buy',
    price: 32500000, // 3.25 Cr
    bhk: 3,
    area: 1850,
    location: 'Worli, Mumbai',
    status: 'Available',
    featured: true,
    description: 'Ultra-luxurious sea-facing apartment on the 34th floor with panoramic Arabian Sea views, Italian marble flooring, and concierge service.',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80'
    ],
    createdAt: '2026-11-10T10:00:00Z'
  },
  {
    id: 'prop-102',
    title: 'Emerald Greens Villa Estate',
    type: 'Villa',
    purpose: 'Buy',
    price: 58000000, // 5.80 Cr
    bhk: 4,
    area: 3600,
    location: 'Whitefield, Bangalore',
    status: 'Available',
    featured: true,
    description: 'Private 4-BHK duplex villa featuring private lap pool, landscaped private garden, solar-powered EV charging station, and clubhouse membership.',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80'
    ],
    createdAt: '2026-11-12T14:30:00Z'
  },
  {
    id: 'prop-103',
    title: 'Cyber Towers Executive Commercial Suite',
    type: 'Commercial',
    purpose: 'Rent',
    price: 185000, // 1.85 L / month
    bhk: 0,
    area: 2200,
    location: 'DLF CyberCity, Gurgaon',
    status: 'Available',
    featured: false,
    description: 'Plug-and-play Grade A commercial workspace equipped with 40 workstations, 2 conference rooms, director cabin, and 100% power backup.',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1000&q=80'
    ],
    createdAt: '2026-11-15T09:15:00Z'
  },
  {
    id: 'prop-104',
    title: 'The Grandeur Penthouse Suite',
    type: 'Penthouse',
    purpose: 'Buy',
    price: 75000000, // 7.50 Cr
    bhk: 4,
    area: 4200,
    location: 'Bandra West, Mumbai',
    status: 'Under Offer',
    featured: true,
    description: 'Sprawling duplex penthouse with rooftop jacuzzi, private terrace deck, private elevator access, and 3 reserved basement parking spaces.',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80'
    ],
    createdAt: '2026-11-18T16:00:00Z'
  },
  {
    id: 'prop-105',
    title: 'Sobha Silicon Oasis 2BHK Urban Flat',
    type: 'Apartment',
    purpose: 'Rent',
    price: 45000, // 45 K / month
    bhk: 2,
    area: 1250,
    location: 'Electronic City, Bangalore',
    status: 'Available',
    featured: false,
    description: 'Semi-furnished 2BHK with modular kitchen, wooden wardrobes, pool-facing balcony, and high-speed fiber connectivity.',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80'
    ],
    createdAt: '2026-11-20T11:45:00Z'
  }
];

export const INITIAL_LEADS = [
  {
    id: 'lead-201',
    name: 'Rajesh Singhania',
    phone: '9820199482',
    email: 'rajesh.singhania@corpfin.in',
    source: 'Website',
    assignedExecutive: 'Vikram Malhotra',
    priority: 'High',
    stage: 'Site Visit Scheduled',
    budget: 35000000,
    interestedPropertyId: 'prop-101',
    remarks: 'Looking for a sea-facing 3BHK for immediate family relocation. Very serious investor.',
    createdAt: '2026-11-21T10:15:00Z',
    updatedAt: '2026-11-23T11:00:00Z'
  },
  {
    id: 'lead-202',
    name: 'Pooja Kashyap',
    phone: '9871182341',
    email: 'pooja.kashyap@techstart.io',
    source: 'Referral',
    assignedExecutive: 'Vikram Malhotra',
    priority: 'High',
    stage: 'Negotiation',
    budget: 60000000,
    interestedPropertyId: 'prop-102',
    remarks: 'Price negotiation underway for Whitefield villa. Expected closing this month.',
    createdAt: '2026-11-18T14:20:00Z',
    updatedAt: '2026-11-23T09:30:00Z'
  },
  {
    id: 'lead-203',
    name: 'Amitabh Sen',
    phone: '9810455621',
    email: 'amitabh.sen@senassociates.com',
    source: 'Walk-in',
    assignedExecutive: 'Vikram Malhotra',
    priority: 'Medium',
    stage: 'Contacted',
    budget: 200000,
    interestedPropertyId: 'prop-103',
    remarks: 'Inquired about CyberCity commercial floor space lease for 3 years.',
    createdAt: '2026-11-22T16:45:00Z',
    updatedAt: '2026-11-22T17:30:00Z'
  },
  {
    id: 'lead-204',
    name: 'Neha Roy',
    phone: '9740233189',
    email: 'neha.roy@creativestudio.in',
    source: 'Facebook',
    assignedExecutive: 'Vikram Malhotra',
    priority: 'Low',
    stage: 'New',
    budget: 45000,
    interestedPropertyId: 'prop-105',
    remarks: 'Registered via FB lead generation ad. Needs 2BHK rental in Bangalore.',
    createdAt: '2026-11-23T08:10:00Z',
    updatedAt: '2026-11-23T08:10:00Z'
  },
  {
    id: 'lead-205',
    name: 'Sameer Merchant',
    phone: '9920144578',
    email: 'sameer.m@merchantventures.co',
    source: 'Website',
    assignedExecutive: 'Vikram Malhotra',
    priority: 'High',
    stage: 'Converted',
    budget: 75000000,
    interestedPropertyId: 'prop-104',
    remarks: 'Deal finalized for Bandra Penthouse. Token deposit received.',
    createdAt: '2026-11-14T11:00:00Z',
    updatedAt: '2026-11-22T15:00:00Z'
  }
];

export const INITIAL_FOLLOWUPS = [
  {
    id: 'foll-301',
    leadId: 'lead-201',
    leadName: 'Rajesh Singhania',
    phone: '9820199482',
    type: 'Call',
    status: 'Pending',
    scheduledAt: '2026-11-23T17:30:00Z', // Today
    notes: 'Confirm arrival time and driver access for Worli sea-facing site visit tomorrow.',
    createdAt: '2026-11-22T12:00:00Z'
  },
  {
    id: 'foll-302',
    leadId: 'lead-202',
    leadName: 'Pooja Kashyap',
    phone: '9871182341',
    type: 'Meeting',
    status: 'Pending',
    scheduledAt: '2026-11-24T11:00:00Z', // Tomorrow
    notes: 'Present updated floor plans with modified landscaping layout requested by buyer.',
    createdAt: '2026-11-22T15:30:00Z'
  },
  {
    id: 'foll-303',
    leadId: 'lead-203',
    leadName: 'Amitabh Sen',
    phone: '9810455621',
    type: 'WhatsApp',
    status: 'Pending',
    scheduledAt: '2026-11-23T18:00:00Z',
    notes: 'Send commercial brochure and tax liability schedule via WhatsApp.',
    createdAt: '2026-11-23T10:00:00Z'
  },
  {
    id: 'foll-304',
    leadId: 'lead-204',
    leadName: 'Neha Roy',
    phone: '9740233189',
    type: 'Call',
    status: 'Completed',
    scheduledAt: '2026-11-23T10:00:00Z',
    notes: 'Brief introductory call completed. Sent listing link.',
    completedAt: '2026-11-23T10:15:00Z'
  }
];

export const INITIAL_SITE_VISITS = [
  {
    id: 'visit-401',
    leadId: 'lead-201',
    leadName: 'Rajesh Singhania',
    propertyId: 'prop-101',
    propertyTitle: 'The Skyview Residences - Sea Facing 3BHK',
    scheduledAt: '2026-11-24T15:00:00Z',
    status: 'Scheduled',
    executive: 'Vikram Malhotra',
    feedback: '',
    remarks: 'Client requested builder representative to be present.'
  },
  {
    id: 'visit-402',
    leadId: 'lead-202',
    leadName: 'Pooja Kashyap',
    propertyId: 'prop-102',
    propertyTitle: 'Emerald Greens Villa Estate',
    scheduledAt: '2026-11-21T11:30:00Z',
    status: 'Completed',
    executive: 'Vikram Malhotra',
    feedback: 'Loved the master bedroom deck and clubhouse. Discussing maintenance charges.',
    remarks: 'Second visit with family completed.'
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-501',
    title: 'Follow-up Due in 1 Hour',
    message: 'Scheduled telephone call with Rajesh Singhania regarding Skyview Residences.',
    type: 'reminder',
    read: false,
    timestamp: '2026-11-23T16:30:00Z',
    actionLink: '/follow-ups'
  },
  {
    id: 'notif-502',
    title: 'Site Visit Scheduled for Tomorrow',
    message: 'Site visit booked for Skyview Residences with Rajesh Singhania at 03:00 PM.',
    type: 'visit',
    read: false,
    timestamp: '2026-11-23T14:15:00Z',
    actionLink: '/site-visits'
  },
  {
    id: 'notif-503',
    title: 'New High Priority Lead',
    message: 'Neha Roy submitted interest in Sobha Silicon Oasis via Facebook ads.',
    type: 'lead',
    read: true,
    timestamp: '2026-11-23T08:10:00Z',
    actionLink: '/leads'
  }
];
