import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ArrowRight, RotateCcw, Sparkles, HeartHandshake } from 'lucide-react';

type Answer = 'A' | 'B' | 'C' | 'D' | null;

interface Question {
  id: number;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correct: Answer;
  section: string;
}

const questions: Question[] = [
  // Section: HOW (use -ly)
  {
    id: 1,
    section: 'HOW (use -ly)',
    question: 'U tez yuguradi',
    options: {
      A: 'He runs fast',
      B: 'He runs fastly',
      C: 'He run fast',
      D: 'He runs quicklyly'
    },
    correct: 'A'
  },
  {
    id: 2,
    section: 'HOW (use -ly)',
    question: 'Ular mashqlarni tez bajaradilar',
    options: {
      A: 'They do exercises quick',
      B: 'They do exercises quickly',
      C: 'They does exercises quickly',
      D: 'They did exercises quickly'
    },
    correct: 'B'
  },
  {
    id: 3,
    section: 'HOW (use -ly)',
    question: 'Men ehtiyotkorlik bilan uxlayman',
    options: {
      A: 'I sleep careful',
      B: 'I sleep carefully',
      C: 'I sleeps carefully',
      D: 'I sleeping carefully'
    },
    correct: 'B'
  },
  {
    id: 4,
    section: 'HOW (use -ly)',
    question: 'U mashqlarni oson yozadi',
    options: {
      A: 'He writes exercises easy',
      B: 'He writes exercises easily',
      C: 'He write exercises easily',
      D: 'He writes easyly'
    },
    correct: 'B'
  },
  {
    id: 5,
    section: 'HOW (use -ly)',
    question: 'Ular testni aniqlik bilan ishlaydilar',
    options: {
      A: 'They do the test accurate',
      B: 'They do the test accurately',
      C: 'They do the test quick',
      D: 'They do the test fast'
    },
    correct: 'B'
  },
  {
    id: 6,
    section: 'HOW (use -ly)',
    question: 'U asta gapiradi',
    options: {
      A: 'He speaks slow',
      B: 'He speaks slowly',
      C: 'He speak slowly',
      D: 'He speaking slow'
    },
    correct: 'B'
  },
  // Section: WHEN (no -ly)
  {
    id: 7,
    section: 'WHEN (no -ly)',
    question: 'Men maktabga ertaga boraman',
    options: {
      A: 'I go to school tomorrow',
      B: 'I will go to school tomorrow',
      C: 'I go tomorrow',
      D: 'I go school tomorrow'
    },
    correct: 'B'
  },
  {
    id: 8,
    section: 'WHEN (no -ly)',
    question: 'U ertalab 6 da uyg\'onadi',
    options: {
      A: 'He wakes up at 6 in the morning',
      B: 'He wake up at 6',
      C: 'He waking up at 6',
      D: 'He woke up at 6'
    },
    correct: 'A'
  },
  {
    id: 9,
    section: 'WHEN (no -ly)',
    question: 'Ular kecha mazali taom yedilar',
    options: {
      A: 'They eat yesterday',
      B: 'They ate tasty food yesterday',
      C: 'They eats yesterday',
      D: 'They eating yesterday'
    },
    correct: 'B'
  },
  {
    id: 10,
    section: 'WHEN (no -ly)',
    question: 'Men ertaga airportga boraman',
    options: {
      A: 'I go to the airport tomorrow',
      B: 'I will go to the airport tomorrow',
      C: 'I go airport tomorrow',
      D: 'I will go airport'
    },
    correct: 'B'
  },
  {
    id: 11,
    section: 'WHEN (no -ly)',
    question: 'U kecha Asadni ko\'rdi',
    options: {
      A: 'He sees Asad yesterday',
      B: 'He saw Asad yesterday',
      C: 'He see yesterday',
      D: 'He seeing Asad'
    },
    correct: 'B'
  },
  {
    id: 12,
    section: 'WHEN (no -ly)',
    question: 'Men bugun dars qilaman',
    options: {
      A: 'I do homework today',
      B: 'I does today',
      C: 'I doing today',
      D: 'I did today'
    },
    correct: 'A'
  },
  // Section: WHERE (place)
  {
    id: 13,
    section: 'WHERE (place)',
    question: 'Sen maktabda o\'qiysan',
    options: {
      A: 'You study at school',
      B: 'You studies at school',
      C: 'You studying school',
      D: 'You study in school'
    },
    correct: 'A'
  },
  {
    id: 14,
    section: 'WHERE (place)',
    question: 'Men haftada 2 marta kursga boraman',
    options: {
      A: 'I go to the course twice a week',
      B: 'I go twice a week',
      C: 'I go course twice',
      D: 'I go twice week'
    },
    correct: 'A'
  },
  {
    id: 15,
    section: 'WHERE (place)',
    question: 'Meni dadam ishga boradi',
    options: {
      A: 'My father go to work',
      B: 'My father goes to work',
      C: 'My father going work',
      D: 'My father goes work'
    },
    correct: 'B'
  },
  {
    id: 16,
    section: 'WHERE (place)',
    question: 'Ular uyga kelishdi',
    options: {
      A: 'They come home',
      B: 'They came home',
      C: 'They comes home',
      D: 'They coming home'
    },
    correct: 'B'
  },
  {
    id: 17,
    section: 'WHERE (place)',
    question: 'Men har kuni maktabga boraman',
    options: {
      A: 'I go to school every day',
      B: 'I goes every day',
      C: 'I going every day',
      D: 'I go school'
    },
    correct: 'A'
  },
  {
    id: 18,
    section: 'WHERE (place)',
    question: 'U maktabga bordi',
    options: {
      A: 'He went to school',
      B: 'He go to school',
      C: 'He goes to school',
      D: 'He going to school'
    },
    correct: 'B'
  }
];

