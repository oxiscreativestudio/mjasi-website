import { z } from "zod";

/**
 * Common validation schemas for the application.
 */

export const emailSchema = z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address")
    .trim();

export const passwordSchema = z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(100, "Password is too long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-0]/, "Password must contain at least one special character");

export const registerSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").trim(),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
    role: z.enum(["author", "reviewer"]).default("author"),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

export type RegisterFormData = z.infer<typeof registerSchema>;
export const loginSchema = z.object({
    email: emailSchema,
    password: z.string().min(1, "Password is required"),
    remember: z.boolean().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const manuscriptSubmitSchema = z.object({
    title: z.string().min(5, "Title must be at least 5 characters").trim(),
    abstract: z.string().min(50, "Abstract must be at least 50 characters").trim(),
    keywords: z
        .string()
        .min(3, "Keywords are required")
        .max(255, "Keywords must be 255 characters or less")
        .trim(),
    category_ids: z.array(z.number()).min(1, "Please select at least one category"),
    manuscript_type: z.enum([
        "Original Research Article",
        "Review Article",
        "Book Review",
        "Policy Brief",
        "Commentaries",
        "Letter to Editor",
        "Letter from the Editor"
    ], {
        required_error: "Please select a manuscript type",
    }),
    author_ids: z.array(z.number()),
    contributors: z.array(z.object({
        name: z.string().min(1, "Name is required").trim(),
        email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
        affiliation: z.string().trim().optional(),
        role: z.enum(["co-author", "contributor", "editor"]),
    })).optional(),
});


export type ManuscriptFormData = z.infer<typeof manuscriptSubmitSchema>;
