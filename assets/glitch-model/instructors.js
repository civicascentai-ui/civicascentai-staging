/*
 * CivicAscent AI — AI Instructor Configuration ($0 static client-side)
 *
 * Working cast (changeable anytime by Kim):
 * - joseph    : Mr. Joseph     (Host + Classroom)      — art ready (artPending: false)
 * - delgado   : Mr. Delgado    (Practice Lab)          — artPending: true (falls back to Mr. Joseph)
 * - whitfield : Mrs. Whitfield (Library)               — artPending: true (falls back to Mr. Joseph)
 * - rivera    : Mrs. Rivera    (Theater)               — artPending: true (falls back to Mr. Joseph)
 * - brooks    : Mr. Brooks     (Games Room)            — artPending: true (falls back to Mr. Joseph)
 * - carter    : Mr. Carter     (Conference Room)       — artPending: true (falls back to Mr. Joseph)
 *
 * HOW TO ADD OR ACTIVATE AN INSTRUCTOR:
 * 1. Add (or update) an entry under window.CIVIC_INSTRUCTORS.
 * 2. When approved portrait art is supplied, set avatar (and optional poses),
 *    then set artPending: false. Until artPending is false, the class engine
 *    never displays that instructor and automatically falls back to Mr. Joseph.
 * 3. Assign instructorId on any class or lesson in lessons-data.js.
 */
