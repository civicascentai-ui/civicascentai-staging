/*
 * CivicAscent AI — AI Instructor Configuration ($0 static client-side)
 *
 * HOW TO ADD A NEW INSTRUCTOR:
 * 1. Add a new key under window.CIVIC_INSTRUCTORS (for example: "maya": { ... }).
 * 2. Fill in: id, name, role (en/es), avatar (path relative to site root),
 *    optional poses (wave, explain, thumbsup — falls back to avatar if omitted),
 *    avatarAlt (en/es), voice (en/es: lang, prefer[], pitch, rate),
 *    intro (en/es), feedback (en/es), and certSignature (en/es).
 * 3. Assign that instructor's id to any class or lesson in lessons-data.js
 *    by setting instructorId: "your-id".
 * The class player, intro banner, check/quiz feedback, voice synthesis, and
 * certificate signature all read automatically from this config.
 */
(function () {
  'use strict';
  window.CIVIC_INSTRUCTORS = {
    joseph: {
      id: 'joseph',
      name: 'Joseph',
      role: {
        en: 'AI Instructor · Everyday AI Essentials',
        es: 'Instructor de IA · Fundamentos de IA Cotidiana'
      },
      avatar: 'assets/building/joseph-pixel-avatar.webp',
      poses: {
        wave: 'assets/building/joseph-wave.webp',
        explain: 'assets/building/joseph-explain.webp',
        thumbsup: 'assets/building/joseph-thumbsup.webp'
      },
      avatarAlt: {
        en: 'Joseph, your AI instructor',
        es: 'Joseph, tu instructor de IA'
      },
      voice: {
        en: {
          lang: 'en-US',
          prefer: ['Google US English', 'Samantha', 'Microsoft Aria', 'Microsoft Guy'],
          pitch: 1.0,
          rate: 0.96
        },
        es: {
          lang: 'es-US',
          prefer: ['Google español de Estados Unidos', 'Paulina', 'Microsoft Paloma', 'Monica'],
          pitch: 1.0,
          rate: 0.96
        }
      },
      intro: {
        en: "Hi, I'm Joseph — your AI instructor. I teach every step, check your answers, guide you through each quiz, and sign off on your certificate. No human teacher needed.",
        es: "Hola, soy Joseph, tu instructor de IA. Enseño cada paso, reviso tus respuestas, te guío en cada prueba y firmo tu certificado. No necesitas un maestro humano."
      },
      feedback: {
        en: {
          correctLead: 'Joseph says: Right!',
          wrongLead: 'Joseph says: Not quite — let’s look at why.',
          retryPrompt: 'Read the explanation above, then choose another answer to try again.',
          hintLead: 'Joseph’s hint:',
          quizPassLead: 'Joseph says: Great work — you passed this lesson!',
          quizFailLead: 'Joseph says: Almost there — you need 80% (4 of 5) to pass.'
        },
        es: {
          correctLead: 'Joseph dice: ¡Correcto!',
          wrongLead: 'Joseph dice: Casi — veamos por qué.',
          retryPrompt: 'Lee la explicación de arriba y elige otra respuesta para intentarlo de nuevo.',
          hintLead: 'Pista de Joseph:',
          quizPassLead: 'Joseph dice: ¡Excelente trabajo — aprobaste esta lección!',
          quizFailLead: 'Joseph dice: Estás muy cerca — necesitas 80% (4 de 5) para aprobar.'
        }
      },
      certSignature: {
        en: 'Joseph · AI Instructor, CivicAscent AI',
        es: 'Joseph · Instructor de IA, CivicAscent AI'
      }
    }
  };
})();
