// Core entity types based on PRD

export interface Company {
  id: string;
  name: string;
  website?: string;
  notes?: string;
  createdAt: string;
}

export interface Opportunity {
  id: string;
  companyId: string;
  role: string;
  deadline?: string;
  status: OpportunityStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type OpportunityStatus =
  | 'wishlist'
  | 'applied'
  | 'interviewing'
  | 'offer'
  | 'rejected'
  | 'accepted';

export interface Contact {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  companyId?: string;
  role?: string;
  type: ContactType;
  notes?: string;
  createdAt: string;
}

export type ContactType = 'recruiter' | 'alumni' | 'mentor' | 'employee' | 'other';

export interface Interaction {
  id: string;
  contactId: string;
  type: InteractionType;
  date: string;
  notes?: string;
  followUpDate?: string;
  createdAt: string;
}

export type InteractionType = 'email' | 'call' | 'meeting' | 'coffee_chat' | 'message' | 'other';

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate?: string;
  completed: boolean;
  opportunityId?: string;
  contactId?: string;
  priority: TaskPriority;
  createdAt: string;
  completedAt?: string;
}

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Interview {
  id: string;
  opportunityId: string;
  date: string;
  type: InterviewType;
  location?: string;
  notes?: string;
  interviewers?: string[];
  createdAt: string;
}

export type InterviewType = 'phone' | 'video' | 'onsite' | 'technical' | 'behavioral' | 'other';

export interface Offer {
  id: string;
  opportunityId: string;
  salary?: number;
  bonus?: number;
  equity?: string;
  deadline?: string;
  location?: string;
  benefits?: string;
  notes?: string;
  createdAt: string;
}

export interface Document {
  id: string;
  name: string;
  version: string;
  type: DocumentType;
  filePath: string;
  opportunityIds: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type DocumentType = 'resume' | 'cover_letter' | 'portfolio' | 'transcript' | 'other';

export interface Alert {
  id: string;
  type: AlertType;
  entityId: string;
  entityType: EntityType;
  message: string;
  date: string;
  dismissed: boolean;
  createdAt: string;
}

export type AlertType = 'deadline' | 'interview' | 'follow_up' | 'offer_deadline';
export type EntityType = 'opportunity' | 'task' | 'interview' | 'offer' | 'contact';

// Analytics types
export interface AnalyticsData {
  totalOpportunities: number;
  byStatus: Record<OpportunityStatus, number>;
  responseRate: number;
  offerRate: number;
  averageTimeToResponse: number;
  upcomingDeadlines: number;
  upcomingInterviews: number;
}

// Search result type
export interface SearchResult {
  id: string;
  type: EntityType | 'company';
  title: string;
  subtitle?: string;
  url: string;
}