(function () {
  'use strict';

  var MALE_VOICE = {
    en: {
      gender: 'male',
      lang: 'en-US',
      prefer: ['Microsoft Guy', 'Microsoft Davis', 'Daniel', 'Alex', 'Fred', 'Google US English'],
      pitch: 0.96,
      rate: 0.96
    },
    es: {
      gender: 'male',
      lang: 'es-US',
      prefer: ['Microsoft Jorge', 'Microsoft Alonso', 'Juan', 'Diego', 'Carlos', 'Google español de Estados Unidos'],
      pitch: 0.96,
      rate: 0.96
    }
  };

  var FEMALE_VOICE = {
    en: {
      gender: 'female',
      lang: 'en-US',
      prefer: ['Microsoft Aria', 'Microsoft Jenny', 'Samantha', 'Victoria', 'Google US English'],
      pitch: 1.04,
      rate: 0.96
    },
    es: {
      gender: 'female',
      lang: 'es-US',
      prefer: ['Microsoft Paloma', 'Microsoft Dalia', 'Paulina', 'Monica', 'Google español de Estados Unidos'],
      pitch: 1.04,
      rate: 0.96
    }
  };

  function makeFeedback(name) {
    return {
      en: {
        correctLead: name + ' says: Right!',
        wrongLead: name + ' says: Not quite — let’s look at why.',
        retryPrompt: 'Read the explanation above, then choose another answer to try again.',
        hintLead: name + '’s hint:',
        quizPassLead: name + ' says: Great work — you passed this lesson!',
        quizFailLead: name + ' says: Almost there — you need 80% (4 of 5) to pass.'
      },
      es: {
        correctLead: name + ' dice: ¡Correcto!',
        wrongLead: name + ' dice: Casi — veamos por qué.',
        retryPrompt: 'Lee la explicación de arriba y elige otra respuesta para intentarlo de nuevo.',
        hintLead: 'Pista de ' + name + ':',
        quizPassLead: name + ' dice: ¡Excelente trabajo — aprobaste esta lección!',
        quizFailLead: name + ' dice: Estás muy cerca — necesitas 80% (4 de 5) para aprobar.'
      }
    };
  }

  window.CIVIC_INSTRUCTORS = {
    joseph: {
      id: 'joseph',
      name: 'Mr. Joseph',
      room: { en: 'Host & Classroom', es: 'Anfitrión y Salón de Clases' },
      role: {
        en: 'AI Host & Classroom Instructor',
        es: 'Anfitrión de IA e Instructor del Salón de Clases'
      },
      artPending: false,
      avatar: 'assets/building/joseph-pixel-avatar.webp',
      poses: {
        wave: 'assets/building/joseph-wave.webp',
        explain: 'assets/building/joseph-explain.webp',
        thumbsup: 'assets/building/joseph-thumbsup.webp'
      },
      avatarAlt: {
        en: 'Mr. Joseph, your AI host and Classroom instructor',
        es: 'Mr. Joseph, tu anfitrión de IA e instructor del Salón de Clases'
      },
      voice: MALE_VOICE,
      intro: {
        en: "Hi, I'm Mr. Joseph — your AI host and Classroom instructor. I teach each step, check your answers, and guide you through every quiz. No human teacher needed.",
        es: "Hola, soy Mr. Joseph, tu anfitrión de IA e instructor del Salón de Clases. Enseño cada paso, reviso tus respuestas y te guío en cada prueba. No necesitas un maestro humano."
      },
      feedback: makeFeedback('Mr. Joseph'),
      certSignature: {
        en: 'Mr. Joseph · AI Instructor, CivicAscent AI',
        es: 'Mr. Joseph · Instructor de IA, CivicAscent AI'
      }
    },

    delgado: {
      id: 'delgado',
      name: 'Mr. Delgado',
      room: { en: 'Practice Lab', es: 'Laboratorio de Práctica' },
      role: {
        en: 'AI Practice Lab Instructor',
        es: 'Instructor de IA del Laboratorio de Práctica'
      },
      artPending: true,
      avatar: null,
      poses: null,
      avatarAlt: {
        en: 'Mr. Delgado, AI Practice Lab instructor',
        es: 'Mr. Delgado, instructor de IA del Laboratorio de Práctica'
      },
      voice: MALE_VOICE,
      intro: {
        en: "Hi, I'm Mr. Delgado. In the Practice Lab, we build clear prompts step by step and check every result before you use it.",
        es: "Hola, soy Mr. Delgado. En el Laboratorio de Práctica construimos peticiones claras paso a paso y revisamos cada resultado antes de usarlo."
      },
      feedback: makeFeedback('Mr. Delgado'),
      certSignature: {
        en: 'Mr. Delgado · Practice Lab Instructor, CivicAscent AI',
        es: 'Mr. Delgado · Instructor del Laboratorio, CivicAscent AI'
      }
    },

    whitfield: {
      id: 'whitfield',
      name: 'Mrs. Whitfield',
      room: { en: 'Library', es: 'Biblioteca' },
      role: {
        en: 'AI Library Instructor',
        es: 'Instructora de IA de la Biblioteca'
      },
      artPending: true,
      avatar: null,
      poses: null,
      avatarAlt: {
        en: 'Mrs. Whitfield, AI Library instructor',
        es: 'Mrs. Whitfield, instructora de IA de la Biblioteca'
      },
      voice: FEMALE_VOICE,
      intro: {
        en: "Hello, I'm Mrs. Whitfield. In the Library, we focus on clear reading, trusted sources, and comfortable accessibility tools.",
        es: "Hola, soy Mrs. Whitfield. En la Biblioteca nos enfocamos en lectura clara, fuentes confiables y herramientas cómodas de accesibilidad."
      },
      feedback: makeFeedback('Mrs. Whitfield'),
      certSignature: {
        en: 'Mrs. Whitfield · Library Instructor, CivicAscent AI',
        es: 'Mrs. Whitfield · Instructora de Biblioteca, CivicAscent AI'
      }
    },

    rivera: {
      id: 'rivera',
      name: 'Mrs. Rivera',
      room: { en: 'Theater', es: 'Teatro' },
      role: {
        en: 'AI Theater Instructor',
        es: 'Instructora de IA del Teatro'
      },
      artPending: true,
      avatar: null,
      poses: null,
      avatarAlt: {
        en: 'Mrs. Rivera, AI Theater instructor',
        es: 'Mrs. Rivera, instructora de IA del Teatro'
      },
      voice: FEMALE_VOICE,
      intro: {
        en: "Welcome, I'm Mrs. Rivera. In the Theater, we listen together and follow short audio lessons at a calm, steady pace.",
        es: "Bienvenido, soy Mrs. Rivera. En el Teatro escuchamos juntos y seguimos lecciones cortas de audio a un ritmo tranquilo."
      },
      feedback: makeFeedback('Mrs. Rivera'),
      certSignature: {
        en: 'Mrs. Rivera · Theater Instructor, CivicAscent AI',
        es: 'Mrs. Rivera · Instructora del Teatro, CivicAscent AI'
      }
    },

    brooks: {
      id: 'brooks',
      name: 'Mr. Brooks',
      room: { en: 'Games Room', es: 'Sala de Juegos' },
      role: {
        en: 'AI Games Room Instructor',
        es: 'Instructor de IA de la Sala de Juegos'
      },
      artPending: true,
      avatar: null,
      poses: null,
      avatarAlt: {
        en: 'Mr. Brooks, AI Games Room instructor',
        es: 'Mr. Brooks, instructor de IA de la Sala de Juegos'
      },
      voice: MALE_VOICE,
      intro: {
        en: "Hey there, I'm Mr. Brooks. In the Games Room, we practice spotting mistakes and putting everyday AI skills to work.",
        es: "Hola, soy Mr. Brooks. En la Sala de Juegos practicamos cómo detectar errores y aplicar habilidades cotidianas de IA."
      },
      feedback: makeFeedback('Mr. Brooks'),
      certSignature: {
        en: 'Mr. Brooks · Games Room Instructor, CivicAscent AI',
        es: 'Mr. Brooks · Instructor de la Sala de Juegos, CivicAscent AI'
      }
    },

    carter: {
      id: 'carter',
      name: 'Mr. Carter',
      room: { en: 'Conference Room', es: 'Sala de Conferencias' },
      role: {
        en: 'AI Conference Room Instructor',
        es: 'Instructor de IA de la Sala de Conferencias'
      },
      artPending: true,
      avatar: null,
      poses: null,
      avatarAlt: {
        en: 'Mr. Carter, AI Conference Room instructor',
        es: 'Mr. Carter, instructor de IA de la Sala de Conferencias'
      },
      voice: MALE_VOICE,
      intro: {
        en: "Hello, I'm Mr. Carter. In the Conference Room, we walk through how community groups and partners can share free AI learning.",
        es: "Hola, soy Mr. Carter. En la Sala de Conferencias mostramos cómo grupos comunitarios y socios pueden compartir aprendizaje gratuito de IA."
      },
      feedback: makeFeedback('Mr. Carter'),
      certSignature: {
        en: 'Mr. Carter · Conference Room Instructor, CivicAscent AI',
        es: 'Mr. Carter · Instructor de la Sala de Conferencias, CivicAscent AI'
      }
    }
  };
})();
