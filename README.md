# 💰 Expense Tracker

A modern, intelligent expense tracking application built with React, Next.js, and TypeScript. Take control of your finances with smart categorization, AI-powered insights, and beautiful visualizations.

![Expense Tracker](https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=400&fit=crop&crop=center)

## ✨ Features

### 🔐 Authentication System
- **Seamless Login/Register Flow**: Clean, modern authentication interface
- **User Profile Management**: Personalized experience with user avatars
- **Secure Session Handling**: Persistent login state management

### 💳 Expense Management
- **Quick Expense Entry**: Add expenses with amount, date, category, and description
- **Smart Categorization**: AI-powered automatic expense categorization
- **Custom Categories**: Create and manage personalized expense categories with subcategories
- **Indian Rupee Support**: Full INR currency formatting and localization
- **Edit & Delete**: Full CRUD operations for expense management

### 📊 Analytics & Insights
- **Interactive Dashboard**: Rich visualizations with charts and graphs
- **Spending Patterns**: Monthly, weekly, and category-wise analysis
- **Budget Tracking**: Set and monitor spending limits
- **AI Insights**: Intelligent spending recommendations and predictions
- **Export Capabilities**: Download expense reports and data

### 🎨 Modern UI/UX
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Dark/Light Theme**: Automatic theme switching support
- **Interactive Animations**: Smooth transitions and micro-interactions
- **Accessible Interface**: WCAG compliant with proper ARIA labels
- **Glass Morphism**: Modern design with backdrop blur effects

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/yourusername/expense-tracker.git
   cd expense-tracker
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Start the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and concurrent features
- **Next.js 14** - Full-stack React framework with App Router
- **TypeScript** - Type-safe development experience
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality, accessible UI components

### Charts & Visualization
- **Recharts** - Composable charting library for React
- **Lucide React** - Beautiful, customizable icons

### State Management
- **React Hooks** - Built-in state management with useState and useEffect
- **Local Storage** - Persistent data storage in browser

### Styling & Animation
- **CSS Custom Properties** - Dynamic theming support
- **CSS Animations** - Smooth transitions and micro-interactions
- **Responsive Design** - Mobile-first approach with Tailwind breakpoints

## 📱 Screenshots

### Login/Register Interface
- Clean, modern authentication with gradient backgrounds
- Password visibility toggle and form validation
- Responsive design for all screen sizes

### Main Dashboard
- Comprehensive expense overview with colorful metrics
- Interactive charts showing spending trends
- Quick action buttons for common tasks

### Expense Management
- Intuitive expense entry form with smart categorization
- Filterable expense list with search capabilities
- Category management with custom colors and subcategories

## 🎯 Key Features Explained

### Smart Categorization
The app uses pattern recognition to automatically suggest categories based on expense descriptions:
- **Food & Dining**: Restaurants, cafes, food delivery
- **Transportation**: Auto, metro, fuel, parking
- **Shopping**: Clothing, electronics, groceries
- **Entertainment**: Movies, games, subscriptions
- **Healthcare**: Medical, pharmacy, fitness

### AI-Powered Insights
Get intelligent recommendations about your spending:
- **Spending Trends**: Identify patterns in your expenses
- **Budget Warnings**: Alerts when approaching spending limits
- **Category Analysis**: Understand where your money goes
- **Predictions**: Forecast future expenses based on history

### Responsive Design
Optimized for all devices:
- **Mobile**: Touch-friendly interface with swipe gestures
- **Tablet**: Balanced layout with sidebar navigation
- **Desktop**: Full-featured interface with multiple columns

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

\`\`\`env
# App Configuration
NEXT_PUBLIC_APP_NAME="Expense Tracker"
NEXT_PUBLIC_APP_VERSION="1.0.0"

# API Configuration (if using external APIs)
# NEXT_PUBLIC_API_URL="https://api.example.com"
\`\`\`

### Customization

#### Colors
Modify the color scheme in `app/globals.css`:
\`\`\`css
:root {
  --primary: 160 84% 39%;     /* Emerald */
  --secondary: 174 83% 39%;   /* Teal */
  --accent: 188 85% 43%;      /* Cyan */
}
\`\`\`

#### Categories
Add default categories in `components/expense-form.tsx`:
\`\`\`typescript
const defaultCategories = [
  { name: "Food & Dining", color: "#ef4444", subcategories: [...] },
  { name: "Transportation", color: "#3b82f6", subcategories: [...] },
  // Add more categories
]
\`\`\`

## 📊 Data Structure

### Expense Object
\`\`\`typescript
interface Expense {
  id: string
  amount: number
  date: string
  category: string
  subcategory?: string
  description: string
  createdAt: string
  updatedAt: string
}
\`\`\`

### Category Object
\`\`\`typescript
interface Category {
  name: string
  color: string
  subcategories: string[]
}
\`\`\`

### User Object
\`\`\`typescript
interface User {
  id: string
  name: string
  email: string
  avatar?: string
  preferences: {
    currency: string
    theme: 'light' | 'dark' | 'system'
    notifications: boolean
  }
}
\`\`\`

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Other Platforms
- **Netlify**: Build command: `npm run build`, Publish directory: `out`
- **Railway**: Supports Next.js out of the box
- **Docker**: Use the included Dockerfile for containerized deployment

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow TypeScript best practices
- Use meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure responsive design compatibility

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **shadcn/ui** for the beautiful component library
- **Tailwind CSS** for the utility-first CSS framework
- **Recharts** for the charting capabilities
- **Lucide** for the icon set
- **Unsplash** for the beautiful images

## 📞 Support

If you have any questions or need help:

- 📧 Email: support@expensetracker.com
- 💬 Discord: [Join our community](https://discord.gg/expensetracker)
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/expense-tracker/issues)
- 📖 Documentation: [Wiki](https://github.com/yourusername/expense-tracker/wiki)

---

**Made with ❤️ by the Expense Tracker Team**

*Take control of your finances, one expense at a time.*
