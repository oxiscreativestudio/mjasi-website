# Malawi Journal of Applied Sciences and Innovation (MJASI)

A comprehensive journal publishing platform for the **Malawi Journal of Applied Sciences and Innovation (MJASI)**, an international, peer-reviewed, open-access journal of the [Malawi University of Business and Applied Sciences (MUBAS)](https://www.mubas.ac.mw). The platform supports the publishing lifecycle, from manuscript submission and peer review to publication.

## 🚀 Key Features

### Public Portal
- **Browse Research**: Search and filter peer-reviewed applied-science articles, volumes, and issues.
- **Editorial Board**: Dynamic listing of editorial leadership and board members.
- **Author Guidelines**: Detailed requirements for manuscript preparation and submission.
- **News & Announcements**: Stay updated with the latest research and journal activities.

### Role-Based Dashboards
- **Authors**: Submit manuscripts, track review progress, and manage revisions.
- **Reviewers**: Evaluate assigned manuscripts and provide feedback.
- **Chief Editor**: Strategic oversight, final decisions, and system configuration.
- **Managing Editor**: Coordination of the submission and review workflow.
- **Associate Editors**: Oversight of specific subject categories and peer review assignments.
- **Super Admin**: Overall user management and system administration.

## 🛠️ Technology Stack

- **Framework**: [Next.js](https://nextjs.org) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org)
- **UI & UX**: [Tailwind CSS](https://tailwindcss.com), [Shadcn UI](https://ui.shadcn.com), [Lucide Icons](https://lucide.dev)
- **Data Fetching**: [SWR](https://swr.vercel.app)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com), [Zod](https://zod.dev)
- **Branding**: Centralized MJASI site metadata and reusable journal wordmark

## 📦 Getting Started

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd mjasi-web
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env.local` file in the project root.
   
   The following variables are available:
   - `NEXT_PUBLIC_API_URL`: The base URL for the MJASI backend API (defaults to `http://127.0.0.1:8000/api` for local development). Configure this with the deployed MJASI API URL before production.
   - `NEXT_PUBLIC_CONTACT_EMAIL_GENERAL`: Primary contact email.
   - `NEXT_PUBLIC_CONTACT_EMAIL_EDITORIAL`: Email for editorial enquiries.
   - `NEXT_PUBLIC_CONTACT_EMAIL_SUPPORT`: Technical support email.
   - `NEXT_PUBLIC_APP_NAME`: The name of the application.
   - `NEXT_PUBLIC_SITE_URL`: The public site URL (defaults to `https://mjasi.mw`).

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   npm start
   ```

## 📂 Project Structure

- `app/`: Next.js App Router (Public and Dashboard routes).
- `components/`: Modular UI components (Dashboard, Public, Forms, UI, Shared).
- `hooks/`: Custom SWR-based API hooks and utility hooks.
- `lib/`: Type definitions, constants, and global utility functions.
- `public/`: Brand assets and static images.
- `styles/`: Global CSS and Tailwind theme extensions.

---
Developed by **[OXIS Studios](https://oxisstudios.com)** for **MUBAS**.
