export interface Stats {
  totalTutors: number;
  totalGuardians: number;
  totalJobs: number;
  activeJobs: number;
  totalApplications: number;
}

export interface Category {
  id: number;
  name: string;
  image: string | null;
}

export interface JobLocation {
  location: string;
  count: number;
}

export interface Testimonial {
  id: number;
  name: string;
  area: string;
  message: string;
  image: string | null;
  type: "GUARDIAN" | "TUTOR";
}

export interface Offer {
  id: number;
  partnerName: string;
  discount: string;
  image: string | null;
}
