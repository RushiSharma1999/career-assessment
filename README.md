# Windsurf - AI-Powered Career Partner

A modern React application that provides personalized, AI-proof career path analysis with psychometric assessment capabilities.

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation & Running

1. **Navigate to the project directory:**
   ```bash
   cd C:\Users\aupad\OneDrive\Documents\GitHub\initial-assessment
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   The application will automatically open at `http://localhost:3000`

## 🎯 How to Use the Application

### Step 1: Landing Page
- Visit the homepage to see the application overview
- Click "Continue with LinkedIn" to simulate authentication

### Step 2: Dashboard
- After login, you'll see your personalized dashboard
- Click "Upload Resume" to begin your career analysis

### Step 3: Resume Upload
- Drag and drop your resume (PDF, DOC, or DOCX)
- Or click to browse and select your file
- Wait for processing (simulated - takes ~2 seconds)
- Review the extracted information and click "Continue"

### Step 4: Choose Analysis Type
- **Quick Report (5-10 minutes):** Resume-based analysis with 3 career paths
- **Detailed Report (15-20 minutes):** Includes psychometric assessment for deeper insights

### Step 5: Psychometric Assessment (Optional)
- Answer 5 industry-specific questions
- Each question has 4 multiple-choice options
- Progress through all questions to complete the assessment

### Step 6: Career Report
- View your personalized career analysis
- See AI-proof career recommendations with match scores
- Review your skills profile and development recommendations
- Download your report as a PDF

## 🛠 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (not recommended)

## 🧪 Testing

Run the comprehensive test suite:
```bash
npm test
```

For coverage report:
```bash
npm test -- --coverage --watchAll=false
```

## 📱 Features

- **Modern UI Design** - Clean, professional interface inspired by Elephant Scale
- **LinkedIn Authentication** - Simulated OAuth integration
- **Resume Upload** - Drag-and-drop file upload with validation
- **Two-Tier Analysis** - Quick or detailed career analysis options
- **Psychometric Assessment** - Industry-specific personality evaluation
- **AI-Proof Career Paths** - Focus on automation-resistant careers
- **PDF Reports** - Downloadable comprehensive career analysis
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Accessibility** - WCAG AA compliant

## 🎨 Design System

- **Font:** Inter (Google Fonts)
- **Primary Color:** #3b82f6 (Blue)
- **Background:** #ffffff (White)
- **Text:** #1f2937 (Dark Gray)
- **Framework:** Tailwind CSS

## 📁 Project Structure

```
src/
├── components/
│   ├── LandingPage.js          # Homepage with authentication
│   ├── Dashboard.js            # User dashboard
│   ├── ResumeUpload.js         # File upload interface
│   ├── AnalysisSelection.js    # Analysis type selection
│   ├── PsychometricAssessment.js # Personality questionnaire
│   ├── ReportGeneration.js     # Career analysis report
│   └── __tests__/              # Component unit tests
├── __tests__/
│   ├── App.test.js             # Main app tests
│   └── integration/
│       └── UserWorkflow.test.js # End-to-end workflow tests
├── App.js                      # Main application component
├── index.js                    # Application entry point
└── index.css                   # Global styles with Tailwind
```

## 🔧 Technology Stack

- **Frontend:** React 18.2.0
- **Routing:** React Router DOM 6.8.1
- **Styling:** Tailwind CSS 3.2.7
- **Icons:** Lucide React 0.263.1
- **File Upload:** React Dropzone 14.2.3
- **PDF Generation:** jsPDF 2.5.1
- **HTTP Client:** Axios 1.3.4 (ready for backend integration)
- **Testing:** Jest + React Testing Library

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📊 Performance

- **Initial Load:** < 1 second
- **Navigation:** < 0.5 seconds
- **File Processing:** ~2 seconds (simulated)
- **Report Generation:** ~3 seconds (simulated)

## 🔒 Security & Privacy

- No actual LinkedIn integration (simulated for demo)
- Local data processing only
- No sensitive data stored in localStorage
- File upload validation and size limits

## 🚀 Production Deployment

For production deployment:

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Deploy the `build` folder** to your hosting service (Netlify, Vercel, AWS S3, etc.)

3. **Environment Setup:**
   - Configure environment variables for production
   - Set up real LinkedIn OAuth credentials
   - Integrate with backend API for data processing
   - Configure database for user data persistence

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

**Port 3000 already in use:**
```bash
# Kill the process using port 3000
npx kill-port 3000
# Or run on a different port
PORT=3001 npm start
```

**Dependencies not installing:**
```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Tests failing:**
```bash
# Update snapshots if needed
npm test -- --updateSnapshot
```

## 📞 Support

For questions or issues, please check the testing report (`TESTING_REPORT.md`) or create an issue in the repository.

---

**Windsurf - Empowering Your AI-Proof Career Journey** 🌊
