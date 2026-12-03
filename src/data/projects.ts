export type Project = {
  id: string;
  name: string;
  location: string;
  type: 'Apartments' | 'Villas' | 'Plotted';
  status: 'New Launch' | 'Under Construction' | 'Ready to Move';
  price: string;
  config: string;
  area: string;
  highlights: string[];
  image: string;
  gallery: string[];
  description: string;
  amenities: string[];
  nearby: string[];
  reviews: { name: string; role: string; quote: string }[];
};

export const PROJECTS: Project[] = [
  {
    id: 'varahi-skyline',
    name: 'Varahi Skyline',
    location: 'OMR, Chennai',
    type: 'Apartments',
    status: 'New Launch',
    price: '₹1.05 Cr onwards',
    config: '3 & 4 BHK',
    area: '1,450 – 2,400 sq.ft',
    highlights: ['Rooftop infinity pool', 'Sky lounge', '5 min to tech corridor'],
    image:
      'https://images.pexels.com/photos/7672061/pexels-photo-7672061.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    gallery: [
      'https://images.pexels.com/photos/7672061/pexels-photo-7672061.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/5818261/pexels-photo-5818261.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8414418/pexels-photo-8414418.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description:
      'Discover a contemporary address designed for the pace of Chennai life. Varahi Skyline brings thoughtfully planned apartment living closer to the city’s technology corridor.',
    amenities: ['Rooftop pool', 'Sky lounge', 'Fitness studio', 'Landscaped gardens', '24-hour security', 'Covered parking'],
    nearby: ['OMR technology corridor', 'Everyday shopping', 'Schools and colleges', 'Healthcare facilities'],
    reviews: [],
  },
  {
    id: 'varahi-green-villas',
    name: 'Varahi Green Villas',
    location: 'Porur, Chennai',
    type: 'Villas',
    status: 'Under Construction',
    price: '₹2.40 Cr onwards',
    config: '4 BHK Villas',
    area: '2,800 – 3,600 sq.ft',
    highlights: ['Private garden', 'Gated 42-villa community', 'Clubhouse'],
    image:
      'https://images.pexels.com/photos/31737842/pexels-photo-31737842.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    gallery: [
      'https://images.pexels.com/photos/31737842/pexels-photo-31737842.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/12122335/pexels-photo-12122335.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8414418/pexels-photo-8414418.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description:
      'Enjoy more room to breathe in a private villa with a garden, flexible family spaces and the calm of a gated neighbourhood in Porur.',
    amenities: ['Private garden', 'Residents’ clubhouse', 'Children’s play area', 'Walking paths', '24-hour security', 'Private parking'],
    nearby: ['Porur business district', 'Schools and colleges', 'Hospitals', 'Shopping and dining'],
    reviews: [
      {
        name: 'Arun Krishnan',
        role: 'Villa owner, Varahi Estate',
        quote: 'The build quality impressed our own contractor. The community management is genuinely responsive.',
      },
    ],
  },
  {
    id: 'varahi-blossom',
    name: 'Varahi Blossom',
    location: 'Anna Nagar, Chennai',
    type: 'Apartments',
    status: 'Ready to Move',
    price: '₹1.65 Cr onwards',
    config: '2 & 3 BHK',
    area: '1,100 – 1,750 sq.ft',
    highlights: ['Vaastu compliant', 'Double-height lobby', 'Walk to metro'],
    image:
      'https://images.pexels.com/photos/16110999/pexels-photo-16110999.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    gallery: [
      'https://images.pexels.com/photos/16110999/pexels-photo-16110999.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/7672061/pexels-photo-7672061.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8414418/pexels-photo-8414418.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description:
      'A welcoming Anna Nagar address with well-planned apartments, considered shared spaces and everyday essentials within easy reach.',
    amenities: ['Double-height lobby', 'Landscaped courtyard', 'Residents’ lounge', 'Fitness studio', 'Secure access', 'Covered parking'],
    nearby: ['Anna Nagar metro', 'Neighbourhood shopping', 'Schools and colleges', 'Healthcare facilities'],
    reviews: [
      {
        name: 'Priya Raghavan',
        role: 'Homeowner, Varahi Blossom',
        quote: 'The site visit was honest, the price sheet was exactly what we paid, and we got keys two weeks early.',
      },
    ],
  },
  {
    id: 'varahi-meadows',
    name: 'Varahi Meadows',
    location: 'Sriperumbudur, Chennai',
    type: 'Plotted',
    status: 'New Launch',
    price: '₹48 L onwards',
    config: 'Premium plots',
    area: '600 – 2,400 sq.ft',
    highlights: ['DTCP approved', 'Gated with avenue trees', 'Solar streetlights'],
    image:
      'https://images.pexels.com/photos/6875492/pexels-photo-6875492.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    gallery: [
      'https://images.pexels.com/photos/6875492/pexels-photo-6875492.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/31737842/pexels-photo-31737842.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/12122335/pexels-photo-12122335.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/5818261/pexels-photo-5818261.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description:
      'Plan for the future with a residential plot in a green, gated setting in Sriperumbudur. Explore available plot sizes and request the latest approval documents from our team.',
    amenities: ['Gated entrance', 'Tree-lined avenues', 'Street lighting', 'Marked plot boundaries', 'Internal roads', 'Secure access'],
    nearby: ['Sriperumbudur town centre', 'Regional business parks', 'Schools and colleges', 'Healthcare facilities'],
    reviews: [
      {
        name: 'Suresh Babu',
        role: 'Plot owner, Varahi Meadows',
        quote: 'The promised avenue trees were actually planted. Rare in plotted developments.',
      },
    ],
  },
  {
    id: 'varahi-aurelia',
    name: 'Varahi Aurelia',
    location: 'Velachery, Chennai',
    type: 'Apartments',
    status: 'Under Construction',
    price: '₹1.30 Cr onwards',
    config: '3 BHK',
    area: '1,500 – 1,900 sq.ft',
    highlights: ['Rooftop clubhouse', 'Ev charging', 'Beach 20 min'],
    image:
      'https://images.pexels.com/photos/36771569/pexels-photo-36771569.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    gallery: [
      'https://images.pexels.com/photos/36771569/pexels-photo-36771569.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/7672061/pexels-photo-7672061.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8414418/pexels-photo-8414418.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description:
      'Make room for work, rest and everything in between. Varahi Aurelia combines spacious apartment layouts with useful resident amenities in Velachery.',
    amenities: ['Rooftop clubhouse', 'EV charging provision', 'Fitness studio', 'Landscaped spaces', 'Secure access', 'Covered parking'],
    nearby: ['Velachery transport links', 'Local shopping', 'Schools and colleges', 'Healthcare facilities'],
    reviews: [],
  },
  {
    id: 'varahi-estate',
    name: 'Varahi Estate',
    location: 'ECR, Chennai',
    type: 'Villas',
    status: 'Ready to Move',
    price: '₹3.20 Cr onwards',
    config: '4 & 5 BHK Villas',
    area: '3,200 – 5,000 sq.ft',
    highlights: ['Private pool option', 'Coastal breeze', 'Spa & gym'],
    image:
      'https://images.pexels.com/photos/12122335/pexels-photo-12122335.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750',
    gallery: [
      'https://images.pexels.com/photos/12122335/pexels-photo-12122335.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/31737842/pexels-photo-31737842.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/8414418/pexels-photo-8414418.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    description:
      'Settle into relaxed coastal living in a spacious ECR villa. Varahi Estate offers a private-home feel, generous layouts and a selection of shared amenities.',
    amenities: ['Private pool option', 'Landscaped gardens', 'Residents’ clubhouse', 'Fitness and wellness spaces', 'Gated community', 'Private parking'],
    nearby: ['East Coast Road', 'Local beaches', 'Neighbourhood dining', 'Healthcare facilities'],
    reviews: [
      {
        name: 'Arun Krishnan',
        role: 'Villa owner, Varahi Estate',
        quote: 'The build quality impressed our own contractor. The community management is genuinely responsive.',
      },
    ],
  },
];

export const STATS = [
  { value: '20+', label: 'Years of trust' },
  { value: '45+', label: 'Projects delivered' },
  { value: '6M+', label: 'Sq.ft built' },
  { value: '12K+', label: 'Happy families' },
];

export const WHY_US = [
  {
    title: 'On-time delivery',
    text: 'Every Varahi project is tracked to a committed handover date — backed by two decades of delivering on schedule.',
  },
  {
    title: 'Transparent pricing',
    text: 'One clear price sheet. No hidden charges, no last-minute escalations, no fine-print surprises.',
  },
  {
    title: 'Legal clarity',
    text: 'RERA-registered projects with clear titles and bank-approved documentation from day one.',
  },
  {
    title: 'Lifestyle amenities',
    text: 'Clubhouses, pools, green courtyards and smart-home readiness designed into every community.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Priya Raghavan',
    role: 'Homeowner, Varahi Blossom',
    quote:
      'We visited eleven projects before booking at Varahi. The site visit was honest, the price sheet was exactly what we paid, and we got keys two weeks early.',
  },
  {
    name: 'Arun Krishnan',
    role: 'Villa owner, Varahi Estate',
    quote:
      'The build quality impressed our own contractor. Two years in, not a single seepage or snag. The community management is genuinely responsive.',
  },
  {
    name: 'Fathima Noor',
    role: 'NRI investor, Dubai',
    quote:
      'I bought from abroad and the team handled registration, documentation and even video walkthroughs. It was the smoothest property purchase I have made.',
  },
  {
    name: 'Suresh Babu',
    role: 'Plot owner, Varahi Meadows',
    quote:
      'Clear DTCP approval, black-topped roads already in place, and the promised avenue trees were actually planted. Rare in plotted developments.',
  },
];

export const ENQUIRY_TYPES = ['Apartments', 'Villas', 'Plotted', 'Commercial'];

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Properties', href: '/properties' },
  { label: 'About', href: '/about' },
  { label: 'Why Varahi', href: '/why-varahi' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Contact', href: '/contact' },
];

export const CONTACT_EMAILS = [
  { label: 'CRM', email: 'varahi.crm@gmail.com' },
  { label: 'Contact', email: 'vasan3238@gmail.com' },
  { label: 'Manager', email: 'varahi.contact@gmail.com' },
];

export const PHONE = '98848433334';
