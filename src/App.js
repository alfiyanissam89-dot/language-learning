import React, { useState, useEffect } from 'react';
import './App.css';
import { Volume2, Check, X, Trophy, Flame, Star, BookOpen, Target, Pause, Settings, HelpCircle, Home, Award, Users, Zap } from 'lucide-react';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedLanguage, setSelectedLanguage] = useState('spanish');
  const [currentLesson, setCurrentLesson] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [userProgress, setUserProgress] = useState({
    spanish: { xp: 0, streak: 5, lessonsCompleted: 0, level: 1 },
    french: { xp: 0, streak: 0, lessonsCompleted: 0, level: 1 },
    german: { xp: 0, streak: 0, lessonsCompleted: 0, level: 1 },
    japanese: { xp: 0, streak: 0, lessonsCompleted: 0, level: 1 },
    italian: { xp: 0, streak: 0, lessonsCompleted: 0, level: 1 },
    korean: { xp: 0, streak: 0, lessonsCompleted: 0, level: 1 },
    chinese: { xp: 0, streak: 0, lessonsCompleted: 0, level: 1 },
    portuguese: { xp: 0, streak: 0, lessonsCompleted: 0, level: 1 },
    russian: { xp: 0, streak: 0, lessonsCompleted: 0, level: 1 },
    arabic: { xp: 0, streak: 0, lessonsCompleted: 0, level: 1 }
  });
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [speechRate, setSpeechRate] = useState(1);
  const [timeLeft, setTimeLeft] = useState(25);
  const [disabledOption, setDisabledOption] = useState(null);
  const [uiLanguage, setUiLanguage] = useState('english');

  const uiTexts = {
    english: {
      home: "Home",
      lessons: "Lessons",
      leaderboard: "Leaderboard",
      profile: "Profile",
      chooseLanguage: "Choose Your Language",
      selectLanguage: "Select the language you want to learn",
      availableLessons: "Available Lessons",
      streak: "Streak",
      totalXP: "Total XP",
      lessonsCompleted: "Lessons",
      level: "Level",
      switchLanguage: "Switch Language",
      question: "Question",
      of: "of",
      checkAnswer: "Check Answer",
      nextQuestion: "Next Question",
      completeLesson: "Complete Lesson",
      lessonComplete: "Lesson Complete!",
      greatJob: "Great job! You earned",
      xp: "XP",
      continueLearning: "Continue Learning",
      correct: "Correct! +5 XP",
      incorrect: "Incorrect. The correct answer is:",
      hint: "Hint",
      settings: "Settings",
      enableSpeech: "Enable Speech",
      speechRate: "Speech Rate",
      close: "Close",
      translation: "Translation",
      listening: "Listening",
      visual: "Visual",
      fillBlank: "Fill in the Blank",
      match: "Match",
      playAudio: "Play Audio",
      timeLeft: "s left",
      beginner: "Beginner",
      intermediate: "Intermediate",
      advanced: "Advanced"
    },
    spanish: {
      home: "Inicio",
      lessons: "Lecciones",
      leaderboard: "Clasificación",
      profile: "Perfil",
      chooseLanguage: "Elige Tu Idioma",
      selectLanguage: "Selecciona el idioma que quieres aprender",
      availableLessons: "Lecciones Disponibles",
      streak: "Racha",
      totalXP: "XP Total",
      lessonsCompleted: "Lecciones",
      level: "Nivel",
      switchLanguage: "Cambiar Idioma",
      question: "Pregunta",
      of: "de",
      checkAnswer: "Verificar Respuesta",
      nextQuestion: "Siguiente Pregunta",
      completeLesson: "Completar Lección",
      lessonComplete: "¡Lección Completada!",
      greatJob: "¡Buen trabajo! Ganaste",
      xp: "XP",
      continueLearning: "Continuar Aprendiendo",
      correct: "¡Correcto! +5 XP",
      incorrect: "Incorrecto. La respuesta correcta es:",
      hint: "Pista",
      settings: "Configuración",
      enableSpeech: "Habilitar Voz",
      speechRate: "Velocidad de Voz",
      close: "Cerrar",
      translation: "Traducción",
      listening: "Comprensión Auditiva",
      visual: "Visual",
      fillBlank: "Completar Espacios",
      match: "Emparejar",
      playAudio: "Reproducir Audio",
      timeLeft: "s restantes",
      beginner: "Principiante",
      intermediate: "Intermedio",
      advanced: "Avanzado"
    },
    french: {
      home: "Accueil",
      lessons: "Leçons",
      leaderboard: "Classement",
      profile: "Profil",
      chooseLanguage: "Choisissez Votre Langue",
      selectLanguage: "Sélectionnez la langue que vous souhaitez apprendre",
      availableLessons: "Leçons Disponibles",
      streak: "Série",
      totalXP: "XP Total",
      lessonsCompleted: "Leçons",
      level: "Niveau",
      switchLanguage: "Changer de Langue",
      question: "Question",
      of: "de",
      checkAnswer: "Vérifier la Réponse",
      nextQuestion: "Question Suivante",
      completeLesson: "Terminer la Leçon",
      lessonComplete: "Leçon Terminée !",
      greatJob: "Bravo ! Vous avez gagné",
      xp: "XP",
      continueLearning: "Continuer à Apprendre",
      correct: "Correct ! +5 XP",
      incorrect: "Incorrect. La bonne réponse est :",
      hint: "Indice",
      settings: "Paramètres",
      enableSpeech: "Activer la Voix",
      speechRate: "Vitesse de Parole",
      close: "Fermer",
      translation: "Traduction",
      listening: "Compréhension Orale",
      visual: "Visuel",
      fillBlank: "Remplir les Blancs",
      match: "Associer",
      playAudio: "Lire l'Audio",
      timeLeft: "s restantes",
      beginner: "Débutant",
      intermediate: "Intermédiaire",
      advanced: "Avancé"
    }
  };

  const t = uiTexts[uiLanguage];

  const languages = {
    spanish: {
  name: 'Español',
  flag: '🇪🇸',
  lessons: [
    {
      id: 1,
      title: 'Saludos Básicos',
      difficulty: 'beginner',
      xp: 10,
      questions: [
        {
          type: 'translate',
          question: '¿Cómo se dice "Hello" en español?',
          options: ['Hola', 'Adiós', 'Gracias', 'Por favor'],
          correct: 0,
          audio: 'hola'
        },
        {
          type: 'listen',
          question: '¿Qué significa "Buenos días"?',
          audio: 'buenos-dias',
          options: ['Good morning', 'Good night', 'Goodbye', 'Thank you'],
          correct: 0
        },
        {
          type: 'image',
          question: 'Selecciona la traducción correcta',
          image: '👋',
          prompt: '"Hello, how are you?"',
          options: ['Hola, ¿cómo estás?', 'Adiós amigo', 'Buenas noches', 'Hasta luego'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "Mucho _____" (Nice to meet you)',
          options: ['gusto', 'gracias', 'bien', 'malo'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'How do you say "Goodbye" in Spanish?',
          options: ['Adiós', 'Hola', 'Gracias', 'Por favor'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What does "Hasta luego" mean?',
          options: ['See you later', 'Good night', 'Thank you', 'You\'re welcome'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "_____ las tardes" (Good afternoon)',
          options: ['Buenas', 'Buenos', 'Buenisimas', 'Bueno'],
          correct: 0
        },
        {
          type: 'listen',
          question: '¿Qué expresión escuchaste?',
          audio: 'como-estas',
          options: ['How are you?', 'What is your name?', 'Where are you from?', 'How old are you?'],
          correct: 0
        }
      ]
    },
    {
      id: 2,
      title: 'Números 1-20',
      difficulty: 'beginner',
      xp: 15,
      questions: [
        {
          type: 'translate',
          question: '¿Cómo se dice "Five" en español?',
          options: ['Cinco', 'Cuatro', 'Seis', 'Siete'],
          correct: 0
        },
        {
          type: 'match',
          question: '¿Qué número es "Tres"?',
          options: ['3', '2', '1', '4'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'How do you say "Ten" in Spanish?',
          options: ['Diez', 'Nueve', 'Once', 'Doce'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa la secuencia: "ocho, nueve, _____"',
          options: ['diez', 'siete', 'once', 'doce'],
          correct: 0
        },
        {
          type: 'image',
          question: '¿Qué número es?',
          image: '🔟',
          prompt: 'Select the correct number',
          options: ['Diez', 'Nueve', 'Once', 'Doce'],
          correct: 0
        },
        {
          type: 'listen',
          question: '¿Qué número escuchaste?',
          audio: 'quince',
          options: ['15', '14', '16', '17'],
          correct: 0
        },
        {
          type: 'translate',
          question: '¿Cómo se dice "Twenty" en español?',
          options: ['Veinte', 'Diecinueve', 'Veintiuno', 'Treinta'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What number is "Diecisiete"?',
          options: ['17', '16', '18', '19'],
          correct: 0
        }
      ]
    },
    {
      id: 3,
      title: 'Comida y Bebida',
      difficulty: 'intermediate',
      xp: 20,
      questions: [
        {
          type: 'translate',
          question: '¿Cómo se dice "Water" en español?',
          options: ['Agua', 'Vino', 'Cerveza', 'Jugo'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'How do you say "Bread" in Spanish?',
          options: ['Pan', 'Arroz', 'Pasta', 'Queso'],
          correct: 0
        },
        {
          type: 'image',
          question: 'Selecciona la palabra correcta para esta comida',
          image: '🍎',
          prompt: 'Fruit',
          options: ['Manzana', 'Naranja', 'Plátano', 'Uva'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "Me gusta el _____ con leche" (I like coffee with milk)',
          options: ['café', 'té', 'chocolate', 'jugo'],
          correct: 0
        },
        {
          type: 'listen',
          question: '¿Qué comida escuchaste?',
          audio: 'pollo',
          options: ['Chicken', 'Beef', 'Fish', 'Pork'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'What is "Tortilla española"?',
          options: ['Spanish omelette', 'Mexican tortilla', 'Spanish soup', 'Spanish dessert'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What does "Postre" mean?',
          options: ['Dessert', 'Main course', 'Appetizer', 'Beverage'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "La _____ es un plato típico de España" (Paella is a typical Spanish dish)',
          options: ['paella', 'tortilla', 'gazpacho', 'jamón'],
          correct: 0
        }
      ]
    },
    {
      id: 4,
      title: 'Familia y Amigos',
      difficulty: 'beginner',
      xp: 15,
      questions: [
        {
          type: 'translate',
          question: '¿Cómo se dice "Mother" en español?',
          options: ['Madre', 'Padre', 'Hermano', 'Hermana'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'How do you say "Brother" in Spanish?',
          options: ['Hermano', 'Hermana', 'Padre', 'Madre'],
          correct: 0
        },
        {
          type: 'image',
          question: 'Selecciona la palabra para "grandfather"',
          image: '👴',
          prompt: 'Grandfather',
          options: ['Abuelo', 'Abuela', 'Tío', 'Padre'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "Mi _____ se llama María" (My sister is called Maria)',
          options: ['hermana', 'madre', 'tía', 'prima'],
          correct: 0
        },
        {
          type: 'listen',
          question: '¿Qué miembro de la familia escuchaste?',
          audio: 'primo',
          options: ['Cousin (male)', 'Cousin (female)', 'Uncle', 'Aunt'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What does "Sobrino" mean?',
          options: ['Nephew', 'Niece', 'Grandson', 'Cousin'],
          correct: 0
        },
        {
          type: 'translate',
          question: '¿Cómo se dice "Wife" en español?',
          options: ['Esposa', 'Esposo', 'Novia', 'Amiga'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "Los _____ de mi padre son mis tíos"',
          options: ['hermanos', 'hijos', 'padres', 'amigos'],
          correct: 0
        }
      ]
    },
    {
      id: 5,
      title: 'En la Ciudad',
      difficulty: 'intermediate',
      xp: 25,
      questions: [
        {
          type: 'translate',
          question: '¿Cómo se dice "City" en español?',
          options: ['Ciudad', 'Pueblo', 'Calle', 'Plaza'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'How do you say "Street" in Spanish?',
          options: ['Calle', 'Avenida', 'Plaza', 'Parque'],
          correct: 0
        },
        {
          type: 'image',
          question: '¿Dónde estás?',
          image: '🏪',
          prompt: 'Store/shop',
          options: ['Tienda', 'Restaurante', 'Banco', 'Escuela'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "Voy al _____ para comprar comida" (I go to the supermarket to buy food)',
          options: ['supermercado', 'banco', 'hospital', 'parque'],
          correct: 0
        },
        {
          type: 'listen',
          question: '¿Qué lugar escuchaste?',
          audio: 'biblioteca',
          options: ['Library', 'School', 'University', 'Bookstore'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What does "Estación de tren" mean?',
          options: ['Train station', 'Bus station', 'Police station', 'Gas station'],
          correct: 0
        },
        {
          type: 'translate',
          question: '¿Cómo se pregunta "Where is the bathroom?" en español?',
          options: ['¿Dónde está el baño?', '¿Qué hora es?', '¿Cómo estás?', '¿Cuánto cuesta?'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "Necesito ir al _____ para sacar dinero" (I need to go to the bank to get money)',
          options: ['banco', 'hospital', 'restaurante', 'cine'],
          correct: 0
        }
      ]
    },
    {
      id: 6,
      title: 'Tiempo y Clima',
      difficulty: 'intermediate',
      xp: 20,
      questions: [
        {
          type: 'translate',
          question: '¿Cómo se dice "Weather" en español?',
          options: ['Tiempo', 'Clima', 'Temperatura', 'Estación'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'How do you say "Sun" in Spanish?',
          options: ['Sol', 'Luna', 'Estrella', 'Cielo'],
          correct: 0
        },
        {
          type: 'image',
          question: '¿Cómo está el clima?',
          image: '🌧️',
          prompt: 'It\'s raining',
          options: ['Está lloviendo', 'Hace sol', 'Está nublado', 'Nieva'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "Hace _____" (It\'s hot)',
          options: ['calor', 'frío', 'viento', 'sol'],
          correct: 0
        },
        {
          type: 'listen',
          question: '¿Qué condición climática escuchaste?',
          audio: 'hace-frio',
          options: ['It\'s cold', 'It\'s hot', 'It\'s windy', 'It\'s sunny'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What does "Está nublado" mean?',
          options: ['It\'s cloudy', 'It\'s raining', 'It\'s snowing', 'It\'s windy'],
          correct: 0
        },
        {
          type: 'translate',
          question: '¿Cómo se dice "Winter" en español?',
          options: ['Invierno', 'Verano', 'Primavera', 'Otoño'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "En _____ hace mucho calor" (In summer it\'s very hot)',
          options: ['verano', 'invierno', 'primavera', 'otoño'],
          correct: 0
        }
      ]
    },
    {
      id: 7,
      title: 'Verbos Comunes',
      difficulty: 'intermediate',
      xp: 25,
      questions: [
        {
          type: 'translate',
          question: '¿Cómo se dice "To eat" en español?',
          options: ['Comer', 'Beber', 'Dormir', 'Hablar'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'How do you say "To speak" in Spanish?',
          options: ['Hablar', 'Escuchar', 'Estudiar', 'Trabajar'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "Yo _____ español" (I speak Spanish)',
          options: ['hablo', 'como', 'bebo', 'vivo'],
          correct: 0
        },
        {
          type: 'image',
          question: '¿Qué verbo representa esta acción?',
          image: '🏃',
          prompt: 'To run',
          options: ['Correr', 'Caminar', 'Saltar', 'Bailar'],
          correct: 0
        },
        {
          type: 'listen',
          question: '¿Qué verbo escuchaste?',
          audio: 'estudiar',
          options: ['To study', 'To work', 'To read', 'To write'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What does "Trabajar" mean?',
          options: ['To work', 'To travel', 'To study', 'To play'],
          correct: 0
        },
        {
          type: 'translate',
          question: '¿Cómo se dice "To understand" en español?',
          options: ['Entender', 'Aprender', 'Enseñar', 'Saber'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "Nosotros _____ música" (We listen to music)',
          options: ['escuchamos', 'hablamos', 'miramos', 'bailamos'],
          correct: 0
        }
      ]
    },
    {
      id: 8,
      title: 'En el Restaurante',
      difficulty: 'advanced',
      xp: 30,
      questions: [
        {
          type: 'translate',
          question: '¿Cómo se dice "Menu" en español?',
          options: ['Menú', 'Carta', 'Lista', 'Plato'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'How do you say "I would like to order" in Spanish?',
          options: ['Quisiera pedir', 'Quiero pagar', 'Necesito ayuda', 'Dónde está'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "La _____, por favor" (The check, please)',
          options: ['cuenta', 'comida', 'mesa', 'propina'],
          correct: 0
        },
        {
          type: 'image',
          question: '¿Qué pides en un restaurante?',
          image: '🍽️',
          prompt: 'Table for two',
          options: ['Mesa para dos', 'Menú del día', 'Agua sin gas', 'Vino tinto'],
          correct: 0
        },
        {
          type: 'listen',
          question: '¿Qué frase del restaurante escuchaste?',
          audio: 'quiero-reservar',
          options: ['I want to make a reservation', 'I want to order', 'I want to pay', 'I want the menu'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What does "Propina" mean?',
          options: ['Tip', 'Bill', 'Order', 'Service'],
          correct: 0
        },
        {
          type: 'translate',
          question: '¿Cómo se pregunta "What do you recommend?" en español?',
          options: ['¿Qué recomienda?', '¿Qué quiere?', '¿Cuánto cuesta?', '¿Qué hay?'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "Me gustaría _____ una mesa" (I would like to reserve a table)',
          options: ['reservar', 'pedir', 'pagar', 'ver'],
          correct: 0
        }
      ]
    },
    {
      id: 9,
      title: 'Viajes y Transporte',
      difficulty: 'advanced',
      xp: 30,
      questions: [
        {
          type: 'translate',
          question: '¿Cómo se dice "Airport" en español?',
          options: ['Aeropuerto', 'Estación', 'Parada', 'Terminal'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'How do you say "Train" in Spanish?',
          options: ['Tren', 'Autobús', 'Avión', 'Coche'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "Necesito un _____ para el tren" (I need a ticket for the train)',
          options: ['billete', 'asiento', 'horario', 'mapa'],
          correct: 0
        },
        {
          type: 'image',
          question: '¿Dónde compras esto?',
          image: '✈️',
          prompt: 'At the airport',
          options: ['En el aeropuerto', 'En la estación', 'En la parada', 'En el puerto'],
          correct: 0
        },
        {
          type: 'listen',
          question: '¿Qué medio de transporte escuchaste?',
          audio: 'metro',
          options: ['Subway', 'Bus', 'Taxi', 'Train'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What does "Equipaje" mean?',
          options: ['Luggage', 'Ticket', 'Passport', 'Seat'],
          correct: 0
        },
        {
          type: 'translate',
          question: '¿Cómo se pregunta "Where is the bus stop?" en español?',
          options: ['¿Dónde está la parada de autobús?', '¿Qué autobús tomo?', '¿Cuándo llega?', '¿Cuánto cuesta?'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "Quiero ir al _____ en taxi" (I want to go to the hotel by taxi)',
          options: ['hotel', 'aeropuerto', 'centro', 'museo'],
          correct: 0
        }
      ]
    },
    {
      id: 10,
      title: 'Cultura Española',
      difficulty: 'advanced',
      xp: 35,
      questions: [
        {
          type: 'translate',
          question: '¿Qué es "Flamenco"?',
          options: ['Traditional Spanish dance', 'Spanish food', 'Spanish festival', 'Spanish clothing'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'What is "Paella"?',
          options: ['Traditional Spanish rice dish', 'Spanish soup', 'Spanish dessert', 'Spanish drink'],
          correct: 0
        },
        {
          type: 'image',
          question: '¿Qué celebración es esta?',
          image: '🎭',
          prompt: 'Spanish festival with running bulls',
          options: ['San Fermín', 'Feria de Abril', 'La Tomatina', 'Las Fallas'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "El _____ es un baile típico de España"',
          options: ['flamenco', 'tango', 'salsa', 'merengue'],
          correct: 0
        },
        {
          type: 'listen',
          question: '¿Qué palabra cultural escuchaste?',
          audio: 'siesta',
          options: ['Afternoon nap', 'Late dinner', 'Morning coffee', 'Evening walk'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What does "Tapas" mean?',
          options: ['Small appetizers', 'Main courses', 'Desserts', 'Drinks'],
          correct: 0
        },
        {
          type: 'translate',
          question: '¿Qué es "La Sagrada Familia"?',
          options: ['Famous church in Barcelona', 'Spanish royal palace', 'Museum in Madrid', 'Park in Seville'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Completa: "En España se cena muy _____" (In Spain they dine very late)',
          options: ['tarde', 'temprano', 'rápido', 'lento'],
          correct: 0
        }
      ]
    }
  ]
},
    french: {
      name: 'Français',
      flag: '🇫🇷',
      lessons: [
        {
          id: 1,
          title: 'Salutations de Base',
          difficulty: 'beginner',
          xp: 10,
          questions: [
            {
              type: 'translate',
              question: 'Comment dit-on "Hello" en français ?',
              options: ['Bonjour', 'Au revoir', 'Merci', "S'il vous plaît"],
              correct: 0
            }
          ]
        },
        {
          id: 2,
          title: 'Nombres 1-20',
          difficulty: 'beginner',
          xp: 15,
          questions: [
            {
              type: 'translate',
              question: 'Comment dit-on "Five" en français ?',
              options: ['Cinq', 'Quatre', 'Six', 'Sept'],
              correct: 0
            }
          ]
        }
      ]
    },
    german: {
      name: 'Deutsch',
      flag: '🇩🇪',
      lessons: [
        {
          id: 1,
          title: 'Grundlegende Begrüßungen',
          difficulty: 'beginner',
          xp: 10,
          questions: [
            {
              type: 'translate',
              question: 'Wie sagt man "Hello" auf Deutsch?',
              options: ['Hallo', 'Tschüss', 'Danke', 'Bitte'],
              correct: 0
            }
          ]
        }
      ]
    },
    japanese: {
      name: '日本語',
      flag: '🇯🇵',
      lessons: [
        {
          id: 1,
          title: '基本的な挨拶',
          difficulty: 'beginner',
          xp: 10,
          questions: [
            {
              type: 'translate',
              question: '「Hello」は日本語で何と言いますか？',
              options: ['こんにちは', 'さようなら', 'ありがとう', 'お願いします'],
              correct: 0
            }
          ]
        }
      ]
    },
    italian: {
      name: 'Italiano',
      flag: '🇮🇹',
      lessons: [
        {
          id: 1,
          title: 'Saluti di Base',
          difficulty: 'beginner',
          xp: 10,
          questions: [
            {
              type: 'translate',
              question: 'Come si dice "Hello" in italiano?',
              options: ['Ciao', 'Arrivederci', 'Grazie', 'Per favore'],
              correct: 0
            }
          ]
        }
      ]
    },
    korean: {
  name: '한국어',
  flag: '🇰🇷',
  lessons: [
    {
      id: 1,
      title: '기본 인사',
      difficulty: 'beginner',
      xp: 10,
      questions: [
        {
          type: 'translate',
          question: '「Hello」는 한국어로 무엇이라고 하나요?',
          options: ['안녕하세요', '안녕히 가세요', '감사합니다', '부탁합니다'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'How do you say "Thank you" in Korean?',
          options: ['감사합니다', '미안합니다', '안녕하세요', '잘 지냈어요'],
          correct: 0
        },
        {
          type: 'listen',
          question: 'What does "안녕히 가세요" mean?',
          audio: 'annyeonghi-gaseyo',
          options: ['Goodbye (to leaving person)', 'Hello', 'Thank you', 'See you later'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Complete: "처음 _____" (Nice to meet you)',
          options: ['뵙겠습니다', '감사합니다', '반갑습니다', '안녕하세요'],
          correct: 0
        },
        {
          type: 'image',
          question: 'Select the correct greeting for morning',
          image: '🌅',
          prompt: '"Good morning"',
          options: ['좋은 아침', '안녕', '잘 자', '수고하세요'],
          correct: 0
        }
      ]
    },
    {
      id: 2,
      title: '숫자 1-10',
      difficulty: 'beginner',
      xp: 15,
      questions: [
        {
          type: 'translate',
          question: 'How do you say "One" in Korean?',
          options: ['하나', '둘', '셋', '넷'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What number is "다섯"?',
          options: ['5', '4', '6', '7'],
          correct: 0
        },
        {
          type: 'translate',
          question: '「Three」는 한국어로?',
          options: ['셋', '둘', '하나', '넷'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Complete: "_____ 여섯 일곱"',
          options: ['다섯', '넷', '셋', '여덟'],
          correct: 0
        },
        {
          type: 'listen',
          question: 'What number did you hear?',
          audio: 'yeodeol',
          options: ['8', '9', '10', '7'],
          correct: 0
        }
      ]
    },
    {
      id: 3,
      title: '가족 호칭',
      difficulty: 'beginner',
      xp: 15,
      questions: [
        {
          type: 'translate',
          question: 'How do you say "Mother" in Korean?',
          options: ['어머니', '아버지', '누나', '형'],
          correct: 0
        },
        {
          type: 'translate',
          question: '「Father」는 한국어로?',
          options: ['아버지', '어머니', '할아버지', '할머니'],
          correct: 0
        },
        {
          type: 'image',
          question: 'Select the word for "older sister" (if you are male)',
          image: '👧',
          prompt: 'Older sister',
          options: ['누나', '언니', '오빠', '형'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Complete: "_____ 할머니" (Grandfather and grandmother)',
          options: ['할아버지', '아버지', '어머니', '형제'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What does "형" mean?',
          options: ['Older brother (male speaker)', 'Older sister', 'Younger brother', 'Father'],
          correct: 0
        }
      ]
    },
    {
      id: 4,
      title: '일상 대화',
      difficulty: 'intermediate',
      xp: 20,
      questions: [
        {
          type: 'translate',
          question: 'How do you ask "How are you?" in Korean?',
          options: ['잘 지냈어요?', '이름이 뭐예요?', '몇 살이에요?', '어디에 살아요?'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Complete: "_____ 주세요" (Please give me water)',
          options: ['물', '밥', '커피', '음식'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'What does "죄송합니다" mean?',
          options: ['I am sorry', 'Thank you', 'Excuse me', 'You are welcome'],
          correct: 0
        },
        {
          type: 'listen',
          question: 'What phrase did you hear?',
          audio: 'eolmaeyo',
          options: ['How much is it?', 'Where is it?', 'What is it?', 'When is it?'],
          correct: 0
        },
        {
          type: 'image',
          question: 'Select the correct phrase for ordering food',
          image: '🍜',
          prompt: '"I would like to order"',
          options: ['주문하겠습니다', '맛있어요', '뜨거워요', '계산서 주세요'],
          correct: 0
        }
      ]
    },
    {
      id: 5,
      title: '시간과 날짜',
      difficulty: 'intermediate',
      xp: 20,
      questions: [
        {
          type: 'translate',
          question: 'How do you say "Today" in Korean?',
          options: ['오늘', '내일', '어제', '지금'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What does "내일" mean?',
          options: ['Tomorrow', 'Today', 'Yesterday', 'Now'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Complete: "_____ 시예요?" (What time is it?)',
          options: ['몇', '언제', '어디', '무엇'],
          correct: 0
        },
        {
          type: 'translate',
          question: '「Monday」는 한국어로?',
          options: ['월요일', '화요일', '수요일', '목요일'],
          correct: 0
        },
        {
          type: 'listen',
          question: 'Which day of the week did you hear?',
          audio: 'suyoil',
          options: ['Wednesday', 'Thursday', 'Friday', 'Saturday'],
          correct: 0
        }
      ]
    },
    {
      id: 6,
      title: '한국 음식',
      difficulty: 'intermediate',
      xp: 25,
      questions: [
        {
          type: 'translate',
          question: 'How do you say "Rice" in Korean?',
          options: ['밥', '김치', '불고기', '김밥'],
          correct: 0
        },
        {
          type: 'image',
          question: 'Select the name for this Korean dish',
          image: '🥬',
          prompt: 'Fermented vegetables',
          options: ['김치', '비빔밥', '된장찌개', '떡볶이'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'What is "Bibimbap"?',
          options: ['Mixed rice with vegetables', 'Korean pancake', 'Spicy rice cakes', 'Beef soup'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Complete: "_____ 떡볶이" (Spicy rice cakes)',
          options: ['매운', '달콤한', '짜은', '시원한'],
          correct: 0
        },
        {
          type: 'listen',
          question: 'What food did you hear?',
          audio: 'samgyeopsal',
          options: ['Pork belly', 'Beef ribs', 'Chicken', 'Fish'],
          correct: 0
        }
      ]
    },
    {
      id: 7,
      title: '위치와 방향',
      difficulty: 'intermediate',
      xp: 25,
      questions: [
        {
          type: 'translate',
          question: 'How do you say "Where" in Korean?',
          options: ['어디', '언제', '무엇', '누구'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What does "앞" mean?',
          options: ['Front', 'Back', 'Left', 'Right'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Complete: "_____ 옆에" (Next to me)',
          options: ['저', '너', '그', '이'],
          correct: 0
        },
        {
          type: 'translate',
          question: '「To the right」는 한국어로?',
          options: ['오른쪽으로', '왼쪽으로', '뒤로', '앞으로'],
          correct: 0
        },
        {
          type: 'image',
          question: 'Select the correct word for "inside"',
          image: '📦',
          prompt: 'Inside the box',
          options: ['안에', '위에', '밑에', '옆에'],
          correct: 0
        }
      ]
    },
    {
      id: 8,
      title: '쇼핑과 물건',
      difficulty: 'advanced',
      xp: 30,
      questions: [
        {
          type: 'translate',
          question: 'How do you say "How much is it?" in Korean?',
          options: ['얼마예요?', '뭐예요?', '어디예요?', '언제예요?'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Complete: "_____ 할인" (Discount)',
          options: ['가격', '할인', '계산', '구매'],
          correct: 1
        },
        {
          type: 'translate',
          question: 'What does "계산서 주세요" mean?',
          options: ['Check please', 'More please', 'This one please', 'Help please'],
          correct: 0
        },
        {
          type: 'listen',
          question: 'What shopping phrase did you hear?',
          audio: 'kkamakkwojuseyo',
          options: ['Please wrap it as a gift', 'I want to return this', 'Do you have size L?', 'Where is the fitting room?'],
          correct: 0
        },
        {
          type: 'image',
          question: 'Select the correct phrase for trying clothes',
          image: '👗',
          prompt: '"Can I try this on?"',
          options: ['입어 봐도 될까요?', '사고 싶어요', '크기가 어떻게 돼요?', '다른 색 있어요?'],
          correct: 0
        }
      ]
    },
    {
      id: 9,
      title: '교통과 이동',
      difficulty: 'advanced',
      xp: 30,
      questions: [
        {
          type: 'translate',
          question: 'How do you say "Subway" in Korean?',
          options: ['지하철', '버스', '택시', '기차'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What does "공항" mean?',
          options: ['Airport', 'Station', 'Bus stop', 'Harbor'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Complete: "_____ 표" (Train ticket)',
          options: ['기차', '버스', '비행기', '지하철'],
          correct: 0
        },
        {
          type: 'translate',
          question: '「Bus stop」는 한국어로?',
          options: ['버스 정류장', '기차역', '지하철역', '공항'],
          correct: 0
        },
        {
          type: 'listen',
          question: 'Which transportation did you hear?',
          audio: 'tekssi',
          options: ['Taxi', 'Bus', 'Subway', 'Train'],
          correct: 0
        }
      ]
    },
    {
      id: 10,
      title: '한국 문화',
      difficulty: 'advanced',
      xp: 35,
      questions: [
        {
          type: 'translate',
          question: 'How do you say "Traditional Korean house" in Korean?',
          options: ['한옥', '아파트', '빌라', '주택'],
          correct: 0
        },
        {
          type: 'image',
          question: 'Select the name for this traditional Korean dress',
          image: '👘',
          prompt: 'Hanbok',
          options: ['한복', '기모노', '치마', '저고리'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'What is "Seollal"?',
          options: ['Korean New Year', 'Thanksgiving', 'Christmas', 'Birthday'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Complete: "_____ 세배" (New Year\'s bow)',
          options: ['설', '추석', '생일', '크리스마스'],
          correct: 0
        },
        {
          type: 'listen',
          question: 'Which Korean holiday did you hear?',
          audio: 'chuseok',
          options: ['Korean Thanksgiving', 'New Year', 'Buddha\'s Birthday', 'Independence Day'],
          correct: 0
        }
      ]
    },
    {
      id: 11,
      title: '한국 노래와 영화',
      difficulty: 'advanced',
      xp: 35,
      questions: [
        {
          type: 'translate',
          question: 'How do you say "K-pop" in Korean?',
          options: ['케이팝', '한국 음악', '대중 가요', '아이돌'],
          correct: 0
        },
        {
          type: 'match',
          question: 'What does "드라마" mean?',
          options: ['Drama', 'Movie', 'Music', 'Entertainment'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Complete: "_____ 영화" (Korean movie)',
          options: ['한국', '미국', '일본', '중국'],
          correct: 0
        },
        {
          type: 'translate',
          question: '「Actor」는 한국어로?',
          options: ['배우', '가수', '감독', '작가'],
          correct: 0
        },
        {
          type: 'image',
          question: 'Select the word for "concert"',
          image: '🎤',
          prompt: 'K-pop concert',
          options: ['콘서트', '공연', '쇼', '페스티벌'],
          correct: 0
        }
      ]
    },
    {
      id: 12,
      title: '비즈니스 한국어',
      difficulty: 'advanced',
      xp: 40,
      questions: [
        {
          type: 'translate',
          question: 'How do you say "Business card" in Korean?',
          options: ['명함', '카드', '신분증', '서류'],
          correct: 0
        },
        {
          type: 'fill',
          question: 'Complete: "_____ 회의" (Business meeting)',
          options: ['비즈니스', '사무실', '기업', '경영'],
          correct: 0
        },
        {
          type: 'translate',
          question: 'What does "회사원" mean?',
          options: ['Office worker', 'Company', 'Meeting', 'Business'],
          correct: 0
        },
        {
          type: 'listen',
          question: 'What business phrase did you hear?',
          audio: 'mannaseo-bangapseumnida',
          options: ['Nice to meet you (formal)', 'Thank you for your work', 'Let\'s work hard', 'See you tomorrow'],
          correct: 0
        },
        {
          type: 'image',
          question: 'Select the correct phrase for a business email',
          image: '📧',
          prompt: '"I am sending the documents"',
          options: ['서류 보내드립니다', '전화 주세요', '만나 뵙겠습니다', '감사합니다'],
          correct: 0
        }
      ]
    }
  ]
},
    chinese: {
      name: '中文',
      flag: '🇨🇳',
      lessons: [
        {
          id: 1,
          title: '基本问候',
          difficulty: 'beginner',
          xp: 10,
          questions: [
            {
              type: 'translate',
              question: '「Hello」用中文怎么说？',
              options: ['你好', '再见', '谢谢', '请'],
              correct: 0
            }
          ]
        }
      ]
    },
    portuguese: {
      name: 'Português',
      flag: '🇵🇹',
      lessons: [
        {
          id: 1,
          title: 'Saudações Básicas',
          difficulty: 'beginner',
          xp: 10,
          questions: [
            {
              type: 'translate',
              question: 'Como se diz "Hello" em português?',
              options: ['Olá', 'Adeus', 'Obrigado', 'Por favor'],
              correct: 0
            }
          ]
        }
      ]
    },
    russian: {
      name: 'Русский',
      flag: '🇷🇺',
      lessons: [
        {
          id: 1,
          title: 'Основные приветствия',
          difficulty: 'beginner',
          xp: 10,
          questions: [
            {
              type: 'translate',
              question: 'Как сказать "Hello" по-русски?',
              options: ['Привет', 'Пока', 'Спасибо', 'Пожалуйста'],
              correct: 0
            }
          ]
        }
      ]
    },
    arabic: {
      name: 'العربية',
      flag: '🇸🇦',
      lessons: [
        {
          id: 1,
          title: 'التحيات الأساسية',
          difficulty: 'beginner',
          xp: 10,
          questions: [
            {
              type: 'translate',
              question: 'كيف تقول "Hello" بالعربية؟',
              options: ['مرحبا', 'مع السلامة', 'شكرا', 'من فضلك'],
              correct: 0
            }
          ]
        }
      ]
    }
  };

  // Persistence effects
  useEffect(() => {
    try {
      const stored = localStorage.getItem('ll_userProgress_v2');
      if (stored) setUserProgress(JSON.parse(stored));
      const lang = localStorage.getItem('ll_selectedLanguage');
      if (lang) setSelectedLanguage(lang);
      const uiLang = localStorage.getItem('ll_uiLanguage');
      if (uiLang) setUiLanguage(uiLang);
    } catch (e) { /* ignore */ }
  }, []);

  useEffect(() => {
    try { localStorage.setItem('ll_userProgress_v2', JSON.stringify(userProgress)); } catch (e) {}
  }, [userProgress]);

  useEffect(() => {
    try { localStorage.setItem('ll_selectedLanguage', selectedLanguage); } catch (e) {}
  }, [selectedLanguage]);

  useEffect(() => {
    try { localStorage.setItem('ll_uiLanguage', uiLanguage); } catch (e) {}
  }, [uiLanguage]);

  // Timer and lesson reset effects
  useEffect(() => {
    setTimeLeft(25);
    setDisabledOption(null);
    setSelectedAnswer(null);
    setShowResult(false);
    setIsCorrect(false);
  }, [currentLesson?.id, currentQuestion]);

  useEffect(() => {
    if (currentScreen !== 'lesson' || showResult || currentLesson == null) return;
    if (timeLeft <= 0) {
      setIsCorrect(false);
      setShowResult(true);
      return;
    }
    const t = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft, currentScreen, showResult, currentLesson]);

  const playAudio = (text) => {
    if (!soundEnabled) return;
    setAudioPlaying(true);
    const utterance = new SpeechSynthesisUtterance(text);
    const langMap = {
      spanish: 'es-ES', french: 'fr-FR', german: 'de-DE',
      japanese: 'ja-JP', italian: 'it-IT', korean: 'ko-KR',
      chinese: 'zh-CN', portuguese: 'pt-PT', russian: 'ru-RU',
      arabic: 'ar-SA'
    };
    utterance.lang = langMap[selectedLanguage] || 'en-US';
    utterance.rate = speechRate || 1;
    utterance.onend = () => setAudioPlaying(false);
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  };

  const handleAnswerSelect = (index) => {
    if (showResult) return;
    setSelectedAnswer(index);
  };

  function useHint() {
    if (!currentLesson) return;
    const q = currentLesson.questions[currentQuestion];
    const wrongIndexes = q.options.map((o,i)=>i).filter(i => i !== q.correct);
    const candidate = wrongIndexes.find(i => i !== selectedAnswer && i !== disabledOption) ?? wrongIndexes[0];
    setDisabledOption(candidate);
  }

  const checkAnswer = () => {
    const question = currentLesson.questions[currentQuestion];
    const correct = selectedAnswer === question.correct;
    setIsCorrect(correct);
    setShowResult(true);
    setTimeLeft(Math.max(0, timeLeft));
    if (correct) {
      setUserProgress(prev => ({
        ...prev,
        [selectedLanguage]: {
          ...prev[selectedLanguage],
          xp: prev[selectedLanguage].xp + 5
        }
      }));
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < currentLesson.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      completeLesson();
    }
  };

  const completeLesson = () => {
    setUserProgress(prev => ({
      ...prev,
      [selectedLanguage]: {
        ...prev[selectedLanguage],
        xp: prev[selectedLanguage].xp + currentLesson.xp,
        lessonsCompleted: prev[selectedLanguage].lessonsCompleted + 1,
        level: Math.floor((prev[selectedLanguage].xp + currentLesson.xp) / 50) + 1
      }
    }));
    setCurrentScreen('lessonComplete');
  };

  const startLesson = (lesson) => {
    setCurrentLesson(lesson);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setIsCorrect(false);
    setDisabledOption(null);
    setTimeLeft(25);
    setCurrentScreen('lesson');
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getDifficultyText = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return t.beginner;
      case 'intermediate': return t.intermediate;
      case 'advanced': return t.advanced;
      default: return difficulty;
    }
  };

  const NavigationBar = () => (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setCurrentScreen('home')}
              className="flex items-center gap-2 text-indigo-600 font-bold text-lg"
            >
              <Zap className="w-6 h-6" />
              LinguaLearn
            </button>
            <div className="hidden md:flex items-center gap-4">
              <button onClick={() => setCurrentScreen('home')} className="flex items-center gap-1 text-gray-600 hover:text-indigo-600">
                <Home className="w-4 h-4" />
                {t.home}
              </button>
              <button onClick={() => setCurrentScreen('languages')} className="flex items-center gap-1 text-gray-600 hover:text-indigo-600">
                <BookOpen className="w-4 h-4" />
                {t.lessons}
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <select 
              value={uiLanguage} 
              onChange={(e) => setUiLanguage(e.target.value)}
              className="text-sm border rounded-lg px-3 py-1"
            >
              <option value="english">English</option>
              <option value="spanish">Español</option>
              <option value="french">Français</option>
            </select>
            <button onClick={() => setShowSettings(true)} className="p-2 text-gray-400 hover:text-gray-600">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );

  const HomeScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <NavigationBar />
      <div className="p-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Progress */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{languages[selectedLanguage].flag}</div>
                    <div>
                      <h1 className="text-2xl font-bold text-gray-800">{languages[selectedLanguage].name}</h1>
                      <p className="text-gray-500">{t.level} {userProgress[selectedLanguage].level}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setCurrentScreen('languages')}
                    className="px-4 py-2 bg-indigo-100 text-indigo-600 rounded-lg font-medium hover:bg-indigo-200 transition"
                  >
                    {t.switchLanguage}
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="flex items-center gap-2 p-3 bg-orange-50 rounded-lg">
                    <Flame className="w-6 h-6 text-orange-500" />
                    <div>
                      <p className="text-sm text-gray-600">{t.streak}</p>
                      <p className="text-xl font-bold text-gray-800">{userProgress[selectedLanguage].streak} days</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-yellow-50 rounded-lg">
                    <Star className="w-6 h-6 text-yellow-500" />
                    <div>
                      <p className="text-sm text-gray-600">{t.totalXP}</p>
                      <p className="text-xl font-bold text-gray-800">{userProgress[selectedLanguage].xp}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                    <Trophy className="w-6 h-6 text-green-500" />
                    <div>
                      <p className="text-sm text-gray-600">{t.lessonsCompleted}</p>
                      <p className="text-xl font-bold text-gray-800">{userProgress[selectedLanguage].lessonsCompleted}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <BookOpen className="w-6 h-6" />
                  {t.availableLessons}
                </h2>
                {languages[selectedLanguage].lessons.map((lesson, index) => (
                  <div
                    key={lesson.id}
                    className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer border-2 border-transparent hover:border-indigo-300"
                    onClick={() => startLesson(lesson)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-xl font-bold text-indigo-600">
                            {index + 1}
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-gray-800">{lesson.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(lesson.difficulty)}`}>
                                {getDifficultyText(lesson.difficulty)}
                              </span>
                              <span className="text-sm text-gray-500">+{lesson.xp} {t.xp}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <Target className="w-6 h-6 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Quick Stats */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <button 
                    onClick={() => setCurrentScreen('languages')}
                    className="w-full p-3 bg-indigo-50 text-indigo-600 rounded-lg font-medium hover:bg-indigo-100 transition text-left"
                  >
                    🗣️ Practice Speaking
                  </button>
                  <button className="w-full p-3 bg-green-50 text-green-600 rounded-lg font-medium hover:bg-green-100 transition text-left">
                    📚 Review Vocabulary
                  </button>
                  <button className="w-full p-3 bg-purple-50 text-purple-600 rounded-lg font-medium hover:bg-purple-100 transition text-left">
                    🎯 Daily Challenge
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Learning Community
                </h3>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Active learners today:</span>
                    <span className="font-bold">12,458</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Your rank:</span>
                    <span className="font-bold text-indigo-600">Top 15%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const LanguageSelectionScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100">
      <NavigationBar />
      <div className="p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">{t.chooseLanguage}</h1>
            <p className="text-gray-600 text-lg">{t.selectLanguage}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Object.entries(languages).map(([key, lang]) => (
              <div
                key={key}
                onClick={() => {
                  setSelectedLanguage(key);
                  setCurrentScreen('home');
                }}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition cursor-pointer border-2 border-transparent hover:border-indigo-300 group"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="text-6xl mb-4 transform group-hover:scale-110 transition">{lang.flag}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{lang.name}</h3>
                  <p className="text-gray-500 mb-4">{t.level} {userProgress[key].level} • {userProgress[key].xp} {t.xp}</p>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all"
                      style={{ width: `${Math.min(100, (userProgress[key].xp % 50) / 50 * 100)}%` }}
                    />
                  </div>
                  {selectedLanguage === key && (
                    <div className="mt-4 w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const LessonScreen = () => {
    const question = currentLesson.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / currentLesson.questions.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">
        <NavigationBar />
        <div className="p-6">
          <div className="max-w-4xl mx-auto">
            {/* Top Bar with Timer and Actions */}
            <div className="flex items-center justify-between mb-8 bg-white rounded-2xl shadow-lg p-4">
              <div className="flex items-center gap-4">
                <div className={`px-4 py-2 rounded-full font-bold ${
                  timeLeft <= 5 ? 'bg-red-100 text-red-600' : 'bg-indigo-100 text-indigo-600'
                }`}>
                  ⏱ {timeLeft}{t.timeLeft}
                </div>
                <div className="text-sm text-gray-600">
                  {t.question} {currentQuestion + 1} {t.of} {currentLesson.questions.length}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={useHint}
                  disabled={disabledOption !== null || showResult}
                  className="flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-600 rounded-lg hover:bg-yellow-200 transition disabled:opacity-50"
                >
                  <HelpCircle className="w-4 h-4" />
                  {t.hint}
                </button>
                <button
                  onClick={() => setShowSettings(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition"
                >
                  <Settings className="w-4 h-4" />
                  {t.settings}
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Question Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
              <div className="mb-6">
                <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-4">
                  {question.type === 'translate' && t.translation}
                  {question.type === 'listen' && t.listening}
                  {question.type === 'image' && t.visual}
                  {question.type === 'fill' && t.fillBlank}
                  {question.type === 'match' && t.match}
                </div>
                
                {question.image && (
                  <div className="text-6xl mb-4 text-center">{question.image}</div>
                )}
                
                <h2 className="text-2xl font-bold text-gray-800 mb-4">{question.question}</h2>
                
                {question.prompt && (
                  <p className="text-lg text-gray-600 mb-4">{question.prompt}</p>
                )}

                {question.audio && (
                  <button
                    onClick={() => playAudio(question.options[question.correct])}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-600 rounded-lg hover:bg-indigo-200 transition mb-4"
                  >
                    {audioPlaying ? <Pause className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    <span>{t.playAudio}</span>
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult || index === disabledOption}
                    className={`w-full p-4 rounded-xl text-left font-medium transition ${
                      showResult
                        ? index === question.correct
                          ? 'bg-green-100 border-2 border-green-500 text-green-700'
                          : index === selectedAnswer
                          ? 'bg-red-100 border-2 border-red-500 text-red-700'
                          : 'bg-gray-50 border-2 border-gray-200 text-gray-400'
                        : selectedAnswer === index
                        ? 'bg-indigo-100 border-2 border-indigo-500 text-indigo-700'
                        : index === disabledOption
                        ? 'bg-gray-100 border-2 border-gray-300 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-50 border-2 border-gray-200 text-gray-700 hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {showResult && index === question.correct && <Check className="w-5 h-5" />}
                      {showResult && index === selectedAnswer && index !== question.correct && <X className="w-5 h-5" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            {!showResult ? (
              <button
                onClick={checkAnswer}
                disabled={selectedAnswer === null}
                className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl font-bold text-lg hover:from-indigo-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg"
              >
                {t.checkAnswer}
              </button>
            ) : (
              <div className="space-y-4">
                <div className={`p-4 rounded-xl ${isCorrect ? 'bg-green-50 border-2 border-green-500' : 'bg-red-50 border-2 border-red-500'}`}>
                  <div className="flex items-center gap-2">
                    {isCorrect ? (
                      <>
                        <Check className="w-6 h-6 text-green-600" />
                        <span className="font-bold text-green-700">{t.correct}</span>
                      </>
                    ) : (
                      <>
                        <X className="w-6 h-6 text-red-600" />
                        <span className="font-bold text-red-700">{t.incorrect} "{question.options[question.correct]}"</span>
                      </>
                    )}
                  </div>
                </div>
                <button
                  onClick={nextQuestion}
                  className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl font-bold text-lg hover:from-indigo-600 hover:to-purple-600 transition shadow-lg"
                >
                  {currentQuestion < currentLesson.questions.length - 1 ? t.nextQuestion : t.completeLesson}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const LessonCompleteScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-6 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mx-auto mb-6 flex items-center justify-center">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{t.lessonComplete}</h1>
          <p className="text-gray-600 mb-6">{t.greatJob} {currentLesson.xp} {t.xp}</p>
          
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">{t.totalXP}</p>
                <p className="text-2xl font-bold text-indigo-600">{userProgress[selectedLanguage].xp}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">{t.level}</p>
                <p className="text-2xl font-bold text-purple-600">{userProgress[selectedLanguage].level}</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setCurrentScreen('home')}
            className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl font-bold text-lg hover:from-indigo-600 hover:to-purple-600 transition shadow-lg"
          >
            {t.continueLearning}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="font-sans">
      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-gray-800 mb-4">{t.settings}</h3>
            
            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <span className="text-gray-700">{t.enableSpeech}</span>
                <input 
                  type="checkbox" 
                  checked={soundEnabled} 
                  onChange={e => setSoundEnabled(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded"
                />
              </label>
              
              <div className="space-y-2">
                <label className="flex items-center justify-between text-gray-700">
                  <span>{t.speechRate}</span>
                  <span className="text-sm text-gray-500">{speechRate.toFixed(1)}x</span>
                </label>
                <input 
                  type="range" 
                  min="0.6" 
                  max="1.6" 
                  step="0.1" 
                  value={speechRate} 
                  onChange={e => setSpeechRate(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="pt-4 border-t">
                <h4 className="font-medium text-gray-700 mb-2">Interface Language</h4>
                <select 
                  value={uiLanguage} 
                  onChange={(e) => setUiLanguage(e.target.value)}
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="english">English</option>
                  <option value="spanish">Español</option>
                  <option value="french">Français</option>
                </select>
              </div>
            </div>

            <button 
              onClick={() => setShowSettings(false)}
              className="w-full mt-6 py-3 bg-indigo-500 text-white rounded-lg font-medium hover:bg-indigo-600 transition"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}

      {currentScreen === 'languages' && <LanguageSelectionScreen />}
      {currentScreen === 'home' && <HomeScreen />}
      {currentScreen === 'lesson' && <LessonScreen />}
      {currentScreen === 'lessonComplete' && <LessonCompleteScreen />}
    </div>
  );
};

export default App;