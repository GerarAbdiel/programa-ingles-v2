import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI, Type } from "@google/genai";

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
  "Pronouns": {
    icon: "🗣️",
    words: [
      { en: "I", es: "Yo" },
      { en: "You", es: "Tú / Usted / Ustedes" },
      { en: "He", es: "Él" },
      { en: "She", es: "Ella" },
      { en: "It", es: "Ello / Eso (cosa)" },
      { en: "We", es: "Nosotros / Nosotras" },
      { en: "They", es: "Ellos / Ellas" },
      { en: "Me", es: "Me / Mí" },
      { en: "Him", es: "Lo / Le (a él)" },
      { en: "Her", es: "La / Le (a ella)" },
      { en: "Us", es: "Nos" },
      { en: "Them", es: "Los / Las (a ellos/as)" },
      { en: "My", es: "Mi / Mis" },
      { en: "Your", es: "Tu / Tus / Su / Sus" },
      { en: "His", es: "Su (de él)" },
      { en: "Her", es: "Su (de ella)" },
      { en: "Its", es: "Su (de una cosa)" },
      { en: "Our", es: "Nuestro / Nuestra" },
      { en: "Their", es: "Su (de ellos/as)" },
      { en: "Mine", es: "Mío / Mía" },
      { en: "Yours", es: "Tuyo / Tuya / Suyo / Suya" },
      { en: "Hers", es: "Suyo / Suya (de ella)" },
      { en: "Ours", es: "Nuestro / Nuestra" },
      { en: "Theirs", es: "Suyo / Suya (de ellos/as)" },
      { en: "Myself", es: "Yo mismo / Mí mismo" },
      { en: "Yourself", es: "Tú mismo / Usted mismo" },
      { en: "Himself", es: "Él mismo / Sí mismo" },
      { en: "Herself", es: "Ella misma / Sí misma" },
      { en: "Itself", es: "Sí mismo (cosa)" },
      { en: "Ourselves", es: "Nosotros mismos" },
      { en: "Themselves", es: "Ellos mismos / Ellas mismas" },
    ],
  },
  "Restaurant": {
    icon: "🍽️",
    words: [
      { en: "Waiter", es: "Mesero" }, { en: "Waitress", es: "Mesera" }, { en: "Customer", es: "Cliente" }, { en: "Chef", es: "Chef" }, { en: "Menu", es: "Menú" }, { en: "Appetizer", es: "Entrada" }, { en: "Main course", es: "Plato principal" }, { en: "Dessert", es: "Postre" }, { en: "Beverage", es: "Bebida" }, { en: "Water", es: "Agua" }, { en: "Wine", es: "Vino" }, { en: "Beer", es: "Cerveza" }, { en: "Chicken", es: "Pollo" }, { en: "Fish", es: "Pescado" }, { en: "Meat", es: "Carne" }, { en: "Vegetables", es: "Verduras" }, { en: "I'd like to order...", es: "Me gustaría pedir..." }, { en: "The check, please", es: "La cuenta, por favor" }, { en: "It was delicious", es: "Estuvo delicioso" }, { en: "To eat", es: "Comer" }, { en: "To drink", es: "Beber" }, { en: "To pay", es: "Pagar" },
    ],
  },
  "Reading Rules": {
    icon: "📜",
    words: [
      { en: "And", es: "Y" }, { en: "But", es: "Pero" }, { en: "Because", es: "Porque" }, { en: "So", es: "Así que" },
      { en: "Period", es: "Punto" }, { en: "Comma", es: "Coma" }, { en: "Question Mark", es: "Signo de interrogación" },
      { en: "Capital Letter", es: "Mayúscula" }, { en: "The", es: "El/La" }, { en: "A / An", es: "Un/Una" },
    ]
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


const readingRulesData = [
    // Punctuation
    { category: "Puntuación", title: "Period (.)", en: "Period", es: "Punto", explanation: "Se usa al final de una oración para indicar que ha terminado. Marca una pausa larga.", example: { sentence: "The dog is sleeping.", highlights: ["sleeping."] } },
    { category: "Puntuación", title: "Comma (,)", en: "Comma", es: "Coma", explanation: "Se usa para separar elementos en una lista o para hacer una pausa breve en una oración.", example: { sentence: "I like cats, dogs, and birds.", highlights: ["cats,", "dogs,"] } },
    { category: "Puntuación", title: "Question Mark (?)", en: "Question Mark", es: "Signo de Interrogación", explanation: "Se usa al final de una oración para indicar que es una pregunta.", example: { sentence: "Are you hungry?", highlights: ["hungry?"] } },
    { category: "Puntuación", title: "Exclamation Mark (!)", en: "Exclamation Mark", es: "Signo de Exclamación", explanation: "Se usa para expresar una emoción fuerte como sorpresa, alegría o enojo.", example: { sentence: "Wow, that is beautiful!", highlights: ["beautiful!"] } },

    // Capitalization
    { category: "Mayúsculas", title: "Start of a Sentence", en: "Start of a Sentence", es: "Inicio de una Oración", explanation: "La primera letra de la primera palabra de una oración siempre es mayúscula.", example: { sentence: "My house is big.", highlights: ["My"] } },
    { category: "Mayúsculas", title: "Proper Nouns", en: "Proper Nouns", es: "Nombres Propios", explanation: "Se usan para nombres de personas, lugares, días de la semana y meses.", example: { sentence: "I will visit Paris on Monday.", highlights: ["I", "Paris", "Monday."] } },

    // Sentence Structure
    { category: "Estructura de la Oración", title: "Basic Structure", en: "Basic Structure", es: "Estructura Básica", explanation: "La estructura más común en inglés es Sujeto + Verbo + Objeto.", example: { sentence: "She (S) reads (V) a book (O).", highlights: ["She", "reads", "a book"] } },

    // Articles
    { category: "Artículos", title: "The", en: "The", es: "El / La (definido)", explanation: "Se usa para hablar de algo o alguien específico que el oyente ya conoce.", example: { sentence: "The sun is very bright today.", highlights: ["The"] } },
    { category: "Artículos", title: "A / An", en: "A / An", es: "Un / Una (indefinido)", explanation: "Se usa para hablar de algo no específico. 'An' se usa antes de un sonido de vocal.", example: { sentence: "I want to buy a car and an apple.", highlights: ["a", "an"] } },
    
    // Conjunctions
    { category: "Conjunciones (Nexos)", title: "And", en: "And", es: "Y", explanation: "Se usa para conectar o añadir palabras, frases o cláusulas.", example: { sentence: "I like to read books and watch movies.", highlights: ["and"] } },
    { category: "Conjunciones (Nexos)", title: "Or", en: "Or", es: "O", explanation: "Se usa para presentar una alternativa o una elección entre dos o más cosas.", example: { sentence: "Do you want tea or coffee?", highlights: ["or"] } },
    { category: "Conjunciones (Nexos)", title: "But", en: "But", es: "Pero", explanation: "Se usa para mostrar un contraste u oposición entre dos ideas.", example: { sentence: "I want to go, but I have to study.", highlights: ["but"] } },
    { category: "Conjunciones (Nexos)", title: "So", en: "So", es: "Así que", explanation: "Indica una consecuencia o resultado de algo mencionado anteriormente.", example: { sentence: "It was raining, so I took an umbrella.", highlights: ["so"] } },
    { category: "Conjunciones (Nexos)", title: "Because", en: "Because", es: "Porque", explanation: "Se usa para dar una razón o causa de algo.", example: { sentence: "She was happy because she passed the exam.", highlights: ["because"] } },

    // Verb Tenses
    { category: "Tiempos Verbales (Verb Tenses)", title: "Simple Present", en: "Simple Present", es: "Presente Simple", explanation: "Se usa para hablar de hábitos, rutinas, hechos generales y verdades universales. Para 'he', 'she', 'it', se añade una '-s' al verbo.", example: { sentence: "She works in an office every day.", highlights: ["works"] } },
    { category: "Tiempos Verbales (Verb Tenses)", title: "Present Continuous", en: "Present Continuous", es: "Presente Continuo", explanation: "Se usa para describir una acción que está sucediendo en este preciso momento. Se forma con el verbo 'to be' (am/is/are) + verbo con '-ing'.", example: { sentence: "I am learning English right now.", highlights: ["am learning"] } },
    { category: "Tiempos Verbales (Verb Tenses)", title: "Simple Past", en: "Simple Past", es: "Pasado Simple", explanation: "Se usa para hablar de acciones que comenzaron y terminaron en el pasado. Los verbos regulares terminan en '-ed'.", example: { sentence: "They visited the museum last week.", highlights: ["visited"] } },
    { category: "Tiempos Verbales (Verb Tenses)", title: "Past Continuous", en: "Past Continuous", es: "Pasado Continuo", explanation: "Describe una acción que estaba en progreso en un momento específico del pasado. Se forma con 'was/were' + verbo con '-ing'.", example: { sentence: "He was sleeping when the phone rang.", highlights: ["was sleeping"] } },
    { category: "Tiempos Verbales (Verb Tenses)", title: "Simple Future (will)", en: "Simple Future (will)", es: "Futuro Simple (will)", explanation: "Se usa para decisiones espontáneas, predicciones o promesas sobre el futuro. Se forma con 'will' + verbo.", example: { sentence: "I will help you with your homework.", highlights: ["will help"] } },
    { category: "Tiempos Verbales (Verb Tenses)", title: "Future (going to)", en: "Future (going to)", es: "Futuro (going to)", explanation: "Se usa para hablar de planes o intenciones que ya se han decidido para el futuro. Se forma con 'to be' + 'going to' + verbo.", example: { sentence: "We are going to watch a movie tonight.", highlights: ["are going to watch"] } }
];


const topics = Object.keys(vocabularyData);
const ai = process.env.API_KEY ? new GoogleGenAI({ apiKey: process.env.API_KEY }) : null;

// --- UTILITY FUNCTIONS ---
const speak = (text, rate = 1.0, lang = 'en-US') => {
  if ('speechSynthesis' in window) {
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;

    const voices = synth.getVoices();
    const desiredVoice = voices.find(voice => voice.lang === lang && voice.default) || voices.find(voice => voice.lang === lang);
    
    if (desiredVoice) {
      utterance.voice = desiredVoice;
    }

    synth.cancel();
    setTimeout(() => {
        synth.speak(utterance);
    }, 50);
  }
};

const normalizeText = (text) => text.trim().toLowerCase().replace(/[.,?!]/g, '');

const normalizeSpokenText = (text) => {
    // Start with the basic normalization
    let normalized = normalizeText(text);

    // Define punctuation words to remove. The user mentioned 'slash'.
    const punctuationWords = [
        'period', 'comma', 'question mark', 
        'exclamation mark', 'exclamation point', 'slash'
    ];
    
    // Create a regex to find these words as whole words
    const regex = new RegExp(`\\b(${punctuationWords.join('|')})\\b`, 'g');
    
    // Replace them with an empty string
    normalized = normalized.replace(regex, '');
    
    // Clean up extra spaces that might result from replacement
    normalized = normalized.replace(/\s+/g, ' ').trim();
    
    return normalized;
};

const levenshteinDistance = (a, b) => {
  const matrix = Array(b.length + 1).fill(null).map(() => Array(a.length + 1).fill(null));
  for (let i = 0; i <= a.length; i += 1) {
    matrix[0][i] = i;
  }
  for (let j = 0; j <= b.length; j += 1) {
    matrix[j][0] = j;
  }
  for (let j = 1; j <= b.length; j += 1) {
    for (let i = 1; i <= a.length; i += 1) {
      const indicator = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[j][i] = Math.min(
        matrix[j][i - 1] + 1,
        matrix[j - 1][i] + 1,
        matrix[j - 1][i - 1] + indicator,
      );
    }
  }
  return matrix[b.length][a.length];
};

const isPronunciationCorrect = (spokenText, targetText) => {
    const normalizedSpoken = normalizeSpokenText(spokenText);
    const normalizedTarget = normalizeText(targetText);

    if (normalizedSpoken === normalizedTarget) {
        return true;
    }

    if (normalizedTarget.length <= 4) {
        return false;
    }

    const distance = levenshteinDistance(normalizedSpoken, normalizedTarget);
    const threshold = Math.floor(normalizedTarget.length / 5); 
    return distance <= threshold;
};

const isSentencePronunciationCorrect = (spokenSentence, targetSentence) => {
    const normalizedSpoken = normalizeSpokenText(spokenSentence);
    const normalizedTarget = normalizeText(targetSentence);

    if (normalizedSpoken === normalizedTarget) {
        return true;
    }

    const distance = levenshteinDistance(normalizedSpoken, normalizedTarget);
    const threshold = Math.ceil(normalizedTarget.length * 0.25); 
    
    return distance <= threshold;
};


// --- REACT COMPONENTS ---

const TopicSelector = ({ onStartQuiz, onStartReading, onStartStudy }) => {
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
          {Object.entries(vocabularyData).map(([topic, data], index) => (
            <label key={topic} className="topic-label" style={{ animationDelay: `${index * 50}ms` }}>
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
          <button className="btn btn-secondary" disabled={selectedTopics.length === 0} onClick={() => onStartStudy(selectedTopics)}>
            📚 Study Mode
          </button>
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

const Study = ({ topics, onBack }) => {
    const words = useMemo(() => {
        return topics.flatMap(topic => vocabularyData[topic].words);
    }, [topics]);

    return (
        <div className="app-container study-container">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem'}}>
                <h2>Study Mode</h2>
                <button className="btn btn-secondary" onClick={onBack}>← Back</button>
            </div>
            <p style={{textAlign: 'center', color: '#ccc', marginBottom: '2rem'}}>Review the words and click the speaker icon to hear the pronunciation.</p>
            <div className="study-grid">
                {words.map((word, index) => (
                    <div key={index} className="study-card" style={{ animationDelay: `${index * 30}ms` }}>
                        <div className="study-card-text">
                            <h3>{word.en}</h3>
                            <p>{word.es}</p>
                        </div>
                        <button className="speak-btn" onClick={() => speak(word.en)}>🔊</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

const StudyReadingRules = ({ onBack }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const currentRule = readingRulesData[currentIndex];

    const handleNext = () => {
        setCurrentIndex(prev => (prev + 1) % readingRulesData.length);
    };

    const handlePrev = () => {
        setCurrentIndex(prev => (prev - 1 + readingRulesData.length) % readingRulesData.length);
    };

    const renderExampleSentence = (example) => {
        if (!example || !example.sentence || !example.highlights) return example.sentence;
        
        // Escape special characters for regex
        const escapedHighlights = example.highlights.map(h => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
        const regex = new RegExp(`(${escapedHighlights.join('|')})`, 'g');
        const parts = example.sentence.split(regex);
        
        return parts.map((part, index) => {
            if (example.highlights.includes(part)) {
                return <span key={index} className="highlight-word">{part}</span>;
            }
            return part;
        });
    };
    
    return (
        <div className="app-container study-rules-container">
             <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem'}}>
                <h2>Study Reading Rules</h2>
                <button className="btn btn-secondary" onClick={onBack}>← Back</button>
            </div>
            <div className="rule-card" key={currentIndex}>
                <div className="rule-header">
                    <span className="rule-category">{currentRule.category}</span>
                    <h3 className="rule-title">{currentRule.title}</h3>
                    <span className="rule-translation">({currentRule.es})</span>
                </div>
                <p className="rule-explanation">{currentRule.explanation}</p>
                <div className="example-sentence">
                    <p>
                      {renderExampleSentence(currentRule.example)}
                    </p>
                    <button className="speak-btn" onClick={() => speak(currentRule.example.sentence, 1.0, 'en-US')}>🔊</button>
                </div>
            </div>
            <div className="button-group" style={{marginTop: '2rem'}}>
                <button className="btn btn-secondary" onClick={handlePrev}>← Previous</button>
                <button className="btn btn-primary" onClick={handleNext}>Next →</button>
            </div>
        </div>
    )
}


const Quiz = ({ topics, wordCount, onFinish }) => {
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [userAnswer, setUserAnswer] = useState('');
    const [isAnswered, setIsAnswered] = useState(false);
    const [feedback, setFeedback] = useState(null);
    const [pronunciationResult, setPronunciationResult] = useState(null);
    const [isListening, setIsListening] = useState(false);
    const [liveTranscript, setLiveTranscript] = useState('');
    const [results, setResults] = useState([]);

    const recognitionRef = useRef(null);
    const stateRef = useRef({ isListening, currentQuestion: null });
    const stopTimerRef = useRef(null);
    
    const currentQuestion = useMemo(() => questions[currentIndex], [questions, currentIndex]);

    useEffect(() => {
        stateRef.current = { isListening, currentQuestion };
    });

    useEffect(() => {
        const words = topics.flatMap(topic => vocabularyData[topic].words);
        const shuffled = words.sort(() => 0.5 - Math.random());
        setQuestions(shuffled.slice(0, wordCount));
    }, [topics, wordCount]);

    useEffect(() => {
        if (!('webkitSpeechRecognition' in window)) return;

        const reco = new (window as any).webkitSpeechRecognition();
        reco.continuous = true;
        reco.interimResults = true;
        reco.lang = 'en-US';
        recognitionRef.current = reco;

        reco.onresult = (event) => {
            if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
            
            let interimTranscript = '';
            let finalTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }
            const currentTranscript = (finalTranscript + interimTranscript).trim();
            setLiveTranscript(currentTranscript);

            if (currentTranscript) {
                stopTimerRef.current = setTimeout(() => {
                    if (recognitionRef.current) recognitionRef.current.stop();
                }, 3000);
            }
        };

        reco.onend = () => {
            const { currentQuestion: cq, isListening: wasListening } = stateRef.current;
            if (!cq) return;

            setLiveTranscript(prev => {
                const finalSpokenText = prev.trim();
                if (finalSpokenText && wasListening) {
                    const isCorrect = isSentencePronunciationCorrect(finalSpokenText, cq.en);
                    setPronunciationResult({ text: finalSpokenText, correct: isCorrect });
                } else if (wasListening) {
                    setPronunciationResult({ text: 'No speech detected.', correct: false });
                }
                return '';
            });
            setIsListening(false);
        };

        reco.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            setPronunciationResult({ text: `Error: ${event.error}`, correct: false });
            setIsListening(false);
        };
        
        reco.onstart = () => {
            if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
        };

        return () => {
            if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
            reco.stop();
        };
    }, []);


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
            setLiveTranscript('');
        } else {
            onFinish(updatedResults);
        }
    };
    
    const handleMicClick = () => {
        const reco = recognitionRef.current;
        if (!reco || isListening) return;

        if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
        
        setPronunciationResult(null);
        setLiveTranscript('');
        
        reco.start();
        setIsListening(true);
    };

    const renderPronunciationFeedback = () => {
        if (!currentQuestion) return null;

        const targetWords = currentQuestion.en.split(/(\s+)/);
        const transcriptToAnalyze = pronunciationResult?.text ?? liveTranscript;
        const hasFinalAttempt = !!pronunciationResult;
        const spokenWords = normalizeText(transcriptToAnalyze).split(/\s+/).filter(w => w);
        let wordIndex = 0;

        return targetWords.map((word, index) => {
            if (word.trim() === '') return <span key={index}>{word}</span>;
            
            let className = 'word-pending';
            if (transcriptToAnalyze) {
                if (hasFinalAttempt) {
                    className = isPronunciationCorrect(spokenWords[wordIndex] || '', word) ? 'word-spoken-correct' : 'word-incorrect';
                } else {
                    if (wordIndex < spokenWords.length) className = 'word-spoken-live';
                }
            }
            wordIndex++;
            return <span key={index} className={className}>{word}</span>;
        });
    };

    if (questions.length === 0) return <div className="loading-container">Loading quiz...</div>;

    const progress = ((currentIndex + 1) / questions.length) * 100;

    return (
        <div className="app-container quiz-container">
            <h2>Quiz Time!</h2>
            <div className="progress-bar"><div className="progress-bar-inner" style={{ width: `${progress}%` }}></div></div>
            <p style={{textAlign: 'center', marginBottom: '1rem', fontWeight: '500', color: '#aaa'}}>Word {currentIndex + 1} of {questions.length}</p>
            
            <div className="quiz-card" key={currentIndex}>
                <p>Translate this word to English:</p>
                <p className="word">{currentQuestion.es}</p>
                <input type="text" value={userAnswer} onChange={e => setUserAnswer(e.target.value)} disabled={isAnswered} placeholder="Type your answer here..." />
                
                {!isAnswered ? (
                    <button className="btn btn-primary" onClick={handleCheckAnswer} style={{marginTop: '1.5rem'}}>Check Answer</button>
                ) : (
                    <>
                        <div className={`feedback ${feedback.correct ? 'correct' : 'incorrect'}`}>
                            {feedback.correct ? "Correct! ✅ Now, let's check your pronunciation." : `Not quite. The correct answer is: ${feedback.correctText}. Now, let's practice the pronunciation.`}
                        </div>
                        
                        <div className="pronunciation-section">
                            <p>Listen to the pronunciation:</p>
                            <div className="button-group" style={{marginBottom: '1rem'}}>
                                <button className="btn btn-secondary" onClick={() => speak(currentQuestion.en, 1.0)} disabled={isListening}>🔊 Normal</button>
                                <button className="btn btn-secondary" onClick={() => speak(currentQuestion.en, 0.5)} disabled={isListening}>🐢 Slow</button>
                            </div>

                            <p>Now, you try! Say the phrase below:</p>
                            <div className="reading-passage quiz-pronunciation-feedback">
                                <span className="current-sentence">{renderPronunciationFeedback()}</span>
                            </div>

                            <button className={`mic-btn ${isListening ? 'listening' : ''}`} onClick={handleMicClick} disabled={!recognitionRef.current}>
                                {isListening ? '...' : '🎤'}
                            </button>

                            <p className="recognized-text">
                                {isListening ? liveTranscript : (pronunciationResult?.text ? `You said: "${pronunciationResult.text}"` : 'Click the mic to start')}
                            </p>

                            {pronunciationResult && !isListening && (
                                <div className={`feedback ${pronunciationResult.correct ? 'correct' : 'incorrect'}`}>
                                    {pronunciationResult.correct ? "Good pronunciation!" : "That's close. This will be marked for review."}
                                </div>
                            )}
                        </div>

                        <button 
                            className="btn btn-primary" 
                            onClick={handleNext} 
                            style={{marginTop: '2rem'}}
                            disabled={!pronunciationResult}
                        >
                            {currentIndex < questions.length - 1 ? "Next Question →" : "Finish Quiz 🏁"}
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

type PracticeStep = 'read_english' | 'write_spanish' | 'speak_spanish';

const ReadingPractice = ({ topics, onBack, onFinish }) => {
    // Overall component state
    const [phase, setPhase] = useState('generating'); // generating, reading, correction, finished, error
    const [sentences, setSentences] = useState<{en: string, es: string}[]>([]);
    const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
    const [practiceStep, setPracticeStep] = useState<PracticeStep>('read_english');

    // Speech recognition state
    const [isListening, setIsListening] = useState(false);
    const [liveTranscript, setLiveTranscript] = useState('');
    const recognitionRef = useRef(null);
    const currentRecognitionLang = useRef('en-US');
    const stopTimerRef = useRef(null);
    
    // State for each practice step
    const [englishPronunciationResult, setEnglishPronunciationResult] = useState(null);
    const [spanishTranslationInput, setSpanishTranslationInput] = useState('');
    const [translationFeedback, setTranslationFeedback] = useState(null);
    const [spanishPronunciationResult, setSpanishPronunciationResult] = useState(null);

    // State for final correction phase
    const [englishMistakes, setEnglishMistakes] = useState([]);
    const [currentMistakeIndex, setCurrentMistakeIndex] = useState(0);
    
    const currentSentence = useMemo(() => sentences[currentSentenceIndex], [sentences, currentSentenceIndex]);

    const stateRef = useRef({ isListening, currentSentence, practiceStep, currentRecognitionLang: currentRecognitionLang.current });
    useEffect(() => {
        stateRef.current = { isListening, currentSentence, practiceStep, currentRecognitionLang: currentRecognitionLang.current };
    });

    useEffect(() => {
        const generateStory = async () => {
            if (!ai) {
                 setPhase('error');
                 return;
            };
            const words = topics.flatMap(topic => vocabularyData[topic].words.map(w => w.en)).sort(() => 0.5 - Math.random()).slice(0, 15);
            const prompt = `Create a very short, simple story for an A1 English learner, 3 to 5 sentences long, using these words: ${words.join(', ')}. Provide a sentence-by-sentence Spanish translation.`;

            try {
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt,
                    config: {
                        responseMimeType: 'application/json',
                        responseSchema: {
                            type: Type.OBJECT,
                            properties: {
                                story: {
                                    type: Type.ARRAY,
                                    items: {
                                        type: Type.OBJECT,
                                        properties: {
                                            en: { type: Type.STRING, description: "The sentence in English." },
                                            es: { type: Type.STRING, description: "The sentence in Spanish." }
                                        },
                                        required: ["en", "es"]
                                    }
                                }
                            }
                        }
                    }
                });
                const jsonText = response.text.trim();
                const storyData = JSON.parse(jsonText);
                if (storyData.story && storyData.story.length > 0) {
                    setSentences(storyData.story);
                    setPhase('reading');
                } else {
                    setPhase('error');
                }
            } catch (error) {
                console.error("Error generating story:", error);
                setPhase('error');
            }
        };
        generateStory();
    }, [topics]);

    useEffect(() => {
        if (!('webkitSpeechRecognition' in window)) return;

        const reco = new (window as any).webkitSpeechRecognition();
        reco.continuous = true;
        reco.interimResults = true;
        recognitionRef.current = reco;

        reco.onresult = (event) => {
            if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
            let interimTranscript = '', finalTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) finalTranscript += event.results[i][0].transcript;
                else interimTranscript += event.results[i][0].transcript;
            }
            const currentTranscript = (finalTranscript + interimTranscript).trim();
            setLiveTranscript(currentTranscript);
            if (currentTranscript) {
                stopTimerRef.current = setTimeout(() => {
                    if (recognitionRef.current) recognitionRef.current.stop();
                }, 3000);
            }
        };

        reco.onend = () => {
            const { currentSentence: cs, isListening: wasListening, currentRecognitionLang: lang } = stateRef.current;
            if (!cs && phase !== 'correction') return;

            setLiveTranscript(prev => {
                const finalSpokenText = prev.trim();
                if (finalSpokenText && wasListening) {
                    const targetText = lang === 'en-US' 
                        ? (phase === 'correction' ? englishMistakes[currentMistakeIndex].sentence.en : cs.en)
                        : cs.es;
                    const isCorrect = isSentencePronunciationCorrect(finalSpokenText, targetText);
                    const result = { text: finalSpokenText, correct: isCorrect };

                    if (lang === 'en-US') setEnglishPronunciationResult(result);
                    else setSpanishPronunciationResult(result);

                } else if (wasListening) {
                    const result = { text: 'No speech detected.', correct: false };
                    if (lang === 'en-US') setEnglishPronunciationResult(result);
                    else setSpanishPronunciationResult(result);
                }
                return '';
            });
            setIsListening(false);
        };

        reco.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            const errorResult = { text: `Error: ${event.error}`, correct: false };
            const { currentRecognitionLang: lang } = stateRef.current;
            if (lang === 'en-US') setEnglishPronunciationResult(errorResult);
            else setSpanishPronunciationResult(errorResult);
            setIsListening(false);
        };
        
        reco.onstart = () => { if (stopTimerRef.current) clearTimeout(stopTimerRef.current); };

        return () => {
            if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
            if (recognitionRef.current) recognitionRef.current.stop();
        };
    }, [phase, englishMistakes, currentMistakeIndex]);

    const handleMicClick = (lang) => {
        const reco = recognitionRef.current;
        if (!reco || isListening) return;
        if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
        
        if (lang === 'en-US') setEnglishPronunciationResult(null);
        else setSpanishPronunciationResult(null);
        setLiveTranscript('');
        
        currentRecognitionLang.current = lang;
        reco.lang = lang;
        reco.start();
        setIsListening(true);
    };

    const handleCheckTranslation = () => {
        if (!currentSentence) return;
        const isCorrect = isSentencePronunciationCorrect(spanishTranslationInput, currentSentence.es);
        setTranslationFeedback({ correct: isCorrect, correctText: currentSentence.es });
    };

    const handleNextStep = () => {
        if (practiceStep === 'read_english') {
            if (englishPronunciationResult && !englishPronunciationResult.correct) {
                setEnglishMistakes(prev => [...prev, { sentence: currentSentence, attempt: englishPronunciationResult.text }]);
            }
            setPracticeStep('write_spanish');
        } else if (practiceStep === 'write_spanish') {
            setPracticeStep('speak_spanish');
        } else if (practiceStep === 'speak_spanish') {
            if (currentSentenceIndex < sentences.length - 1) {
                setCurrentSentenceIndex(currentSentenceIndex + 1);
                setPracticeStep('read_english');
                setEnglishPronunciationResult(null);
                setSpanishTranslationInput('');
                setTranslationFeedback(null);
                setSpanishPronunciationResult(null);
                setLiveTranscript('');
            } else {
                if (englishMistakes.length > 0) {
                    setPhase('correction');
                    setEnglishPronunciationResult(null); 
                    setLiveTranscript('');
                } else {
                    setPhase('finished');
                }
            }
        }
    };

     const handleNextMistake = () => {
        if (currentMistakeIndex < englishMistakes.length - 1) {
            setCurrentMistakeIndex(currentMistakeIndex + 1);
            setEnglishPronunciationResult(null);
            setLiveTranscript('');
        } else {
            setPhase('finished');
        }
    };
    
    const renderPronunciationFeedback = (targetSentence, pronunciationResult, currentLiveTranscript) => {
        if (!targetSentence) return null;
        const targetWords = targetSentence.split(/(\s+)/);
        const transcriptToAnalyze = pronunciationResult?.text ?? currentLiveTranscript;
        const hasFinalAttempt = !!pronunciationResult;
        const spokenWords = normalizeText(transcriptToAnalyze).split(/\s+/).filter(w => w);
        let wordIndex = 0;

        return targetWords.map((word, index) => {
            if (word.trim() === '') return <span key={index}>{word}</span>;
            let className = 'word-pending';
            if (transcriptToAnalyze) {
                if (hasFinalAttempt) {
                    className = isPronunciationCorrect(spokenWords[wordIndex] || '', word) ? 'word-spoken-correct' : 'word-incorrect';
                } else {
                    if (wordIndex < spokenWords.length) className = 'word-spoken-live';
                }
            }
            wordIndex++;
            return <span key={index} className={className}>{word}</span>;
        });
    };

    if (phase === 'generating') return <div className="app-container loading-container"><div className="spinner"></div><p>AI is writing a story for you...</p></div>;
    if (phase === 'error') return <div className="app-container"><h2>Error</h2><p>Sorry, the AI couldn't generate a story right now. Please try again later.</p><button className="btn btn-secondary" onClick={onBack}>Back to Menu</button></div>;
    if (phase === 'finished') return <div className="app-container"><h2>Practice Complete!</h2><p style={{textAlign: 'center', margin: '2rem 0', fontSize: '1.2rem'}}>Great job reading the story!</p><div className="button-group"><button className="btn btn-primary" onClick={onFinish}>Finish</button></div></div>;
    if (phase === 'correction') {
        const mistake = englishMistakes[currentMistakeIndex];
        return (
            <div className="app-container reading-container correction-container">
                <h2>Let's Practice!</h2>
                <p style={{textAlign: 'center', marginBottom: '1.5rem', fontWeight: '500', color: '#aaa'}}>Correcting mistake {currentMistakeIndex + 1} of {englishMistakes.length}</p>
                <div className="mistake-card">
                    <p><strong>The sentence was:</strong></p>
                    <p className="original-sentence">{mistake.sentence.en}</p>
                    <p style={{marginTop: '1rem'}}><strong>Your previous attempt:</strong></p>
                    <p className="user-attempt">"{mistake.attempt}"</p>
                </div>
                <div className="practice-step">
                    <h3>Try reading it again:</h3>
                    <div className="reading-passage quiz-pronunciation-feedback">
                        {renderPronunciationFeedback(mistake.sentence.en, englishPronunciationResult, liveTranscript)}
                    </div>
                    <div className="reading-controls">
                        <button className={`mic-btn ${isListening ? 'listening' : ''}`} onClick={() => handleMicClick('en-US')} disabled={!recognitionRef.current}><span role="img" aria-label="Microphone">{isListening ? '...' : '🎤'}</span></button>
                        <p className="recognized-text">{isListening ? liveTranscript : (englishPronunciationResult?.text ? `You said: "${englishPronunciationResult.text}"` : 'Click the mic to practice')}</p>
                        {englishPronunciationResult && !isListening && (<div className={`feedback ${englishPronunciationResult.correct ? 'correct' : 'incorrect'}`}>{englishPronunciationResult.correct ? "Much better!" : "Keep practicing!"}</div>)}
                    </div>
                </div>
                <div className="button-group" style={{marginTop: '2rem'}}>
                    <button className="btn btn-secondary" onClick={() => speak(mistake.sentence.en, 1.0, 'en-US')} disabled={isListening}>Hear it 🔊</button>
                    <button className="btn btn-primary" onClick={handleNextMistake} disabled={!englishPronunciationResult}>
                        {currentMistakeIndex < englishMistakes.length - 1 ? "Next Mistake →" : "Finish Practice 🏁"}
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="app-container reading-container">
            <h2>Reading Practice</h2>
            <div className="progress-bar"><div className="progress-bar-inner" style={{ width: `${((currentSentenceIndex + 1) / sentences.length) * 100}%` }}></div></div>
             <p style={{textAlign: 'center', marginBottom: '1.5rem', fontWeight: '500', color: '#aaa'}}>Sentence {currentSentenceIndex + 1} of {sentences.length}</p>

            <div className="reading-passage" style={{marginBottom: '2rem', textAlign: 'center'}}>
                <p style={{fontSize: '0.9rem', color: '#ccc', marginBottom: '0.5rem'}}>English Sentence:</p>
                <span className="current-sentence" style={{fontSize: '1.4rem'}}>{currentSentence.en}</span>
            </div>
            
            {practiceStep === 'read_english' && (
                <div className="practice-step" key="step1">
                    <h3>Step 1: Read the sentence aloud</h3>
                    <div className="reading-passage quiz-pronunciation-feedback">
                        {renderPronunciationFeedback(currentSentence.en, englishPronunciationResult, liveTranscript)}
                    </div>
                    <div className="reading-controls">
                        <button className={`mic-btn ${isListening ? 'listening' : ''}`} onClick={() => handleMicClick('en-US')} disabled={!recognitionRef.current}><span role="img" aria-label="Microphone">{isListening ? '...' : '🎤'}</span></button>
                        <p className="recognized-text">{isListening ? liveTranscript : (englishPronunciationResult?.text ? `You said: "${englishPronunciationResult.text}"` : 'Click the mic to practice')}</p>
                        {englishPronunciationResult && !isListening && (<div className={`feedback ${englishPronunciationResult.correct ? 'correct' : 'incorrect'}`}>{englishPronunciationResult.correct ? "Good pronunciation!" : "Good effort! Let's move on."}</div>)}
                    </div>
                </div>
            )}

            {practiceStep === 'write_spanish' && (
                <div className="practice-step" key="step2">
                    <h3>Step 2: Type the Spanish translation</h3>
                    <input 
                        type="text" 
                        value={spanishTranslationInput} 
                        onChange={e => setSpanishTranslationInput(e.target.value)} 
                        placeholder="Type the translation here..." 
                        disabled={translationFeedback?.correct}
                        style={{marginTop: '1rem'}}
                    />
                    {translationFeedback && (
                        <div className={`feedback ${translationFeedback.correct ? 'correct' : 'incorrect'}`} style={{textAlign: 'left', marginTop: '1rem'}}>
                            {translationFeedback.correct 
                                ? "Correct! Great job." 
                                : <><strong>Not quite.</strong><br/>The correct answer is: "{translationFeedback.correctText}". Please type it correctly to continue.</>
                            }
                        </div>
                    )}
                </div>
            )}

            {practiceStep === 'speak_spanish' && (
                 <div className="practice-step" key="step3">
                    <h3>Step 3: Say the Spanish translation aloud</h3>
                    <div className="reading-passage quiz-pronunciation-feedback">{renderPronunciationFeedback(currentSentence.es, spanishPronunciationResult, liveTranscript)}</div>
                     <div className="reading-controls">
                        <button className={`mic-btn ${isListening ? 'listening' : ''}`} onClick={() => handleMicClick('es-ES')} disabled={!recognitionRef.current}><span role="img" aria-label="Microphone">{isListening ? '...' : '🎤'}</span></button>
                        <p className="recognized-text">{isListening ? liveTranscript : (spanishPronunciationResult?.text ? `Dijiste: "${spanishPronunciationResult.text}"` : 'Haz clic en el micrófono para practicar')}</p>
                        {spanishPronunciationResult && !isListening && (<div className={`feedback ${spanishPronunciationResult.correct ? 'correct' : 'incorrect'}`}>{spanishPronunciationResult.correct ? "¡Buena pronunciación!" : "¡Buen esfuerzo! Sigamos."}</div>)}
                    </div>
                </div>
            )}

            <div className="button-group" style={{marginTop: '2rem'}}>
                {practiceStep === 'read_english' && (<button className="btn btn-secondary" onClick={() => speak(currentSentence.en, 1.0, 'en-US')} disabled={isListening}>Hear it 🔊</button>)}
                {practiceStep === 'speak_spanish' && (<button className="btn btn-secondary" onClick={() => speak(currentSentence.es, 1.0, 'es-ES')} disabled={isListening}>Oírlo 🔊</button>)}
                
                {practiceStep === 'read_english' && (<button className="btn btn-primary" onClick={handleNextStep} disabled={!englishPronunciationResult}>Translate →</button>)}
                
                {practiceStep === 'write_spanish' && !translationFeedback?.correct && (
                    <button className="btn btn-primary" onClick={handleCheckTranslation} disabled={!spanishTranslationInput.trim()}>Check Translation</button>
                )}
                {practiceStep === 'write_spanish' && translationFeedback?.correct && (
                    <button className="btn btn-primary" onClick={handleNextStep}>Practice Speaking →</button>
                )}

                {practiceStep === 'speak_spanish' && (<button className="btn btn-primary" onClick={handleNextStep} disabled={!spanishPronunciationResult}>{currentSentenceIndex < sentences.length - 1 ? "Next Sentence →" : "Finish 🏁"}</button>)}
            </div>
        </div>
    );
};

const PerfectScore = () => (
    <div className="perfect-score-container">
      {Array.from({ length: 50 }).map((_, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      ))}
    </div>
);

const Results = ({ results, onRestart, onBackToMenu }) => {
    const correctCount = results.filter(r => r.translationCorrect && r.pronunciationCorrect).length;
    const totalCount = results.length;
    const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    const mistakes = results.filter(r => !r.translationCorrect || !r.pronunciationCorrect);

    const isPerfect = mistakes.length === 0 && totalCount > 0;

    return (
        <div className="app-container results-container">
            {isPerfect && <PerfectScore />}
            <h2>Quiz Results</h2>
            {isPerfect ? (
                <div className="congrats">🎉 Perfect Score! Well done! 🎉</div>
            ) : (
                <div className="results-summary">
                    You got <strong>{correctCount} out of {totalCount}</strong> correct.
                </div>
            )}
            
            {mistakes.length > 0 && (
                <>
                    <h3>Your Mistakes</h3>
                    <table className="results-table">
                        <thead>
                            <tr>
                                <th>Word (Español)</th>
                                <th>Your Answer</th>
                                <th>Pronunciation</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mistakes.map((res, index) => (
                                <tr key={index} style={{ animationDelay: `${index * 50}ms` }}>
                                    <td>{res.es}</td>
                                    <td>
                                        {!res.translationCorrect ? (
                                            <>
                                                <span className="incorrect-answer">{res.userTranslation || 'N/A'}</span>
                                                <span className="correct-answer">{res.en}</span>
                                            </>
                                        ) : (
                                            <span className="correct-answer">{res.en}</span>
                                        )}
                                    </td>
                                    <td>
                                        <span className={res.pronunciationCorrect ? 'correct-answer' : 'incorrect-answer'}>
                                            {res.pronunciationCorrect ? '✔ Correct' : '✖ Needs Practice'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </>
            )}

            <div className="button-group">
                <button className="btn btn-primary" onClick={onRestart}>
                    Practice Again
                </button>
                <button className="btn btn-secondary" onClick={onBackToMenu}>
                    Main Menu
                </button>
            </div>
        </div>
    );
};

type View = 'selector' | 'quiz' | 'reading' | 'study' | 'results' | 'study_rules';

const App = () => {
    const [view, setView] = useState<View>('selector');
    const [selectedTopics, setSelectedTopics] = useState([]);
    const [wordCount, setWordCount] = useState(10);
    const [quizResults, setQuizResults] = useState([]);

    const handleStartQuiz = (topics, count) => {
        setSelectedTopics(topics);
        setWordCount(count);
        setView('quiz');
    };
    
    const handleStartReading = (topics) => {
        setSelectedTopics(topics);
        setView('reading');
    }
    
    const handleStartStudy = (topics) => {
        setSelectedTopics(topics);
        if (topics.length === 1 && topics[0] === 'Reading Rules') {
            setView('study_rules');
        } else {
            setView('study');
        }
    };

    const handleQuizFinish = (finalResults) => {
        setQuizResults(finalResults);
        setView('results');
    };
    
    const handleBack = () => {
        setView('selector');
    }

    const renderView = () => {
        switch (view) {
            case 'quiz':
                return <Quiz topics={selectedTopics} wordCount={wordCount} onFinish={handleQuizFinish} />;
            case 'study':
                return <Study topics={selectedTopics} onBack={handleBack} />;
            case 'study_rules':
                return <StudyReadingRules onBack={handleBack} />;
            case 'reading':
                return <ReadingPractice topics={selectedTopics} onBack={handleBack} onFinish={handleBack} />;
            case 'results':
                return <Results results={quizResults} onRestart={() => handleStartQuiz(selectedTopics, wordCount)} onBackToMenu={handleBack} />;
            case 'selector':
            default:
                return <TopicSelector onStartQuiz={handleStartQuiz} onStartReading={handleStartReading} onStartStudy={handleStartStudy}/>;
        }
    };

    return <div className="view-container" key={view}>{renderView()}</div>;
};

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);