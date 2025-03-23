// This file exports utility functions that can be used across the application.

export const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};

export const calculateBMI = (weight: number, height: number): number => {
    if (height <= 0) return 0;
    return weight / (height * height);
};

export const isEmpty = (value: any): boolean => {
    return value === null || value === undefined || value === '';
};