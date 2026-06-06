# 🎓 EFF Full Stack Exam Preparation Platform

> **Your complete preparation platform for the EFF Web Development Full Stack certification exam**

[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646cff?style=for-the-badge&logo=vite)](https://vitejs.dev/)

## 🎯 **Exam Date: June 22, 2026**
## 📅 **20-Day Intensive Study Plan** (June 2-21, 2026)

A **premium, modern, production-quality** study platform for preparing for the EFF (Web Full Stack) exam. This application helps you master SQL/MySQL, Laravel, React, and MongoDB through structured lessons, video tutorials, practice exercises, exam simulations, and a full-stack project guide.

## ✨ Premium Features

### 🎨 Modern Dark UI
- Professional dark theme design system
- Glassmorphism effects and glow halos
- Smooth animations and transitions
- Premium SaaS dashboard aesthetic
- Fully responsive (desktop, tablet, mobile)

### 🎥 Video Learning System
- 10 curated video courses
- YouTube embed integration
- Progress tracking
- Continue watching feature
- Category-based filtering

### 🎯 3D Visual Experience
- Animated 3D hero section
- Interactive sphere with distortion effects
- Lightweight and performant
- Built with Three.js and React Three Fiber

### 📊 Advanced Dashboard
- Real-time progress tracking
- Study streak counter
- Module-based progress visualization
- Quick action cards
- Stats overview with trends

## 🚀 Features

### 📊 Dashboard
- Overall progress tracking with visual progress circle
- Quick statistics: lessons completed, exercises solved, weak topics, study streak
- Four main study modules: SQL/MySQL, Laravel, React, MongoDB
- Quick action cards for easy navigation

### 🌐 Bilingual Support (NEW!)
- **English & Arabic** - Complete UI translation
- **RTL Support** for Arabic text direction
- Language switcher in top bar (🌐 icon)
- All UI and content translated (code examples remain in English)
- Seamless language switching

### 📅 20-Day Intensive Study Plan (UPDATED!)
- Structured 20-day preparation schedule (June 2-21)
- **Personalized for June 22, 2026 exam**
- Daily tasks with 3-6 hours of focused study
- Module-based filtering
- Progress tracking with completion checkboxes
- **Reset Progress** feature to start fresh
- Covers all exam topics systematically in 3 weeks

### 📚 Lessons (25 Total)
- **SQL/MySQL** (7 lessons): Database basics, CRUD, joins, GROUP BY, subqueries, views, procedures
- **Laravel** (7 lessons): Routes, controllers, models, migrations, validation, API CRUD, relationships
- **React** (8 lessons): Components, props, state, forms, lists, router, useEffect, API calls
- **MongoDB** (5 lessons): Documents, collections, CRUD, filters, update operators, aggregation

Each lesson includes:
- Beginner-friendly explanations
- Code examples with syntax highlighting
- Estimated duration
- Difficulty level
- Progress tracking
- Navigation between lessons

### 💻 Practice Exercises (26 Total)
- Hands-on coding challenges for each module
- Starter code provided
- Solution available (hidden by default)
- Difficulty levels: Beginner, Intermediate, Advanced
- Filter by module and difficulty
- Completion tracking

### 📝 Exam Simulation
- Timed practice exams (30 minutes)
- Module-specific or mixed exams
- Multiple choice and code questions
- Instant results with score percentage
- Detailed explanations for incorrect answers
- Automatic weak topic tracking

### ⚠️ Weak Topics
- Track topics that need more practice
- Automatically populated from exam mistakes
- Manual topic addition
- Personal notes for each topic
- Recommended lessons and exercises
- Module-based organization

### 🚀 Full-Stack Project Practice
- Complete Products Management App guide
- 12 step-by-step instructions
- Covers all technologies:
  - MySQL database design
  - Laravel API backend
  - React frontend
  - MongoDB practice queries
- Code examples for each step
- Progress tracking

## 🛠️ Technologies Used

- **React 19** - Latest React version with modern hooks
- **TypeScript 5.6** - Type-safe development
- **Vite 8** - Lightning-fast build tool
- **Three.js** - 3D graphics library
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for Three.js
- **Lucide React** - Beautiful icon library
- **LocalStorage** - Progress persistence
- **CSS Modules** - Scoped styling

## 🎨 Design System

### Color Palette
- Background: `#0a0d14` (primary), `#161c2c` (card), `#1d2436` (elevated)
- Primary: `#4f8ef7` (blue with glow effects)
- Accent: `#f5c451` (gold)
- Text: `#f3f6ff` (primary), `#9aa4bf` (secondary)
- Module Colors: SQL (blue), Laravel (red), React (cyan), MongoDB (green)

### Components
- Premium sidebar navigation with active states
- Top bar with search and streak indicator
- 3D animated hero section
- Video modal with YouTube embed
- Progress visualization components
- Glassmorphism card effects

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd kiroprojrct
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5174
```

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Layout.jsx
│   ├── Sidebar.jsx
│   └── *.css
├── data/               # Static data
│   ├── lessons.js      # 25 lessons
│   ├── exercises.js    # 26 exercises
│   ├── studyPlan.js    # 30-day plan
│   ├── examQuestions.js # Exam questions
│   └── projectGuide.js  # Project steps
├── pages/              # Page components
│   ├── Dashboard.jsx
│   ├── StudyPlan.jsx
│   ├── Lessons.jsx
│   ├── LessonDetail.jsx
│   ├── Exercises.jsx
│   ├── ExamSimulation.jsx
│   ├── WeakTopics.jsx
│   ├── ProjectPractice.jsx
│   └── *.css
├── utils/              # Utility functions
│   └── storage.js      # LocalStorage helpers
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 💾 Data Persistence

All user progress is saved in browser LocalStorage:
- Completed lessons
- Solved exercises
- Study plan progress
- Weak topics with notes
- Exam results
- Study streak

## 🎨 Design Features

- Clean, modern dashboard interface
- Professional study platform aesthetic
- Responsive design (desktop and mobile)
- Clear navigation with sidebar
- Module-based color coding
- Progress visualization
- Accessible typography
- Smooth transitions and hover effects

## 📚 Content Overview

### SQL/MySQL Topics
- Database fundamentals
- CRUD operations
- Table joins (INNER, LEFT, RIGHT)
- Aggregation functions
- GROUP BY and HAVING
- Subqueries
- Data types and constraints

### Laravel Topics
- Routing (web and API)
- Controllers and methods
- Eloquent ORM
- Database migrations
- Request validation
- RESTful API design
- Model relationships

### React Topics
- Functional components
- Props and state
- Event handling
- Forms and controlled inputs
- Lists and keys
- React Router
- useEffect hook
- API integration with fetch

### MongoDB Topics
- Document structure
- Collections
- CRUD operations
- Query operators
- Update operators ($set, $inc, $push)
- Aggregation pipeline
- Comparison with SQL

## 🎯 Learning Path

1. **Start with Dashboard** - Get an overview of your progress
2. **Follow 30-Day Plan** - Structured daily tasks
3. **Study Lessons** - Learn concepts with examples
4. **Practice Exercises** - Reinforce learning
5. **Take Exams** - Test your knowledge
6. **Review Weak Topics** - Focus on areas needing improvement
7. **Build Project** - Apply everything in a real application

## 🔧 Development

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```

## 📝 Notes

- No backend required - all data is static and stored locally
- Progress persists across browser sessions
- Clear browser data to reset progress
- Best viewed on modern browsers (Chrome, Firefox, Edge, Safari)

## 🎓 Exam Preparation Tips

1. Complete lessons in order within each module
2. Practice exercises immediately after related lessons
3. Take module-specific exams before mixed exams
4. Review weak topics regularly
5. Build the full-stack project to integrate knowledge
6. Maintain your study streak for consistency
7. Take notes on difficult concepts

## 📄 License

This project is created for educational purposes.

## 🤝 Contributing

This is an exam preparation tool. Feel free to extend it with:
- More lessons and exercises
- Additional exam questions
- New project ideas
- Enhanced UI/UX features
- Additional modules or topics

---

**Good luck with your EFF Web Full Stack exam preparation! 🚀**
