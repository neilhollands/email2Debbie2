import { useState } from 'react';
import { Sparkles, Mail } from 'lucide-react';

type Screen = 'home' | 'quiz' | 'winner';

function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const questions = [
    { id: 1, text: "Are your kids sick?" },
    { id: 2, text: "Is your throat a wee bit scratchy?" },
    { id: 3, text: "Do you have tampons in your nostrils?" },
    { id: 4, text: "Do you mind if I have tampons in my nostrils?" },
    { id: 5, text: "My kid is off work in the basement covered in snot. Would you like to see a picture?" },
    { id: 6, text: "Would you prefer to go out this Friday, or next?" }
  ];

  const handleAnswer = async (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestion === questions.length - 1) {
      // Last question - send email
      await sendEmail(answer);
      setScreen('winner');
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const sendEmail = async (fridayOrNext: string) => {
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: 'YOUR_WEB3FORMS_KEY',
          to: 'neil.boxtop@outlook.com',
          subject: 'This Friday or Next? - Quiz Response',
          message: `Question 6 Response: ${fridayOrNext}\n\nAll Answers:\n${answers.map((a, i) => `Q${i + 1}: ${a}`).join('\n')}\nQ6: ${fridayOrNext}`
        })
      });
      await response.json();
    } catch (error) {
      console.error('Email send error:', error);
    }
  };

  const startQuiz = () => {
    setScreen('quiz');
    setCurrentQuestion(0);
    setAnswers([]);
  };

  if (screen === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-300 rounded-full opacity-50 animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-green-300 rounded-full opacity-40 animate-bounce"></div>
          <div className="absolute top-1/2 right-10 w-24 h-24 bg-red-300 rounded-full opacity-50 animation-delay-2000"></div>
          <div className="absolute bottom-10 left-1/4 w-36 h-36 bg-orange-300 rounded-full opacity-30 animate-pulse"></div>
        </div>

        <div className="text-center z-10 max-w-4xl">
          {/* Title */}
          <div className="mb-8 transform hover:scale-105 transition-transform duration-300">
            <h1 className="text-7xl md:text-9xl font-black text-white mb-2 drop-shadow-2xl tracking-tight">
              THIS FRIDAY
            </h1>
            <h2 className="text-6xl md:text-8xl font-black text-yellow-300 mb-2 drop-shadow-2xl tracking-tight">
              OR NEXT?
            </h2>
            <div className="flex justify-center gap-4 mt-4">
              <Sparkles className="text-yellow-300 w-12 h-12 animate-spin" style={{ animationDuration: '3s' }} />
              <Sparkles className="text-pink-300 w-16 h-16 animate-bounce" />
              <Sparkles className="text-blue-300 w-12 h-12 animate-spin" style={{ animationDuration: '3s' }} />
            </div>
          </div>

          {/* Play Button */}
          <button
            onClick={startQuiz}
            className="group relative px-16 py-8 text-4xl md:text-5xl font-black text-purple-900 bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-300 rounded-full shadow-2xl hover:shadow-yellow-400/50 transform hover:scale-110 transition-all duration-300 hover:rotate-2 animate-pulse border-8 border-yellow-500"
          >
            <span className="relative z-10 flex items-center gap-4">
              PLAY NOW
              <Sparkles className="w-10 h-10 group-hover:animate-spin" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-orange-400 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
          </button>

          <p className="mt-8 text-2xl font-bold text-white drop-shadow-lg animate-bounce">
            👇 WIN BIG PRIZES! 👇
          </p>
        </div>
      </div>
    );
  }

  if (screen === 'quiz') {
    const question = questions[currentQuestion];
    const isLastQuestion = currentQuestion === questions.length - 1;

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-3xl w-full transform hover:scale-105 transition-transform border-8 border-yellow-400">
          {/* Question Counter */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-2xl font-bold text-purple-600">Question {currentQuestion + 1} of {questions.length}</span>
              <div className="flex gap-2">
                {questions.map((_, idx) => (
                  <div
                    key={idx}
                    className={`w-4 h-4 rounded-full ${idx <= currentQuestion ? 'bg-green-500' : 'bg-gray-300'}`}
                  ></div>
                ))}
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-gradient-to-r from-green-400 to-blue-500 h-4 rounded-full transition-all duration-500"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <h2 className="text-4xl md:text-5xl font-black text-gray-800 mb-12 text-center leading-tight">
            {question.text}
          </h2>

          {/* Answer Buttons */}
          <div className="space-y-4">
            {isLastQuestion ? (
              <>
                <button
                  onClick={() => handleAnswer('This Friday')}
                  className="w-full py-6 text-3xl font-black text-white bg-gradient-to-r from-pink-500 to-red-500 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 hover:-rotate-1"
                >
                  🎉 THIS FRIDAY
                </button>
                <button
                  onClick={() => handleAnswer('Next Friday')}
                  className="w-full py-6 text-3xl font-black text-white bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 hover:rotate-1"
                >
                  🎊 NEXT FRIDAY
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleAnswer('Yes')}
                  className="w-full py-6 text-3xl font-black text-white bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 hover:-rotate-1"
                >
                  ✅ YES
                </button>
                <button
                  onClick={() => handleAnswer('No')}
                  className="w-full py-6 text-3xl font-black text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 hover:rotate-1"
                >
                  ❌ NO
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Winner screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 via-orange-400 to-pink-500 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Confetti effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-3 h-3 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full animate-bounce opacity-70"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${1 + Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>

      <div className="text-center z-10 max-w-4xl">
        <div className="bg-white rounded-3xl shadow-2xl p-12 border-8 border-yellow-400 transform hover:scale-105 transition-transform">
          {/* Winner Title */}
          <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 mb-4 animate-pulse">
            CONGRATULATIONS!
          </h1>
          <h2 className="text-5xl md:text-7xl font-black text-green-600 mb-8">
            YOU ARE A BIG WINNER!
          </h2>

          <div className="flex justify-center gap-4 mb-8">
            <Sparkles className="text-yellow-500 w-16 h-16 animate-spin" />
            <Sparkles className="text-pink-500 w-20 h-20 animate-bounce" />
            <Sparkles className="text-blue-500 w-16 h-16 animate-spin" />
          </div>

          {/* Email instructions */}
          <div className="mb-8 p-6 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl">
            <Mail className="w-12 h-12 text-purple-600 mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-800">
              Email Neil now to collect BIG PRIZE*
            </p>
            <a
              href="mailto:neil.boxtop@outlook.com"
              className="inline-block mt-4 px-8 py-4 text-xl font-black text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              neil.boxtop@outlook.com
            </a>
          </div>

          {/* Fine print */}
          <p className="text-xs text-gray-500 leading-relaxed">
            *Some restrictions may apply. Taxes and fees not included. Subject to scrutiny by the Ontario Friday Sweepstakes Society.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