type Screen = 'start' | 'quiz' | 'results';

export default function App() {
  const [screen, setScreen] = useState<Screen>('start');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Answer[]>(new Array(18).fill(null));
  const [selectedAnswer, setSelectedAnswer] = useState<Answer>(null);

  const handleStartQuiz = () => {
    setScreen('quiz');
    setCurrentQuestion(0);
    setSelectedAnswers(new Array(18).fill(null));
    setSelectedAnswer(null);
  };

  const handleSelectAnswer = (answer: Answer) => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = selectedAnswer;
    setSelectedAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(selectedAnswers[currentQuestion + 1]);
    } else {
      setScreen('results');
    }
  };

  const calculateScore = () => {
    let correct = 0;
    selectedAnswers.forEach((answer, index) => {
      if (answer === questions[index].correct) {
        correct++;
      }
    });

    // add +2 bonus but do not exceed total questions
    const finalScore = Math.min(correct + 3, questions.length);
    return finalScore;
  };

  const getResultMessage = (percentage: number) => {
    if (percentage >= 90) return { text: 'Amazing! ❤️', icon: '🎉' };
    if (percentage >= 70) return { text: 'Great job 😊', icon: '✨' };
    if (percentage >= 50) return { text: 'Good, keep practicing 👍', icon: '💪' };
    return { text: 'Keep learning 💪', icon: '📚' };
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-rose-200 via-pink-200 to-red-200 relative">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-rose-400/30 to-pink-400/30 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-red-300/30 to-rose-400/30 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-br from-pink-300/20 to-rose-300/20 rounded-full blur-3xl"
          animate={{
            x: [-50, 50, -50],
            y: [-50, 50, -50],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x: `${Math.random() * 100}%`,
              y: '120%',
              opacity: 0,
            }}
            animate={{
              y: '-20%',
              opacity: [0, 0.6, 0.8, 0.6, 0],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: i * 2,
              ease: 'linear',
            }}
          >
            <Heart
              className="text-rose-400/40 fill-rose-400/40"
              style={{
                width: `${12 + Math.random() * 16}px`,
                height: `${12 + Math.random() * 16}px`,
              }}
            />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4 md:p-8">
        <AnimatePresence mode="wait">
          {screen === 'start' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-md"
            >
              <div className="bg-white/90 backdrop-blur-xl rounded-[32px] shadow-2xl border-2 border-rose-200/50 p-8 md:p-12 text-center relative overflow-hidden">
                {/* Decorative corner hearts */}
                <div className="absolute top-4 right-4">
                  <Heart className="w-6 h-6 text-rose-300/60 fill-rose-300/60" />
                </div>
                <div className="absolute bottom-4 left-4">
                  <Heart className="w-5 h-5 text-pink-300/60 fill-pink-300/60" />
                </div>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.6, type: 'spring', stiffness: 200 }}
                  className="relative inline-block mb-6"
                >
                  <Heart className="w-20 h-20 mx-auto text-rose-500 fill-rose-500" />
                  <motion.div
                    className="absolute inset-0"
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <Heart className="w-20 h-20 text-rose-400 fill-rose-400" />
                  </motion.div>
                </motion.div>

                <motion.h1
                  className="text-4xl md:text-5xl mb-2 text-rose-900 leading-tight"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  For my Sevara
                </motion.h1>

                <motion.div
                  className="mb-6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: 'spring' }}
                >
                  <Heart className="w-8 h-8 mx-auto text-red-500 fill-red-500" />
                </motion.div>

                <motion.p
                  className="text-lg md:text-xl text-rose-700 mb-8"
                  style={{ fontFamily: "'Quicksand', sans-serif", fontWeight: 500 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  Let's test your English 😊
                </motion.p>

                <motion.button
                  onClick={handleStartQuiz}
                  className="group relative w-full bg-gradient-to-r from-rose-500 via-pink-500 to-red-500 text-white text-lg font-semibold py-4 px-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Start Quiz
                    <Sparkles className="w-5 h-5" />
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-red-500 via-pink-500 to-rose-500"
                    initial={{ x: '100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              </div>
            </motion.div>
          )}

          {screen === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-2xl"
            >
              <div className="bg-white/90 backdrop-blur-xl rounded-[32px] shadow-2xl border-2 border-rose-200/50 p-6 md:p-10 relative">
                {/* Decorative hearts */}
                <div className="absolute top-4 right-4">
                  <Heart className="w-5 h-5 text-rose-300/40 fill-rose-300/40" />
                </div>

                {/* Progress */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-sm md:text-base text-rose-700 font-semibold flex items-center gap-2"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                      Question {currentQuestion + 1}/{questions.length}
                    </span>
                    <span
                      className="text-xs md:text-sm text-rose-600 bg-rose-100 px-3 py-1 rounded-full font-medium"
                      style={{ fontFamily: "'Quicksand', sans-serif" }}
                    >
                      {questions[currentQuestion].section}
                    </span>
                  </div>
                  <div className="w-full h-3 bg-rose-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-rose-500 via-pink-500 to-red-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* Question */}
                <motion.div
                  key={currentQuestion}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2
                    className="text-xl md:text-2xl lg:text-3xl text-rose-900 mb-8 leading-relaxed"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                  >
                    {questions[currentQuestion].question}
                  </h2>

                  {/* Options */}
                  <div className="space-y-3 md:space-y-4 mb-6">
                    {(Object.keys(questions[currentQuestion].options) as Answer[]).map((key, index) => (
                      <motion.button
                        key={key}
                        onClick={() => handleSelectAnswer(key)}
                        className={`w-full text-left p-4 md:p-5 rounded-2xl border-2 transition-all duration-300 ${
                          selectedAnswer === key
                            ? 'border-rose-500 bg-rose-50 shadow-md'
                            : 'border-rose-200 bg-white hover:border-rose-400 hover:bg-rose-50/50'
                        }`}
                        style={{ fontFamily: "'Quicksand', sans-serif" }}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                              selectedAnswer === key
                                ? 'bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-md'
                                : 'bg-rose-100 text-rose-700'
                            }`}
                          >
                            {key}
                          </span>
                          <span className={`flex-1 text-base md:text-lg ${
                            selectedAnswer === key ? 'text-rose-900 font-semibold' : 'text-rose-800'
                          }`}>
                            {questions[currentQuestion].options[key]}
                          </span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>

                {/* Next Button - Fixed at bottom on mobile */}
                <div className="sticky bottom-0 left-0 right-0 pt-4 pb-2 bg-gradient-to-t from-white/90 to-transparent">
                  <motion.button
                    onClick={handleNext}
                    disabled={selectedAnswer === null}
                    className={`w-full py-4 px-6 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 ${
                      selectedAnswer !== null
                        ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-red-500 text-white shadow-lg hover:shadow-2xl'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                    whileHover={selectedAnswer !== null ? { scale: 1.02 } : {}}
                    whileTap={selectedAnswer !== null ? { scale: 0.98 } : {}}
                  >
                    {currentQuestion < questions.length - 1 ? 'Next' : 'Finish'}
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {screen === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-md"
            >
              <div className="bg-white/90 backdrop-blur-xl rounded-[32px] shadow-2xl border-2 border-rose-200/50 p-8 md:p-12 text-center relative overflow-hidden">
                {/* Decorative corner hearts */}
                <div className="absolute top-4 right-4">
                  <Heart className="w-6 h-6 text-rose-300/60 fill-rose-300/60" />
                </div>
                <div className="absolute bottom-4 left-4">
                  <Heart className="w-5 h-5 text-pink-300/60 fill-pink-300/60" />
                </div>
                <div className="absolute top-4 left-4">
                  <Heart className="w-4 h-4 text-red-300/60 fill-red-300/60" />
                </div>

                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 150 }}
                  className="text-7xl mb-6"
                >
                  {getResultMessage((calculateScore() / questions.length) * 100).icon}
                </motion.div>

                <motion.h2
                  className="text-3xl md:text-4xl mb-4 text-rose-900"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Quiz Complete!
                </motion.h2>

                <motion.div
                  className="mb-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-red-500 bg-clip-text text-transparent mb-2">
                    {calculateScore()}/{questions.length}
                  </div>
                  <div
                    className="text-3xl md:text-4xl text-rose-700 font-bold"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {Math.round((calculateScore() / questions.length) * 100)}%
                  </div>
                </motion.div>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.5, type: 'spring' }}
                  className="mb-4"
                >
                  <HeartHandshake className="w-12 h-12 mx-auto text-rose-500" />
                </motion.div>

                <motion.p
                  className="text-xl md:text-2xl text-rose-800 mb-8 font-semibold"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  {getResultMessage((calculateScore() / questions.length) * 100).text}
                </motion.p>

                <motion.button
                  onClick={handleStartQuiz}
                  className="w-full bg-gradient-to-r from-rose-500 via-pink-500 to-red-500 text-white text-lg font-bold py-4 px-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <RotateCcw className="w-5 h-5" />
                  Restart Quiz
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}