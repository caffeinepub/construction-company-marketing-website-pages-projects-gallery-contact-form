import {
  Home,
  Building2,
  Wrench,
  HardHat,
  Hammer,
  PaintBucket,
  type LucideIcon,
} from 'lucide-react';

interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

interface Project {
  title: string;
  summary: string;
  description: string;
  category: string;
  images: string[];
  location: string;
  year: string;
  scope: string;
}

interface Testimonial {
  quote: string;
  author: string;
  project: string;
}

interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

interface CompanyContent {
  name: string;
  tagline: string;
  phones: string[];
  email: string;
  address: string;
  businessHours: string;
  services: Service[];
  projects: Project[];
  testimonials: Testimonial[];
  team: TeamMember[];
}

export const companyContent: CompanyContent = {
  name: 'M.A Constructions',
  tagline: 'Building Excellence Since 1999',
  phones: ['9971332034', '7838178508', '9990725878'],
  email: 'm.a.constructions.03@gmail.com',
  address: 'C-22/A Okhla vihar Main Road, Okhla Jamia Nagar, New Delhi, Delhi - 110025',
  businessHours: 'Monday to Friday 11 am to 6 pm',

  services: [
    {
      title: 'Residential Construction',
      description: 'Custom home building and residential construction services tailored to your lifestyle and budget.',
      icon: Home,
    },
    {
      title: 'Commercial Construction',
      description: 'Professional commercial building services for offices, retail spaces, and industrial facilities.',
      icon: Building2,
    },
    {
      title: 'Renovation & Remodeling',
      description: 'Transform your existing space with our expert renovation and remodeling services.',
      icon: Wrench,
    },
    {
      title: 'Roofing Services',
      description: 'Complete roofing solutions including installation, repair, and maintenance for all roof types.',
      icon: HardHat,
    },
    {
      title: 'Concrete & Foundation',
      description: 'Expert concrete work and foundation services ensuring structural integrity and longevity.',
      icon: Hammer,
    },
    {
      title: 'Finishing & Painting',
      description: 'Professional finishing touches and painting services to complete your project beautifully.',
      icon: PaintBucket,
    },
  ],

  projects: [
    {
      title: 'Modern Family Home',
      summary: 'A stunning 3,500 sq ft contemporary home with open floor plan and sustainable features.',
      description: 'This beautiful modern family home showcases our commitment to quality and attention to detail. Featuring an open-concept design, high-end finishes, and energy-efficient systems throughout. The project included custom cabinetry, hardwood flooring, and a state-of-the-art kitchen. Completed on schedule and within budget, this home perfectly balances style and functionality.',
      category: 'Residential',
      images: [
        '/assets/generated/hero-construction.dim_1920x1080.png',
        '/assets/generated/bg-concrete-texture.dim_1600x900.png',
      ],
      location: 'Riverside Heights',
      year: '2025',
      scope: '3,500 sq ft',
    },
    {
      title: 'Downtown Office Complex',
      summary: 'A 15,000 sq ft commercial office space with modern amenities and flexible layouts.',
      description: 'This commercial project transformed an outdated building into a modern office complex. We handled everything from structural improvements to interior finishes, creating flexible workspaces that meet contemporary business needs. The project included HVAC upgrades, new electrical systems, and premium finishes throughout.',
      category: 'Commercial',
      images: [
        '/assets/generated/hero-construction.dim_1920x1080.png',
        '/assets/generated/bg-concrete-texture.dim_1600x900.png',
      ],
      location: 'Downtown District',
      year: '2024',
      scope: '15,000 sq ft',
    },
    {
      title: 'Historic Home Restoration',
      summary: 'Careful restoration of a 1920s craftsman home preserving original character.',
      description: 'This restoration project required meticulous attention to historical details while incorporating modern conveniences. We preserved original woodwork, restored period fixtures, and updated systems to current standards. The result is a beautifully restored home that honors its heritage while meeting modern living standards.',
      category: 'Renovation',
      images: [
        '/assets/generated/hero-construction.dim_1920x1080.png',
        '/assets/generated/bg-concrete-texture.dim_1600x900.png',
      ],
      location: 'Historic District',
      year: '2024',
      scope: '2,800 sq ft',
    },
    {
      title: 'Luxury Kitchen Remodel',
      summary: 'Complete kitchen transformation with custom cabinetry and high-end appliances.',
      description: 'This kitchen remodel showcases our expertise in creating functional and beautiful spaces. Custom cabinetry, quartz countertops, and professional-grade appliances combine to create a chef\'s dream kitchen. We reconfigured the layout to improve flow and added a large island for entertaining.',
      category: 'Renovation',
      images: [
        '/assets/generated/hero-construction.dim_1920x1080.png',
        '/assets/generated/bg-concrete-texture.dim_1600x900.png',
      ],
      location: 'Westside',
      year: '2025',
      scope: '450 sq ft',
    },
    {
      title: 'Retail Store Build-Out',
      summary: 'Custom retail space design and construction for a boutique clothing store.',
      description: 'We created an inviting retail environment that perfectly reflects the client\'s brand. The project included custom display fixtures, specialized lighting, and durable finishes designed for high-traffic use. Completed in just 8 weeks to meet the client\'s opening deadline.',
      category: 'Commercial',
      images: [
        '/assets/generated/hero-construction.dim_1920x1080.png',
        '/assets/generated/bg-concrete-texture.dim_1600x900.png',
      ],
      location: 'Shopping Plaza',
      year: '2024',
      scope: '2,200 sq ft',
    },
    {
      title: 'Suburban Dream Home',
      summary: 'New construction of a 4-bedroom family home with attached garage and landscaping.',
      description: 'This new construction project delivered a beautiful family home with all the modern amenities. Features include an open-concept main floor, master suite with spa-like bathroom, finished basement, and professionally landscaped yard. Built with energy efficiency in mind, this home will provide comfort for years to come.',
      category: 'Residential',
      images: [
        '/assets/generated/hero-construction.dim_1920x1080.png',
        '/assets/generated/bg-concrete-texture.dim_1600x900.png',
      ],
      location: 'Maple Grove',
      year: '2025',
      scope: '3,200 sq ft',
    },
  ],

  testimonials: [
    {
      quote: 'BuildRight Construction exceeded our expectations. Their attention to detail and professionalism made our home renovation a smooth and enjoyable experience.',
      author: 'Sarah Johnson',
      project: 'Kitchen & Bathroom Remodel',
    },
    {
      quote: 'From start to finish, the team was incredible. They completed our commercial build-out on time and within budget. Highly recommend!',
      author: 'Michael Chen',
      project: 'Office Space Construction',
    },
    {
      quote: 'We couldn\'t be happier with our new home. The craftsmanship is outstanding, and they were great at communicating throughout the entire process.',
      author: 'David & Emily Martinez',
      project: 'Custom Home Build',
    },
  ],

  team: [
    {
      name: 'Mohammad Ansar',
      role: 'Founder & CEO',
      bio: 'With over 30 years in construction, Mohammad leads our team with a commitment to quality and customer satisfaction.',
    },
    {
      name: 'Mohammad Suhail',
      role: 'Project Manager',
      bio: 'Mohammad ensures every project runs smoothly, coordinating teams and keeping clients informed every step of the way.',
    },
    {
      name: 'Mohammad Salman',
      role: 'Lead Foreman',
      bio: 'Mohammad brings 5 years of hands-on experience, overseeing construction crews and maintaining our high quality standards.',
    },
  ],
};
