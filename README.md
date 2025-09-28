# EvalAI: AI-Powered Proposal Evaluation Platform

EvalAI is a modern web application designed to streamline the research grant proposal lifecycle. It leverages the power of Generative AI to automatically score, analyze, and provide feedback on research proposals, helping researchers improve their submissions and enabling reviewers to make faster, more informed decisions.

## Key Features

- **AI-Powered Scoring:** Automatically evaluates submitted proposals based on novelty, technical feasibility, and financial compliance using Genkit and Google's Gemini models.
- **AI-Generated Explanations:** Provides detailed, actionable explanations for each AI-generated score, helping researchers understand how to improve their proposals.
- **Dashboard Overview:** A central hub displaying key metrics, including total submissions, approval rates, pending reviews, and total funding requested.
- **Comprehensive Proposal Management:** A dedicated section to view, filter, and search all submitted proposals.
- **Detailed Analytics:** Visual charts and graphs that provide insights into submission trends, status distributions, and average scores over time.
- **User & Role Management:** An admin-only section to manage users and their roles within the system (Researcher, Reviewer, Admin).
- **Persistent Client-Side Storage:** Uses browser `localStorage` to simulate a database, ensuring data persists across sessions.
- **Modern Tech Stack:** Built with Next.js, React, TypeScript, Tailwind CSS, and ShadCN UI for a responsive and performant user experience.

## How to Use the App

1.  **Sign In:** Start by navigating to the login page. Since this is a prototype, you can simply click the "Sign in" button to proceed.
2.  **Explore the Dashboard:** After logging in, you'll land on the Dashboard, which gives you a quick overview of all proposal activity.
3.  **Submit a Proposal:**
    - Navigate to the **Submit** tab.
    - Fill out the form with your proposal's title, abstract, keywords, and requested budget.
    - Upload your proposal document (PDF, DOC, etc.).
    - Click "Submit for Evaluation". The AI will score your proposal in real-time.
4.  **Review the Evaluation:**
    - After submission, you will be redirected to the proposal's detail page.
    - Here you can see the AI-generated scores for Novelty, Feasibility, and Compliance, along with a summary of the AI's reasoning.
    - Click the **"Explain Scores"** button to get a more detailed, actionable breakdown for each score.
5.  **View All Proposals:**
    - Go to the **Proposals** tab to see a list of all submissions.
    - Use the **Filter** button to narrow down the list by status (e.g., Approved, Rejected, Under Review).
6.  **Analyze Trends:**
    - Visit the **Analytics** tab to view charts on submission volume, status distribution, and how average scores have trended over time.

## Page/Tab Descriptions

- **Dashboard:** Your landing page after login. It presents high-level statistics and a list of the most recent proposal submissions for quick access.

- **Proposals:** A comprehensive list of every proposal submitted to the system. You can filter by status to easily find what you're looking for and click on any proposal to view its details.

- **Submit:** The page where researchers can create and submit a new research proposal. The form captures all necessary details and the proposal document for AI evaluation.

- **Analytics:** A visual dashboard that provides insights into the proposal data. It helps you understand trends in submissions, statuses, and AI scoring.

- **Settings:** Allows users to manage their profile information and customize application preferences, such as toggling the dark mode theme.

- **Admin:** A restricted page for administrators to manage all users in the system. Admins can view users, see their roles, and perform management actions.
