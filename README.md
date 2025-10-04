# AIPlaneTech Website

Welcome to the official repository for the AIPlaneTech company website! This project showcases our services, workshops, and expertise in AI solutions. Built with modern web technologies for performance and maintainability.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Animations:** Framer Motion
- **Font:** Geist (via `next/font`)

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (LTS version recommended)
- npm, yarn, or pnpm (choose one package manager)
- Git

## Getting Started

Follow these steps to set up the project locally for development or contribution:

1. **Clone the Repository:**

    ```bash
    git clone https://github.com/AIPlaneTechIndia/AIP-WebNext.git
    cd AIP-WebNext
    ```

2. **Install Dependencies:**
    Choose your preferred package manager:

    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

3. **Run the Development Server:**

    ```bash
    npm run dev
    # or
    yarn dev
    # or
    pnpm dev
    ```

4. **Open in Browser:**
    Navigate to <http://localhost:3000> in your web browser. You should see the AIPlaneTech website running! The page will auto-update as you make edits to the code.

## Project Structure

- `src/app/`: Contains all the routes and pages using the Next.js App Router. Each folder represents a route segment, and `page.tsx` defines the UI for that route. The root `layout.tsx` defines the main layout including the Navbar and Footer.
- `src/components/`: Reusable React components used across different pages (e.g., `NavBar.tsx`, `Footer.tsx`, `WorkshopCard.tsx`).
- `src/components/ui/`: Components added via `shadcn/ui` CLI (e.g., `button.tsx`, `accordion.tsx`). Generally, don't edit these directly unless necessary; customize via Tailwind classes where used.
- `src/data/`: Static data files, like `workshop-data.json`.
- `src/lib/`: Utility functions (e.g., `cn` for merging Tailwind classes from `shadcn/ui`).
- `public/`: Static assets like images, fonts (if not using `next/font`), etc.
- `tailwind.config.ts`: Configuration file for Tailwind CSS.
- `next.config.mjs`: Configuration file for Next.js.

## Contributing

We welcome contributions! Here's how you can help:

1. **Find an Issue or Feature:** Look for existing issues or propose a new feature/improvement.
2. **Create a Branch:** Create a descriptive branch name from the `main` (or `develop`) branch:

    ```bash
    git checkout main
    git pull origin main # Ensure you have the latest changes
    git checkout -b feature/your-feature-name # or fix/your-bug-fix-name
    ```

3. **Make Changes:** Implement your feature or fix the bug. Ensure your code follows the project's style and conventions.
    - **Adding Pages:** Create a new folder within `src/app/` (e.g., `src/app/new-service/`) and add a `page.tsx` file inside it.
    - **Adding Components:** Create new reusable components in `src/components/`.
    - **Styling:** Use Tailwind CSS utility classes. Leverage `shadcn/ui` components where appropriate.
    - **Data:** For static content like workshop details, update or add to the relevant JSON files in `src/data/`.
4. **Test Locally:** Run `npm run dev` and thoroughly test your changes in the browser.
5. **Commit Changes:** Write clear and concise commit messages.

    ```bash
    git add .
    git commit -m "feat: Add new service page" # Example commit message
    ```

6. **Push Branch:**

    ```bash
    git push origin feature/your-feature-name
    ```

7. **Create a Pull Request (PR):** Go to the repository on GitHub (or your Git platform) and open a Pull Request from your branch to the `main` branch. Provide a clear description of your changes in the PR.

   **🚨 IMPORTANT NOTE ON BRANCHES 🚨**
   - **NEVER push directly to the `gcp-live` branch.** This branch reflects the production website.
   - All changes intended for production **must** first be merged into the `main` (or `develop`) branch via a Pull Request and thoroughly tested.
   - Merging from `main` to `gcp-live` should be a deliberate action performed only after confirming stability and functionality.

## Learn More About Next.js

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!
