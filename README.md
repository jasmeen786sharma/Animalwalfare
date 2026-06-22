# KindredPaws 🐾

An elegant, modern, and highly interactive multi-page web platform dedicated to promoting **animal welfare**, connecting adopters with **rescued street dogs**, and collecting secure **medical sponsorships** in Indian Rupees (`₹`) for local animal rescue NGOs.

Live on GitHub Pages: **[https://jasmeen786sharma.github.io/Animalwalfare/](https://jasmeen786sharma.github.io/Animalwalfare/)**

---

## 🌟 Key Features

### 1. Direct Adoption Portal
- **Stray Dog Catalog**: Grid featuring rescued street dogs, filtered by age groups (Puppy, Adult, Special Needs) and searchable by name or tags in real-time.
- **Inquiry System**: Modal application forms allowing prospective owners to submit housing and pet experience details, triggering non-blocking floating toast alerts.

### 2. Interactive INR (`₹`) Donation Center
- **Tiers & Presets**: Selectable presets (`₹500`, `₹1000`, `₹2500`, `₹5000`) or custom inputs.
- **Live Impact Tracker**: Instantly calculates and describes how the donation supports the NGO (e.g. food for a week, primary vaccines, spay/neuter operations, complex fracture surgeries).
- **Simulated Checkout Modal**: A secure-styled credit card details checkout flow with success states and email confirmations.

### 3. Medical Rescue Registry (`gallery.html`)
- **13 Animal Profiles**: Dedicated subpage displaying 13 street dogs recovering from injuries (e.g., accidents, mange, burns).
- **Progress Tracking**: Progress bars indicating funds raised vs. treatment goal.
- **Sponsorship Checkout**: Integrates case-specific sponsorship flows directly linked to individual rescue stories.

### 4. Veterinary Care Hub
- **Vet Accordon Tips**: Expandable veterinary guides addressing nutrition limits, essential vaccine schedules, and first 48-hour dog integration guidelines.
- **Downloadable PDF Guide**: Triggerable download links for complete puppy training and rehabilitation logs.

### 5. Volunteer Application Panel
- Interactive forms allowing street dog lovers to apply for foster housing, rescue drive logistics, street feeding runs, and digital marketing roles.

---

## 🛠️ Technology Stack
- **Structure**: Semantic HTML5 (header, nav, main, sections, footer, dialogs).
- **Styling**: Vanilla CSS3 (curated HSL variables, glassmorphism, responsive grid systems, keyframe animations, toast alerts).
- **Behavior**: Vanilla ES6 JavaScript (scroll spy, IntersectionObserver counters, live search filters, credit card masks).
- **Bundler & Server**: Vite (fast module bundling and local dev server).
- **Continuous Integration**: GitHub Actions (automated Pages compilation and deployment).

---

## 🚀 Local Development Setup

To run the project on your machine:

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/jasmeen786sharma/Animalwalfare.git
   cd Animalwalfare
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

4. **Compile Production Bundle**:
   ```bash
   npm run build
   ```
   The compiled code will be packaged into the `dist/` directory.

---

## 🌐 Deployment Configuration

The site uses **GitHub Actions** for automated deployments.
- **Workflow**: Pushing code changes to the `main` branch automatically triggers the deployment action inside [.github/workflows/deploy.yml](.github/workflows/deploy.yml).
- **Vite Pathing**: Configured with `base: './'` in `vite.config.js` to ensure assets render perfectly on GitHub Pages subfolder directories.

---

## 📄 Project Documentation

Additional logs and detailed summaries of features and task milestones:
- **[Walkthrough Logs](walkthrough.md)**: Detailed analysis of layout designs, modal payment architectures, and build verification.
- **[Task Milestones](task.md)**: Complete checklists tracking development progress.