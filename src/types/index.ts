export interface JobListing {
    id: string;
    title: string;
    company: string;
    location: string;
    description: string;
    datePosted: Date;
    salary?: number;
    type: 'full-time' | 'part-time' | 'contract' | 'internship';
}

export interface Resume {
    id: string;
    name: string;
    email: string;
    phone: string;
    education: Education[];
    experience: Experience[];
    skills: string[];
}

export interface Education {
    institution: string;
    degree: string;
    fieldOfStudy: string;
    startDate: Date;
    endDate: Date;
}

export interface Experience {
    jobTitle: string;
    company: string;
    startDate: Date;
    endDate: Date;
    responsibilities: string[];
}

export interface User {
    id: string;
    username: string;
    email: string;
    password: string;
}