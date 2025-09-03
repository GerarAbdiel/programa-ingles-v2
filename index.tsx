import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";

// --- VOCABULARY DATA ---
const vocabularyData = {
  "Airport and Flight": {
    icon: "✈️",
    words: [
      { en: "Airport", es: "Aeropuerto" }, { en: "Terminal", es: "Terminal" }, { en: "Check-in counter", es: "Mostrador de facturación" }, { en: "Baggage drop-off", es: "Entrega de equipaje" }, { en: "Security checkpoint", es: "Control de seguridad" }, { en: "Boarding pass", es: "Tarjeta de embarque" }, { en: "Gate", es: "Puerta de embarque" }, { en: "Departure lounge", es: "Sala de espera" }, { en: "Duty-free shop", es: "Tienda libre de impuestos" }, { en: "Customs", es: "Aduana" }, { en: "Immigration", es: "Inmigración" }, { en: "Baggage claim", es: "Recogida de equipaje" }, { en: "Connecting flight", es: "Vuelo de conexión" }, { en: "Layover", es: "Escala" }, { en: "Arrival", es: "Llegada" }, { en: "Departure", es: "Salida" }, { en: "Flight number", es: "Número de vuelo" }, { en: "To check in", es: "Registrarse" }, { en: "To board", es: "Abordar" }, { en: "To land", es: "Aterrizar" }, { en: "To take off", es: "Despegar" }, { en: "Passenger", es: "Pasajero/a" }, { en: "Pilot", es: "Piloto" }, { en: "Flight attendant", es: "Auxiliar de vuelo" }, { en: "Airplane", es: "Avión" }, { en: "Aisle", es: "Pasillo" }, { en: "Window seat", es: "Asiento de ventanilla" }, { en: "Aisle seat", es: "Asiento de pasillo" }, { en: "Seatbelt", es: "Cinturón de seguridad" },
    ],
  },
  "Describing People": {
    icon: "👤",
    words: [
      { en: "Tall", es: "Alto" }, { en: "Short", es: "Bajo" }, { en: "Slim", es: "Delgado" }, { en: "Long hair", es: "Cabello largo" }, { en: "Blonde hair", es: "Cabello rubio" }, { en: "Brown eyes", es: "Ojos marrones" }, { en: "Handsome", es: "Guapo" }, { en: "Beautiful", es: "Hermosa" }, { en: "Friendly", es: "Amigable" }, { en: "Kind", es: "Amable" }, { en: "Hardworking", es: "Trabajador" }, { en: "Funny", es: "Divertido" }, { en: "Brave", es: "Valiente" }, { en: "Lazy", es: "Flojo" }, { en: "Shy", es: "Tímido" }, { en: "Young", es: "Joven" }, { en: "Old", es: "Viejo" }, { en: "Happy", es: "Feliz" }, { en: "Sad", es: "Triste" }, { en: "Angry", es: "Enojado" },
    ],
  },
  "Restaurant": {
    icon: "🍽️",
    words: [
      { en: "Waiter", es: "Mesero" }, { en: "Waitress", es: "Mesera" }, { en: "Customer", es: "Cliente" }, { en: "Chef", es: "Chef" }, { en: "Menu", es: "Menú" }, { en: "Appetizer", es: "Entrada" }, { en: "Main course", es: "Plato principal" }, { en: "Dessert", es: "Postre" }, { en: "Beverage", es: "Bebida" }, { en: "Water", es: "Agua" }, { en: "Wine", es: "Vino" }, { en: "Beer", es: "Cerveza" }, { en: "Chicken", es: "Pollo" }, { en: "Fish", es: "Pescado" }, { en: "Meat", es: "Carne" }, { en: "Vegetables", es: "Verduras" }, { en: "I'd like to order...", es: "Me gustaría pedir..." }, { en: "The check, please", es: "La cuenta, por favor" }, { en: "It was delicious", es: "Estuvo delicioso" }, { en: "To eat", es: "Comer" }, { en: "To drink", es: "Beber" }, { en: "To pay", es: "Pagar" },
    ],
  },
  "School": {
    icon: "🏫",
    words: [
      { en: "Pencil", es: "Lápiz" }, { en: "Pen", es: "Pluma" }, { en: "Notebook", es: "Cuaderno" }, { en: "Backpack", es: "Mochila" }, { en: "Desk", es: "Escritorio" }, { en: "Book", es: "Libro" }, { en: "Paper", es: "Papel" }, { en: "Ruler", es: "Regla" }, { en: "Scissors", es: "Tijeras" }, { en: "Eraser", es: "Goma" }, { en: "Can I go to the bathroom?", es: "¿Puedo ir al baño?" }, { en: "I don’t understand", es: "No entiendo" }, { en: "What's the homework?", es: "¿Cuál es la tarea?" }, { en: "To read", es: "Leer" }, { en: "To write", es: "Escribir" }, { en: "To study", es: "Estudiar" }, { en: "To learn", es: "Aprender" }, { en: "To teach", es: "Enseñar" },
    ],
  },
  "City": {
    icon: "🏙️",
    words: [
      { en: "Street", es: "Calle" }, { en: "Park", es: "Parque" }, { en: "Museum", es: "Museo" }, { en: "Library", es: "Biblioteca" }, { en: "Cinema", es: "Cine" }, { en: "Restaurant", es: "Restaurante" }, { en: "Supermarket", es: "Supermercado" }, { en: "Hospital", es: "Hospital" }, { en: "School", es: "Escuela" }, { en: "Bank", es: "Banco" }, { en: "To walk", es: "Caminar" }, { en: "To visit", es: "Visitar" },
    ],
  },
  "Shopping": {
    icon: "🛍️",
    words: [
      { en: "Shop", es: "Tienda" }, { en: "Market", es: "Mercado" }, { en: "Price", es: "Precio" }, { en: "Discount", es: "Descuento" }, { en: "Cash", es: "Efectivo" }, { en: "Credit card", es: "Tarjeta de crédito" }, { en: "To buy", es: "Comprar" }, { en: "To pay", es: "Pagar" }, { en: "Size", es: "Talla" }, { en: "Color", es: "Color" }, { en: "Receipt", es: "Recibo" }, { en: "How much is this?", es: "¿Cuánto cuesta esto?" },
    ],
  },
  "Hotel": {
    icon: "🏨",
    words: [
      { en: "Hotel", es: "Hotel" }, { en: "Reception", es: "Recepción" }, { en: "Room", es: "Habitación" }, { en: "Reservation", es: "Reserva" }, { en: "Key", es: "Llave" }, { en: "Check-in", es: "Registro" }, { en: "Check-out", es: "Salida" }, { en: "Elevator", es: "Ascensor" }, { en: "Bed", es: "Cama" }, { en: "Bathroom", es: "Baño" }, { en: "Towel", es: "Toalla" }, { en: "Breakfast", es: "Desayuno" },
    ],
  }
};

