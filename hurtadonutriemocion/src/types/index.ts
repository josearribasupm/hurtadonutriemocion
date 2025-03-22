// This file exports TypeScript types and interfaces used throughout the application. 

export interface CoachingPlan {
    id: string;
    title: string;
    description: string;
    price: number;
}

export interface Testimonial {
    id: string;
    name: string;
    message: string;
}

export interface Service {
    id: string;
    title: string;
    description: string;
}