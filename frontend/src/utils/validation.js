/**
 * Validation Schemas
 * Zod schemas for form validation
 */
import { z } from 'zod';

export const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  role: z.enum(['job_seeker', 'recruiter'], { errorMap: () => ({ message: 'Select a valid role' }) }),
  phone: z.string().regex(/^\d{10}$/, 'Phone must be 10 digits').optional().or(z.literal('')),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password is required'),
});

export const jobSchema = z.object({
  title: z.string().min(3, 'Job title must be at least 3 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  companyName: z.string().min(2, 'Company name is required'),
  location: z.string().min(2, 'Location is required'),
  jobType: z.enum(['Full-time', 'Part-time', 'Contract', 'Internship']),
  experienceLevel: z.enum(['Entry', 'Mid', 'Senior', 'Lead']),
  salary: z.object({
    min: z.preprocess((val) => {
      if (typeof val === 'string') return val === '' ? NaN : Number(val);
      return val;
    }, z.number({ invalid_type_error: 'Min salary must be a number' }).min(0, 'Min salary must be positive')),
    max: z.preprocess((val) => {
      if (typeof val === 'string') return val === '' ? NaN : Number(val);
      return val;
    }, z.number({ invalid_type_error: 'Max salary must be a number' }).min(0, 'Max salary must be positive')),
  }).superRefine((salary, ctx) => {
    if (typeof salary.min === 'number' && typeof salary.max === 'number') {
      if (salary.min > salary.max) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Min salary cannot be greater than Max salary', path: ['min'] });
      }
    }
  }),
  // skills are handled in the component state; make optional here to avoid duplicate validation issues
  requiredSkills: z.array(z.string()).min(1, 'At least one skill is required').optional(),
  deadline: z.string().refine((date) => new Date(date) > new Date(), {
    message: 'Deadline must be in the future',
  }),
});

export const applicationSchema = z.object({
  coverLetter: z.string().min(20, 'Cover letter must be at least 20 characters').optional(),
});

export const profileSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters').optional(),
  phone: z.string().regex(/^\d{10}$/, 'Phone must be 10 digits').optional().or(z.literal('')),
  bio: z.string().optional(),
  skills: z.array(z.string()).optional(),
  experience: z.number().optional(),
  location: z.string().optional(),
});
