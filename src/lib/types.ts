export interface Worker {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  experience: string[];
  skills: string[];
  availability: string[];
  preferredPay: number;
  paymentMethod: string;
  rating: number;
  reliabilityScore: number;
  totalShifts: number;
  noShows: number;
  verified: boolean;
  joinDate: string;
  bio: string;
}

export interface Business {
  id: string;
  name: string;
  email: string;
  phone: string;
  logo: string;
  type: string;
  address: string;
  description: string;
  rating: number;
  reliabilityScore: number;
  totalShiftsPosted: number;
  nonPayments: number;
  verified: boolean;
  joinDate: string;
}

export interface Shift {
  id: string;
  businessId: string;
  businessName: string;
  businessLogo: string;
  title: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  hourlyPay: number;
  requiredExperience: string[];
  requiredSkills: string[];
  cashHandling: boolean;
  status: "open" | "claimed" | "in-progress" | "completed" | "disputed";
  claimedBy?: string;
  location: string;
  businessType: string;
}

export interface Review {
  id: string;
  fromId: string;
  fromName: string;
  toId: string;
  rating: number;
  comment: string;
  date: string;
  shiftId: string;
}

export interface Dispute {
  id: string;
  shiftId: string;
  raisedBy: string;
  reason: string;
  status: "open" | "under-review" | "resolved";
  date: string;
}
