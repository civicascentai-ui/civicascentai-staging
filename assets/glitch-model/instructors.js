/*
 * CivicAscent AI — AI Instructor Configuration ($0 static client-side)
 *
 * Working cast (changeable anytime by Kim):
 * - joseph    : Mr. Joseph     (Host + Classroom)      — Pixar-3D original ready
 * - delgado   : Mr. Delgado    (Practice Lab)          — Pixar-3D original ready
 * - whitfield : Mrs. Whitfield (Library)               — Pixar-3D original ready
 * - rivera    : Mrs. Rivera    (Theater)               — Pixar-3D original ready
 * - brooks    : Mr. Brooks     (Games Room)            — Pixar-3D original ready
 * - carter    : Mr. Carter     (Conference Room)       — Pixar-3D original ready
 *
 * Note: Reserve portrait (assets/teachers/unassigned-wheelchair-teacher.webp)
 * is saved on disk only and intentionally omitted here until Kim assigns a name and room.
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
      avatar: 'assets/teachers/joseph-3d-head.webp',
      avatar2x: 'assets/teachers/joseph-3d-head-2x.webp',
      portrait: 'assets/teachers/joseph-keyframe.webp',
      portrait2x: 'assets/teachers/joseph-keyframe-2x.webp',
      scene: 'assets/pixar3d/03-classroom101.webp',
      scene2x: 'assets/pixar3d/03-classroom101-2x.webp',
      roomHref: { en: 'building/classroom.html', es: 'building/classroom.html' },
      roomCta: { en: 'Start Classroom Lessons', es: 'Empezar Lecciones del Salón' },
      jumpsToLab: true,
      poses: null,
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
      artPending: false,
      avatar: 'assets/teachers/delgado.webp',
      avatar2x: 'assets/teachers/delgado-2x.webp',
      portrait: 'assets/teachers/delgado.webp',
      portrait2x: 'assets/teachers/delgado-2x.webp',
      scene: 'assets/pixar3d/04-practicelab.webp',
      scene2x: 'assets/pixar3d/04-practicelab-2x.webp',
      roomHref: { en: 'building/practice-lab.html', es: 'building/practice-lab.html' },
      roomCta: { en: 'Enter the Practice Lab', es: 'Entrar al Laboratorio de Práctica' },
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
      artPending: false,
      avatar: 'assets/teachers/whitfield.webp',
      avatar2x: 'assets/teachers/whitfield-2x.webp',
      portrait: 'assets/teachers/whitfield.webp',
      portrait2x: 'assets/teachers/whitfield-2x.webp',
      scene: 'assets/pixar3d/05-library.webp',
      scene2x: 'assets/pixar3d/05-library-2x.webp',
      roomHref: { en: 'building/library.html', es: 'building/library.html' },
      roomCta: { en: 'Enter the Library', es: 'Entrar a la Biblioteca' },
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
      artPending: false,
      avatar: 'assets/teachers/rivera.webp',
      avatar2x: 'assets/teachers/rivera-2x.webp',
      portrait: 'assets/teachers/rivera.webp',
      portrait2x: 'assets/teachers/rivera-2x.webp',
      scene: 'assets/pixar3d/06-theater.webp',
      scene2x: 'assets/pixar3d/06-theater-2x.webp',
      roomHref: { en: 'building/theater.html', es: 'building/theater.html' },
      roomCta: { en: 'Enter the Theater', es: 'Entrar al Teatro' },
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
      artPending: false,
      avatar: 'assets/teachers/brooks.webp',
      avatar2x: 'assets/teachers/brooks-2x.webp',
      portrait: 'assets/teachers/brooks.webp',
      portrait2x: 'assets/teachers/brooks-2x.webp',
      scene: 'assets/pixar3d/08-gamesroom.webp',
      scene2x: 'assets/pixar3d/08-gamesroom-2x.webp',
      roomHref: { en: 'building/games-room.html', es: 'building/games-room.html' },
      roomCta: { en: 'Enter the Games Room', es: 'Entrar a la Sala de Juegos' },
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
      artPending: false,
      avatar: 'assets/teachers/carter.webp',
      avatar2x: 'assets/teachers/carter-2x.webp',
      portrait: 'assets/teachers/carter.webp',
      portrait2x: 'assets/teachers/carter-2x.webp',
      scene: 'assets/pixar3d/07-conferenceroom.webp',
      scene2x: 'assets/pixar3d/07-conferenceroom-2x.webp',
      roomHref: { en: 'building/conference.html', es: 'building/conference.html' },
      roomCta: { en: 'Enter the Conference Room', es: 'Entrar a la Sala de Conferencias' },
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
