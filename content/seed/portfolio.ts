export interface PortfolioProject {
  name: string;
  location: string;
  scope: string;
}

export interface PortfolioCategory {
  id: string;
  label: string;
  projects: PortfolioProject[];
}

export interface KeyPerson {
  name: string;
  role: string;
  credentials: string;
}

export interface Accreditation {
  title: string;
  year?: string;
}

export const portfolioSeed = {
  established: "ESTD. 2009",
  stats: [
    { value: "12+", label: "Glorious Years" },
    { value: "18+", label: "Completed Projects" },
    { value: "LEED & EHS", label: "Accredited Professionals" },
    { value: "EmiratesGBC", label: "Founding & Past Board Secretary" },
  ],
  aboutSummary:
    "Committed to sustainability since 2009, Exergy Solutions' leadership has been among the Founding Members and Past Secretary to the board of the Emirates Green Building Council. Our LEED, EHS-TRAKHEES accredited professionals are members of the International Round Table of USGBC and senior/fellow members of the Association of Energy Engineers (AEE, USA).",
  accreditations: [
    { title: "Fellow Member of AEE", year: "2015" },
    { title: "CBCP (Certified Building Commissioning Prof.)", year: "2009" },
    { title: "CEM (Certified Energy Manager — AEE)", year: "2009" },
    { title: "CEA (Certified Energy Auditor — AEE)", year: "2009" },
    { title: "LEED AP BD+C", year: "2009" },
    { title: "Founding / Board Member, Emirates Green Building Council" },
  ] as Accreditation[],
  keyPeople: [
    {
      name: "Sarfraz H Dairkee",
      role: "Energy Engineer & Principal",
      credentials: "LEED-AP(BD+C)®, CEM®, CEA®, CBCP®, PSAT Specialist (DOE-USA)",
    },
    {
      name: "Mohamed Imran",
      role: "Sustainability Engineer",
      credentials: "B.Eng, M.Tech, LEED GA",
    },
    {
      name: "Alefiya Bhiwandiwala",
      role: "Architect",
      credentials: "B.Arch, M.Arch, LEED GA",
    },
  ] as KeyPerson[],
  typologies: [
    "Hotel & Resorts",
    "Residential",
    "Mixed-Use",
    "Warehouse",
    "Villa",
    "Healthcare",
  ],
  servicesOffered: [
    "Building Commissioning",
    "Green Building Consultancy",
    "Energy Modelling & Simulation",
    "Energy Audit",
    "Energy Management & Optimization",
  ],
  projectCategories: [
    {
      id: "industrial",
      label: "Industrial",
      projects: [
        {
          name: "Inspection Facility",
          location: "JAFZA, Dubai",
          scope: "Green Building Consultancy & Building Commissioning",
        },
        {
          name: "Warehouse 1",
          location: "Techno Park, JAFZA",
          scope: "Building Commissioning",
        },
        {
          name: "Warehouse 2",
          location: "JAFZA, Dubai",
          scope: "Building Commissioning",
        },
        {
          name: "Warehouse 3",
          location: "JAFZA, Dubai",
          scope: "Building Commissioning",
        },
      ],
    },
    {
      id: "residential",
      label: "Residential",
      projects: [
        {
          name: "Villa",
          location: "Palm Jumeirah",
          scope: "Green Building Consultancy & Building Commissioning",
        },
        {
          name: "Residential Building",
          location: "JVC, Dubai",
          scope: "Green Building Consultancy & Building Commissioning",
        },
        {
          name: "Residential Tower",
          location: "Jumeirah",
          scope: "Fire & Irrigation Pumping System",
        },
        {
          name: "Residential / Commercial Building",
          location: "Dubai",
          scope: "Energy Audit",
        },
        {
          name: "Apartment Complex",
          location: "Dubai",
          scope: "Energy Audit & Management",
        },
      ],
    },
    {
      id: "commercial",
      label: "Commercial & Hospitality",
      projects: [
        {
          name: "Hotel & Residences",
          location: "Palm Jumeirah",
          scope: "Green Building Consultancy & Building Commissioning",
        },
        {
          name: "Cruise Terminal",
          location: "Port Rashid",
          scope: "Green Building Consultancy",
        },
        {
          name: "Hotel & Resort",
          location: "Johor Bahru, Malaysia",
          scope: "Energy Management & Optimization",
        },
        {
          name: "Hotel",
          location: "Bur Dubai",
          scope: "Energy Management & Optimization",
        },
        {
          name: "Hotel 2",
          location: "Jebel Ali",
          scope: "Green Building Consultancy & Building Commissioning",
        },
        {
          name: "Hotel 3",
          location: "Dubai",
          scope: "Energy Audit & Pump Optimization",
        },
        {
          name: "Hotel 4",
          location: "Ajman",
          scope: "Energy Audit, Performance Contracting & Pump Optimization",
        },
        {
          name: "Hotel 5",
          location: "JVT, Dubai",
          scope: "Green Building Consultancy & Building Commissioning",
        },
        {
          name: "Hotel 6",
          location: "Al Barsha",
          scope: "Re-Commissioning & Energy Performance Optimization",
        },
      ],
    },
    {
      id: "healthcare",
      label: "Healthcare",
      projects: [
        {
          name: "Medical Centre",
          location: "Dubai",
          scope: "Green Building Consultancy & Building Commissioning",
        },
        {
          name: "Prestigious Hospital",
          location: "Dubai",
          scope: "Building Commissioning",
        },
      ],
    },
    {
      id: "simulation",
      label: "Analysis & Simulation",
      projects: [
        {
          name: "English School",
          location: "Dubai",
          scope: "Sun Path Analysis",
        },
        {
          name: "District Cooling Plant",
          location: "Dubai",
          scope: "Building Energy Simulation",
        },
        {
          name: "Hotel & Residence Project",
          location: "Dubai",
          scope: "Lighting Simulation",
        },
      ],
    },
  ] as PortfolioCategory[],
};