const topics = Object.keys(vocabularyData);
const ai = process.env.API_KEY ? new GoogleGenAI({ apiKey: process.env.API_KEY }) : null;

// --- UTILITY FUNCTIONS ---
const speak = (text, rate = 1.0) => {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }
};

const normalizeText = (text) => text.trim().toLowerCase().replace(/[.,?!]/g, '');


// --- REACT COMPONENTS ---

const TopicSelector = ({ onStartQuiz, onStartReading }) => {
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [wordCount, setWordCount] = useState(10);

  const handleTopicChange = (topic) => {
    setSelectedTopics(prev =>
      prev.includes(topic) ? prev.filter(t => t !== topic) : [...prev, topic]
    );
  };

  const availableWords = useMemo(() => {
    if (selectedTopics.length === 0) return 0;
    return selectedTopics.reduce((count, topic) => {
        return count + (vocabularyData[topic]?.words.length || 0);
    }, 0);
  }, [selectedTopics]);

  useEffect(() => {
    // When the number of available words decreases below the selected count, adjust the count.
    if (availableWords > 0 && wordCount > availableWords) {
        setWordCount(availableWords);
    }
  }, [availableWords, wordCount]);

  return (
    <div className="app-container">
      <h1>Vocabulary Boost</h1>
      <h2>English & Spanish</h2>

      <div className="section">
        <h3>1. Choose your topics</h3>
        <div className="topic-grid">
          {Object.entries(vocabularyData).map(([topic, data]) => (
            <label key={topic} className="topic-label">
              <input
                type="checkbox"
                checked={selectedTopics.includes(topic)}
                onChange={() => handleTopicChange(topic)}
              />
              <div className="topic-chip">
                <span>{data.icon}</span>
                <span>{topic}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="section">
        <h3>2. How many words for the quiz?</h3>
        <div className="word-count-selector">
             <input
              type="number"
              value={wordCount}
              onChange={e => setWordCount(Math.max(1, parseInt(e.target.value) || 1))}
              min="1"
              max={availableWords > 0 ? availableWords : 1}
              disabled={availableWords === 0}
            />
            {selectedTopics.length > 0 && <span className="available-words">out of {availableWords} available</span>}
        </div>
      </div>

      <div className="section">
        <h3>3. Choose your practice mode</h3>
        <div className="button-group">
          <button className="btn btn-primary" disabled={selectedTopics.length === 0} onClick={() => onStartQuiz(selectedTopics, wordCount)}>
            🧠 Start Quiz
          </button>
          <button className="btn btn-secondary" disabled={selectedTopics.length === 0 || !ai} onClick={() => onStartReading(selectedTopics)}>
            📖 Start Reading
          </button>
        </div>
        {!ai && <p style={{textAlign: 'center', marginTop: '1rem', color: '#999', fontSize: '0.9rem'}}>Reading mode requires an API key to be set up.</p>}
      </div>
    </div>
  );
};

const Quiz = ({ topics, wordCount, onFinish }) => {
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [userAnswer, setUserAnswer] = useState('');
    const [isAnswered, setIsAnswered] = useState(false);
    const [feedback, setFeedback] = useState(null);
    const [pronunciationResult, setPronunciationResult] = useState(null);
    const [isListening, setIsListening] = useState(false);
    const [results, setResults] = useState([]);

    const recognition = useMemo(() => {
        if ('webkitSpeechRecognition' in window) {
            const reco = new (window as any).webkitSpeechRecognition();
            reco.continuous = false;
            reco.interimResults = false;
            reco.lang = 'en-US';
            return reco;
        }
        return null;
    }, []);

    useEffect(() => {
        const words = topics.flatMap(topic => vocabularyData[topic].words);
        const shuffled = words.sort(() => 0.5 - Math.random());
        setQuestions(shuffled.slice(0, wordCount));
    }, [topics, wordCount]);

    const handleCheckAnswer = () => {
        if (!currentQuestion) return;
        const isCorrect = normalizeText(userAnswer) === normalizeText(currentQuestion.en);
        setFeedback({ correct: isCorrect, correctText: currentQuestion.en });
        setIsAnswered(true);
    };

    const handleNext = () => {
        const newResult = {
            ...currentQuestion,
            userTranslation: userAnswer,
            translationCorrect: feedback?.correct,
            pronunciationCorrect: pronunciationResult?.correct,
        };
        const updatedResults = [...results, newResult];
        setResults(updatedResults);

        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setUserAnswer('');
            setIsAnswered(false);
            setFeedback(null);
            setPronunciationResult(null);
        } else {
            onFinish(updatedResults);
        }
    };
    
    const handleMicClick = () => {
        if (!recognition || !currentQuestion || isListening) return;

        setIsListening(true);
        setPronunciationResult(null);
        recognition.start();

        recognition.onresult = (event) => {
            const spokenText = event.results[0][0].transcript;
            const isCorrect = normalizeText(spokenText) === normalizeText(currentQuestion.en);
            setPronunciationResult({ text: spokenText, correct: isCorrect });
            recognition.stop();
        };
        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            setPronunciationResult({ text: `Error: ${event.error}`, correct: false });
            setIsListening(false);
        };
        recognition.onend = () => {
            setIsListening(false);
        };
    };

    if (questions.length === 0) return <div className="loading-container">Loading quiz...</div>;

    const currentQuestion = questions[currentIndex];
    const progress = ((currentIndex + 1) / questions.length) * 100;

    return (
        <div className="app-container quiz-container">
            <h2>Quiz Time!</h2>
            <div className="progress-bar"><div className="progress-bar-inner" style={{ width: `${progress}%` }}></div></div>
            <p style={{textAlign: 'center', marginBottom: '1rem', fontWeight: '500', color: '#aaa'}}>Word {currentIndex + 1} of {questions.length}</p>
            
            <div className="quiz-card">
                <p>Translate this word to English:</p>
                <p className="word">{currentQuestion.es}</p>
                <input type="text" value={userAnswer} onChange={e => setUserAnswer(e.target.value)} disabled={isAnswered} placeholder="Type your answer here..." />
                
                {!isAnswered ? (
                    <button className="btn btn-primary" onClick={handleCheckAnswer} style={{marginTop: '1.5rem'}}>Check Answer</button>
                ) : (
                    <>
                        <div className={`feedback ${feedback.correct ? 'correct' : 'incorrect'}`}>
                            {feedback.correct ? "Correct! ✅" : `Not quite. It's: ${feedback.correctText}`}
                        </div>
                        
                        <div className="pronunciation-section">
                             <p>Listen to the pronunciation:</p>
                             <div className="button-group" style={{marginBottom: '2rem'}}>
                                <button className="btn btn-secondary" onClick={() => speak(currentQuestion.en, 1.0)}>🔊 Normal</button>
                                <button className="btn btn-secondary" onClick={() => speak(currentQuestion.en, 0.5)}>🐢 Slow</button>
                            </div>

                            <p>Now, you try! Say: <strong className="word">{currentQuestion.en}</strong></p>
                            <button className={`mic-btn ${isListening ? 'listening' : ''}`} onClick={handleMicClick} disabled={!recognition}>
                                {isListening ? '...' : '🎤'}
                            </button>
                             {pronunciationResult && (
                                <>
                                    <p className="recognized-text">You said: "{pronunciationResult.text}"</p>
                                    <div className={`feedback ${pronunciationResult.correct ? 'correct' : 'incorrect'}`}>
                                        {pronunciationResult.correct ? "Perfect pronunciation!" : "Good try! Let's practice some more."}
                                    </div>
                                </>
                             )}
                        </div>

                        <button className="btn btn-primary" onClick={handleNext} style={{marginTop: '2rem'}} disabled={!pronunciationResult}>
                            {currentIndex < questions.length - 1 ? "Next Question →" : "Finish Quiz 🏁"}
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

const ReadingPractice = ({ topics, onBack }) => {
    const [passage, setPassage] = useState('');
    const [sentences, setSentences] = useState([]);
    const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
    const [sentenceCompleted, setSentenceCompleted] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const recognition = useMemo(() => {
        if ('webkitSpeechRecognition' in window) {
            const reco = new (window as any).webkitSpeechRecognition();
            reco.continuous = true;
            reco.interimResults = true;
            reco.lang = 'en-US';
            return reco;
        }
        return null;
    }, []);

    const generatePassage = useCallback(async () => {
        if (!ai) {
            setError("Gemini API not configured.");
            setIsLoading(false);
            return;
        }
        setIsLoading(true);
        setError('');
        const vocabList = topics.flatMap(topic => vocabularyData[topic].words.map(v => v.en)).slice(0, 15).join(', ');
        const prompt = `Write a simple, short story (about 80-100 words) for an A2 English learner. The story should be coherent and natural. Please incorporate some of these vocabulary words related to ${topics.join(', ')}: ${vocabList}. Do not use markdown or titles. Just the story text.`;

        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });
            setPassage(response.text);
        } catch (e) {
            console.error(e);
            setError('Failed to generate the story. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }, [topics]);

    useEffect(() => {
        generatePassage();
    }, [generatePassage]);

    useEffect(() => {
        if (passage) {
            const splitSentences = passage.match(/[^.!?]+[.!?]+/g) || [passage];
            setSentences(splitSentences.map(s => s.trim()).filter(s => s.length > 0));
            setCurrentSentenceIndex(0);
        }
    }, [passage]);

    const handleReadSentence = () => {
        if (!recognition || isListening) return;

        setSentenceCompleted(false);
        setIsListening(true);
        recognition.start();

        const targetSentence = sentences[currentSentenceIndex];
        const targetWordCount = targetSentence.split(/\s+/).length;

        recognition.onresult = (event) => {
            let fullTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                fullTranscript += event.results[i][0].transcript;
            }
            const spokenWordCount = fullTranscript.trim().split(/\s+/).filter(Boolean).length;
            
            if (spokenWordCount >= targetWordCount) {
                recognition.stop();
            }
        };

        recognition.onerror = (event) => {
            console.error("Speech recognition error:", event.error);
            setIsListening(false);
        }

        recognition.onend = () => {
            setIsListening(false);
            setSentenceCompleted(true);
        };
    };
    
    const handleNextSentence = () => {
        if (currentSentenceIndex < sentences.length - 1) {
            setCurrentSentenceIndex(prev => prev + 1);
            setSentenceCompleted(false);
        }
    };

    const isStoryFinished = currentSentenceIndex >= sentences.length - 1 && sentenceCompleted;

    return (
        <div className="app-container reading-container">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <h2>Reading Practice</h2>
                <button className="btn btn-secondary" onClick={onBack}>← Back</button>
            </div>
            
            {isLoading && (
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p>Crafting a unique story for you with Gemini...</p>
                </div>
            )}
            {error && <p className="feedback incorrect">{error}</p>}
            {!isLoading && !error && sentences.length > 0 && (
                <div>
                    <div className="reading-passage">
                       {sentences.map((sentence, index) => (
                           <span key={index} className={
                               index < currentSentenceIndex ? 'completed-sentence' :
                               index === currentSentenceIndex ? 'current-sentence' : 'upcoming-sentence'
                           }>
                               {sentence}{' '}
                           </span>
                       ))}
                    </div>
                    <div className="reading-controls">
                        {isStoryFinished ? (
                             <p className="congrats" style={{fontSize: '1.4rem'}}>✨ Story Complete! ✨</p>
                        ) : (
                            <>
                                <p style={{color: '#aaa', marginBottom: '1rem'}}>
                                    {sentenceCompleted ? "Great! Move to the next sentence." : "Click the button and read the highlighted sentence."}
                                </p>
                                {!sentenceCompleted ? (
                                    <button className="btn btn-primary" onClick={handleReadSentence} disabled={isListening}>
                                        {isListening ? 'Listening...' : '🎤 Read Sentence'}
                                    </button>
                                ) : (
                                    <button className="btn btn-primary" onClick={handleNextSentence}>
                                        Next Sentence →
                                    </button>
                                )}
                            </>
                        )}
                        {!recognition && <p>Speech recognition is not supported in your browser.</p>}
                    </div>
                </div>
            )}
        </div>
    );
};


const Results = ({ results, onRestart }) => {
    const translationScore = results.filter(r => r.translationCorrect).length;
    const pronunciationScore = results.filter(r => r.pronunciationCorrect).length;
    const total = results.length;
    const isPerfect = translationScore === total && pronunciationScore === total;

    return (
        <div className="app-container results-container">
            {isPerfect && (
                <div className="perfect-score-container">
                     {[...Array(50)].map((_, i) => (
                        <div key={i} className="confetti-piece" style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            transform: `rotate(${Math.random() * 360}deg)`
                        }}></div>
                    ))}
                    <p className="congrats">🎉 Flawless Victory! 🎉</p>
                </div>
            )}

            <h2>Quiz Results</h2>
            <div className="results-summary">
                <p>Translations: <strong>{translationScore} / {total}</strong></p>
                <p>Pronunciation: <strong>{pronunciationScore} / {total}</strong></p>
            </div>
            
            <table className="results-table">
                <thead>
                    <tr>
                        <th>Spanish Word</th>
                        <th>Correct English</th>
                        <th>Your Answer</th>
                        <th>Pronunciation</th>
                    </tr>
                </thead>
                <tbody>
                    {results.map((res, index) => (
                        <tr key={index}>
                            <td>{res.es}</td>
                            <td>{res.en}</td>
                            <td>
                                {res.translationCorrect ? (
                                    <span className="correct-answer">{res.userTranslation} ✔️</span>
                                ) : (
                                    <div>
                                        <span className="incorrect-answer">{res.userTranslation || 'N/A'}</span>
                                        <br />
                                        <span className="correct-answer">{res.en}</span>
                                    </div>
                                )}
                            </td>
                            <td>{res.pronunciationCorrect === undefined ? 'Skipped' : (res.pronunciationCorrect ? 'Good ✔️' : 'Practice ❌')}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="button-group">
                <button className="btn btn-primary" onClick={onRestart}>💪 Practice Again</button>
            </div>
        </div>
    );
};

// --- MAIN APP COMPONENT ---
const App = () => {
  const [view, setView] = useState('home'); // 'home', 'quiz', 'reading', 'results'
  const [quizSettings, setQuizSettings] = useState(null);
  const [readingSettings, setReadingSettings] = useState(null);
  const [quizResults, setQuizResults] = useState([]);

  const handleStartQuiz = (topics, wordCount) => {
    setQuizSettings({ topics, wordCount });
    setView('quiz');
  };

  const handleStartReading = (topics) => {
    setReadingSettings({ topics });
    setView('reading');
  };

  const handleFinishQuiz = (results) => {
    setQuizResults(results);
    setView('results');
  };

  const handleRestart = () => {
    setView('home');
    setQuizSettings(null);
    setReadingSettings(null);
    setQuizResults([]);
  };

  switch (view) {
    case 'quiz':
      return <Quiz {...quizSettings} onFinish={handleFinishQuiz} />;
    case 'reading':
      return <ReadingPractice {...readingSettings} onBack={handleRestart} />;
    case 'results':
      return <Results results={quizResults} onRestart={handleRestart} />;
    default:
      return <TopicSelector onStartQuiz={handleStartQuiz} onStartReading={handleStartReading} />;
  }
};

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);