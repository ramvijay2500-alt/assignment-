import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Loader, RotateCcw, X, BookOpen, Sparkles, Home } from 'lucide-react';

// AI Service for generating quiz questions and feedback
const aiService = {
  generateQuestions: async (topic) => {
    const prompt = `Generate exactly 5 multiple choice questions about "${topic}". 
Return ONLY valid JSON (no markdown, no extra text) in this exact format:
{
  "questions": [
    {
      "id": 1,
      "question": "question text?",
      "options": ["A) option1", "B) option2", "C) option3", "D) option4"],
      "correctAnswer": 0,
      "explanation": "brief explanation"
    }
  ]
}`;

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{ role: 'user', content: prompt }],
        }),
      });

      if (!response.ok) throw new Error('API error');
      const data = await response.json();
      const text = data.content[0].text;
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('No JSON found');
      const parsed = JSON.parse(jsonMatch[0]);
      if (!parsed.questions || parsed.questions.length !== 5) throw new Error('Invalid format');
      return parsed.questions;
    } catch (error) {
      console.error('Error generating questions:', error);
      throw error;
    }
  },

  generateFeedback: async (topic, score, totalQuestions) => {
    const percentage = Math.round((score / totalQuestions) * 100);
    const prompt = `Generate a personalized, encouraging feedback message (2-3 sentences) for someone who scored ${score}/${totalQuestions} (${percentage}%) on a "${topic}" quiz. Be supportive and mention specific areas for growth.`;

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 200,
          messages: [{ role: 'user', content: prompt }],
        }),
      });

      if (!response.ok) throw new Error('API error');
      const data = await response.json();
      return data.content[0].text;
    } catch (error) {
      console.error('Error generating feedback:', error);
      throw error;
    }
  },
};

