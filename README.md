# QuizMaster AI

A React + Vite + Tailwind CSS quiz application powered by AI. Generates personalized quiz questions and feedback using the Anthropic Claude API.

## Features

- 🎨 Beautiful, responsive UI with Tailwind CSS
- 🤖 AI-generated quiz questions using Claude API
- 📊 Real-time progress tracking
- 💬 Personalized feedback based on performance
- 🎯 Multiple topic categories
- ✨ Smooth animations and transitions

## Prerequisites

- Node.js 16+ and npm/yarn
- Anthropic API key (get one at https://console.anthropic.com)

## Setup

1. **Clone the repository**
   ```bash
   cd assignment-
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add your Anthropic API key**
   - Create a `.env` file in the root directory
   - Add your API key:
     ```
     VITE_ANTHROPIC_API_KEY=your_api_key_here
     ```
   - Or set it as an environment variable before running

## Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## How It Works

1. **Topic Selection**: Choose from 6 different quiz topics
2. **Loading**: AI generates 5 personalized questions for your chosen topic
3. **Quiz**: Answer each question and see instant feedback with explanations
4. **Results**: View your score, performance breakdown, and AI-generated personalized feedback
5. **Restart**: Take another quiz on a different topic

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Anthropic Claude API** - AI question generation and feedback

## Available Quiz Topics

- Wellness
- Tech Trends
- World History
- Environmental Science
- Digital Marketing
- Psychology

## Notes

- Each quiz contains 5 questions
- The app requires an active Anthropic API key to generate questions
- API calls are made directly from the client
- Quiz state is maintained in component state (not persisted)

## License

This project is provided as-is for educational purposes.
