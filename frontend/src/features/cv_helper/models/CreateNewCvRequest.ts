import type { CvColumnLayout } from "./CvColumnLayout";

/** Mirrors CreateNewCvRequest.Experience in the backend. */
export interface CvExperience {
    jobTitle: string;
    company: string;
    startDate: string;
    endDate: string;
    responsibilitiesAndAchievements: string;
}

/** Mirrors CreateNewCvRequest.Education in the backend. */
export interface CvEducation {
    institution: string;
    qualification: string;
    startDate: string;
    endDate: string;
}

/** Mirrors CreateNewCvRequest.Project in the backend. */
export interface CvProject {
    name: string;
    description: string;
    url: string;
}

/** Mirrors the backend CreateNewCvRequest record. Optional text fields are sent as "" when empty. */
export interface CreateNewCvRequest {
    name: string;
    title: string;
    phoneNumber: string;
    email: string;
    location: string;
    linkedInUrl: string;
    githubUrl: string;
    professionalBackground: string;
    technologies: string[];
    experience: CvExperience[];
    education: CvEducation[];
    projects: CvProject[];
    jobListingDescription: string;
    cvLayout: CvColumnLayout;
}