// Navbar Component
function Navbar({ onClose, onHome, currentScreen, showHomeBtn }) {
  const getTitle = () => {
    switch(currentScreen) {
      case 'topic': return 'Select Your Topic';
      case 'quiz': return 'Knowledge Quiz';
      case 'results': return 'Quiz Results';
      default: return 'Knowledge Quiz';
    }
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 via-teal-600 to-cyan-600 text-white shadow-2xl">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-white bg-opacity-20 p-2 rounded-lg">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">QuizMaster AI</h1>
            <p className="text-sm text-teal-100">{getTitle()}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {showHomeBtn && currentScreen !== 'topic' && (
            <button
              onClick={onHome}
              className="hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-all duration-200 hover:scale-110 flex items-center gap-2"
              title="Go to Home"
            >
              <Home className="w-5 h-5" />
              <span className="text-sm font-semibold hidden sm:inline">Home</span>
            </button>
          )}
          <button
            onClick={onClose}
            className="hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-all duration-200 hover:scale-110"
            title="Close Quiz"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}

// Screen 1: Topic Selection
function TopicSelectionScreen({ onSelectTopic }) {
  const topics = [
    { name: 'Wellness', icon: '💚', color: 'from-green-400 to-emerald-600' },
    { name: 'Tech Trends', icon: '🚀', color: 'from-blue-400 to-cyan-600' },
    { name: 'World History', icon: '🌍', color: 'from-orange-400 to-red-600' },
    { name: 'Environmental Science', icon: '🌱', color: 'from-lime-400 to-green-600' },
    { name: 'Digital Marketing', icon: '📱', color: 'from-pink-400 to-rose-600' },
    { name: 'Psychology', icon: '🧠', color: 'from-purple-400 to-indigo-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-teal-100 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-cyan-600 animate-pulse" />
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent">
              Choose Your Learning Path
            </h2>
            <Sparkles className="w-8 h-8 text-teal-600 animate-pulse" />
          </div>
          <p className="text-gray-600 text-lg mt-2">Select a topic and test your knowledge with AI-generated questions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic) => (
            <button
              key={topic.name}
              onClick={() => onSelectTopic(topic.name)}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer h-48"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${topic.color}`} />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity" />
              
              {/* Content */}
              <div className="relative h-full flex flex-col items-center justify-center text-white p-6">
                <div className="text-6xl mb-4 transform group-hover:scale-125 transition-transform duration-300">
                  {topic.icon}
                </div>
                <h3 className="text-2xl font-bold text-center mb-2">{topic.name}</h3>
                <p className="text-sm text-white text-opacity-90">5 questions • ~5 minutes</p>
              </div>
              
              {/* Shimmer Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 group-hover:translate-x-full transition-all duration-500" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Screen 2: Loading Screen
function LoadingScreen({ topic }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-teal-100 flex items-center justify-center p-8">
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-teal-600 rounded-full animate-spin opacity-25" />
          <div className="absolute inset-2 bg-gradient-to-r from-teal-600 to-blue-600 rounded-full animate-spin opacity-50 animation-delay-200" />
          <div className="absolute inset-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full animate-spin opacity-75 animation-delay-400" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-cyan-600" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-3">Creating Your Quiz</h2>
        <p className="text-gray-600 text-lg">AI is generating personalized questions about</p>
        <p className="text-2xl font-semibold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent mt-2">
          {topic}
        </p>
      </div>
    </div>
  );
}

// Question Component
function QuestionCard({ question, selectedAnswer, onAnswerSelect, showExplanation }) {
  const cleanOption = (opt) => opt.replace(/^[A-D]\)\s*/, '');

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-cyan-100 hover:border-cyan-300 transition-colors">
      <h3 className="text-2xl font-bold text-gray-800 mb-8 leading-relaxed">{question.question}</h3>

      <div className="space-y-4 mb-8">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => !showExplanation && onAnswerSelect(idx)}
            disabled={showExplanation}
            className={`w-full p-4 rounded-xl text-left font-semibold transition-all duration-200 transform ${
              selectedAnswer === idx
                ? idx === question.correctAnswer
                  ? 'bg-gradient-to-r from-green-400 to-emerald-500 border-2 border-green-600 text-white shadow-lg scale-102'
                  : 'bg-gradient-to-r from-red-400 to-rose-500 border-2 border-red-600 text-white shadow-lg scale-102'
                : showExplanation && idx === question.correctAnswer
                ? 'bg-gradient-to-r from-green-100 to-emerald-100 border-2 border-green-400 text-green-800'
                : 'bg-gray-50 border-2 border-gray-200 text-gray-800 hover:border-cyan-400 hover:bg-cyan-50 cursor-pointer'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                selectedAnswer === idx || (showExplanation && idx === question.correctAnswer)
                  ? 'bg-white bg-opacity-30'
                  : 'bg-gray-200'
              }`}>
                {String.fromCharCode(65 + idx)}
              </div>
              {cleanOption(option)}
            </div>
          </button>
        ))}
      </div>

      {showExplanation && selectedAnswer !== null && (
        <div className={`rounded-xl p-6 border-l-4 ${
          selectedAnswer === question.correctAnswer
            ? 'bg-green-50 border-green-500'
            : 'bg-blue-50 border-blue-500'
        }`}>
          <p className={`font-bold mb-2 ${selectedAnswer === question.correctAnswer ? 'text-green-900' : 'text-blue-900'}`}>
            {selectedAnswer === question.correctAnswer ? '✓ Correct!' : 'ℹ Explanation:'}
          </p>
          <p className={selectedAnswer === question.correctAnswer ? 'text-green-800' : 'text-blue-800'}>
            {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
}

// Screen 3: Quiz Display
function QuizScreen({ topic, questions, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(new Array(questions.length).fill(null));
  const [showExplanation, setShowExplanation] = useState(false);

  const handleAnswer = (answerIdx) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = answerIdx;
    setAnswers(newAnswers);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowExplanation(false);
    } else {
      const score = answers.filter((ans, idx) => ans === questions[idx].correctAnswer).length;
      onComplete(score);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowExplanation(answers[currentIndex - 1] !== null);
    }
  };

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const answeredCount = answers.filter(a => a !== null).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-teal-100 py-12">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-2 border-cyan-100">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">{topic} Quiz</h1>
            <div className="text-right">
              <p className="text-sm text-gray-600">Progress</p>
              <p className="text-2xl font-bold text-cyan-600">{currentIndex + 1}/{questions.length}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-teal-600 rounded-full transition-all duration-500 shadow-lg"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Stats */}
          <div className="flex justify-between mt-4 text-sm">
            <span className="text-gray-600">
              <span className="font-bold text-cyan-600">{answeredCount}</span> answered
            </span>
            <span className="text-gray-600">
              <span className="font-bold text-gray-700">{questions.length - answeredCount}</span> remaining
            </span>
          </div>
        </div>

        {/* Question */}
        <QuestionCard
          question={currentQuestion}
          selectedAnswer={answers[currentIndex]}
          onAnswerSelect={handleAnswer}
          showExplanation={showExplanation}
        />

        {/* Navigation */}
        <div className="flex justify-between items-center mt-10 gap-4">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-8 py-3 bg-white text-gray-700 rounded-xl font-semibold shadow-md disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 hover:shadow-lg transition-all duration-200 border-2 border-gray-200"
          >
            <ChevronLeft className="w-5 h-5" /> Previous
          </button>

          <div className="hidden sm:flex gap-2">
            {questions.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCurrentIndex(idx);
                  setShowExplanation(answers[idx] !== null);
                }}
                className={`w-10 h-10 rounded-lg font-bold transition-all ${
                  idx === currentIndex
                    ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-lg scale-110'
                    : answers[idx] !== null
                    ? 'bg-green-100 text-green-700 border-2 border-green-300'
                    : 'bg-gray-100 text-gray-600 border-2 border-gray-300 hover:border-cyan-300'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={answers[currentIndex] === null}
            className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-600 to-teal-600 text-white rounded-xl font-semibold shadow-md disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            {currentIndex === questions.length - 1 ? 'Finish' : 'Next'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Screen 4: Results and Feedback
function ResultsScreen({ topic, score, totalQuestions, feedback, onRestart }) {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getPerformanceData = (perc) => {
    if (perc >= 90) return { emoji: '🏆', title: 'Outstanding!', color: 'from-yellow-400 to-orange-600', textColor: 'text-yellow-700' };
    if (perc >= 80) return { emoji: '🎉', title: 'Excellent!', color: 'from-green-400 to-emerald-600', textColor: 'text-green-700' };
    if (perc >= 70) return { emoji: '👍', title: 'Great Job!', color: 'from-blue-400 to-cyan-600', textColor: 'text-blue-700' };
    if (perc >= 60) return { emoji: '💪', title: 'Good Effort!', color: 'from-cyan-400 to-teal-600', textColor: 'text-cyan-700' };
    return { emoji: '📚', title: 'Keep Learning!', color: 'from-orange-400 to-red-600', textColor: 'text-orange-700' };
  };

  const perf = getPerformanceData(percentage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-teal-100 py-12">
      <div className="max-w-3xl mx-auto px-6">
        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-10 border-2 border-cyan-100">
          {/* Emoji & Title */}
          <div className="text-center mb-10">
            <div className="text-8xl mb-4 animate-bounce">{perf.emoji}</div>
            <h1 className={`text-4xl font-bold ${perf.textColor} mb-2`}>{perf.title}</h1>
            <p className="text-gray-600 text-lg">You completed the {topic} quiz</p>
          </div>

          {/* Score Circle */}
          <div className={`bg-gradient-to-br ${perf.color} rounded-3xl p-10 mb-10 text-white text-center shadow-xl`}>
            <p className="text-lg font-semibold opacity-90 mb-2">Your Score</p>
            <div className="text-7xl font-bold mb-2">{score}/{totalQuestions}</div>
            <div className="text-3xl font-bold opacity-90">{percentage}%</div>
          </div>

          {/* Feedback */}
          <div className="bg-gradient-to-r from-cyan-50 to-teal-50 rounded-2xl p-8 mb-10 border-2 border-cyan-200">
            <p className="text-gray-700 text-lg leading-relaxed italic">
              ✨ {feedback}
            </p>
          </div>

          {/* Performance Breakdown */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200 text-center">
              <p className="text-sm text-gray-600 mb-2">Correct Answers</p>
              <p className="text-3xl font-bold text-green-600">{score}</p>
            </div>
            <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200 text-center">
              <p className="text-sm text-gray-600 mb-2">To Improve</p>
              <p className="text-3xl font-bold text-red-600">{totalQuestions - score}</p>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={onRestart}
            className="w-full px-8 py-4 bg-gradient-to-r from-cyan-600 to-teal-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3"
          >
            <RotateCcw className="w-6 h-6" /> Take Another Quiz
          </button>
        </div>
      </div>
    </div>
  );
}

// Main App Component
export default function App() {
  const [screen, setScreen] = useState('topic'); // topic, loading, quiz, results
  const [topic, setTopic] = useState('');
  const [questions, setQuestions] = useState([]);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');

  const handleSelectTopic = async (selectedTopic) => {
    setTopic(selectedTopic);
    setScreen('loading');
    setError('');

    try {
      const generatedQuestions = await aiService.generateQuestions(selectedTopic);
      setQuestions(generatedQuestions);
      setScreen('quiz');
    } catch (err) {
      setError('Failed to generate questions. Please try again.');
      setScreen('topic');
    }
  };

  const handleQuizComplete = async (finalScore) => {
    setScore(finalScore);
    setScreen('loading');

    try {
      const feedbackMessage = await aiService.generateFeedback(topic, finalScore, questions.length);
      setFeedback(feedbackMessage);
      setScreen('results');
    } catch (err) {
      setFeedback('Great effort! Keep learning and growing.');
      setScreen('results');
    }
  };

  const handleRestart = () => {
    setScreen('topic');
    setTopic('');
    setQuestions([]);
    setScore(0);
    setFeedback('');
    setError('');
  };

  const handleClose = () => {
    if (window.confirm('Are you sure you want to close the quiz?')) {
      handleRestart();
    }
  };

  if (error) {
    return (
      <>
        <Navbar onClose={handleClose} currentScreen={screen} />
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-8 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md text-center border-2 border-red-200">
            <p className="text-red-600 font-bold text-xl mb-6">⚠️ {error}</p>
            <button
              onClick={handleRestart}
              className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-semibold"
            >
              Try Again
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar onClose={handleClose} currentScreen={screen} />
      {screen === 'topic' && <TopicSelectionScreen onSelectTopic={handleSelectTopic} />}
      {screen === 'loading' && <LoadingScreen topic={topic} />}
      {screen === 'quiz' && (
        <QuizScreen topic={topic} questions={questions} onComplete={handleQuizComplete} />
      )}
      {screen === 'results' && (
        <ResultsScreen
          topic={topic}
          score={score}
          totalQuestions={questions.length}
          feedback={feedback}
          onRestart={handleRestart}
        />
      )}
    </>
  );
}
