/*
 * CivicAscent AI — Class & Lesson Curriculum Data ($0 static client-side)
 * Each class and lesson references an instructorId from window.CIVIC_INSTRUCTORS.
 */
(function () {
  'use strict';
  window.CIVIC_CLASSES = {
  "en": {
    "id": "ai-essentials-1",
    "instructorId": "joseph",
    "title": "Level 1: Everyday AI Essentials",
    "passPercent": 80,
    "lessons": [
      {
        "id": "l1-meet",
        "instructorId": "joseph",
        "kicker": "Lesson 1 · Classroom",
        "title": "Meet the Assistant",
        "dur": "0:35",
        "desc": "Understand conversational AI and why important facts still need verification.",
        "href": "building/classroom.html",
        "linkLabel": "Open Classroom →",
        "bg": "assets/building/classroom-scene.webp",
        "pose": "wave",
        "chunks": [
          {
            "title": "What an AI assistant is",
            "pose": "wave",
            "lines": [
              "Welcome to CivicAscent AI. An AI assistant is a conversational tool you can talk or type to in plain, everyday words.",
              "You do not need special computer commands or coding. Start with a topic you already care about, ask for a simple explanation, and then ask for an example."
            ],
            "help": "Think of an AI assistant like a patient helper you can message in normal English. Start with one simple question about something you already know.",
            "check": {
              "question": "How should you write your first question to an AI assistant?",
              "options": [
                "Use plain, everyday language about a topic you care about",
                "Write computer code or special technical commands",
                "Memorize a secret list of magic prompt words first"
              ],
              "answer": 0,
              "rightWhy": "AI assistants are built for ordinary conversation. Plain language works best and lets you start right away.",
              "wrongWhy": "You never need code or secret words. An AI assistant understands normal, everyday sentences.",
              "hint": "Look for the choice that uses normal, everyday words instead of code."
            }
          },
          {
            "title": "Always verify important facts",
            "pose": "explain",
            "lines": [
              "One important habit begins today: a confident answer can still be wrong.",
              "An AI draft can mix up a date, time, place, or price. Whenever a fact matters — like a deadline, medical detail, or event flyer — always compare it against your original source."
            ],
            "help": "Sounding polite and sure does not prove an AI answer is right. Always double-check dates, times, names, and prices.",
            "check": {
              "question": "An AI assistant writes a very confident summary of an event flyer. What should you do before sharing it?",
              "options": [
                "Share it right away because it sounds confident",
                "Compare the date, time, place, and cost against the original flyer",
                "Delete the original flyer so you do not get confused"
              ],
              "answer": 1,
              "rightWhy": "Comparing the AI draft to the original flyer catches changed dates, times, or prices before anyone is misled.",
              "wrongWhy": "Confidence is not proof of accuracy. Always check important facts against the original source before sharing.",
              "hint": "Ask yourself: how can you be sure the AI did not change a date or price?"
            }
          }
        ],
        "quiz": [
          {
            "q": "What kind of tool is an AI assistant?",
            "options": [
              "A conversational tool you use with ordinary language",
              "A tool only for software programmers",
              "A database that never makes mistakes"
            ],
            "answer": 0,
            "explain": "An AI assistant works through ordinary conversation in plain language.",
            "hint": "You talk to it just like a normal message."
          },
          {
            "q": "What is a good first step when trying AI for the first time?",
            "options": [
              "Start with a topic you care about and ask for a simple explanation",
              "Try to write a ten-page technical manual",
              "Share your bank login to test it"
            ],
            "answer": 0,
            "explain": "Starting with a familiar topic makes it easy to judge whether the explanation makes sense.",
            "hint": "Pick something familiar and ask for a simple explanation."
          },
          {
            "q": "Why must you still verify important facts from an AI assistant?",
            "options": [
              "Because a confident answer can still be wrong",
              "Because AI only works on weekdays",
              "Because AI refuses to answer questions about dates"
            ],
            "answer": 0,
            "explain": "AI tools can sound completely sure even when a date, number, or fact is wrong.",
            "hint": "Remember the key habit: confident does not always mean correct."
          },
          {
            "q": "Your original flyer says \"Friday, 2 PM, Free\", and the AI draft says \"Thursday, 3 PM, $15\". What should you do?",
            "options": [
              "Fix the draft to match the original flyer before sending",
              "Send the AI draft as written",
              "Change your event to Thursday"
            ],
            "answer": 0,
            "explain": "Always fix any date, time, place, or cost that disagrees with your original source.",
            "hint": "The original flyer is the truth — fix the draft to match it."
          },
          {
            "q": "Do you need coding experience to learn everyday AI?",
            "options": [
              "No — plain everyday words are all you need",
              "Yes — you must learn Python first",
              "Yes — only IT workers can use AI"
            ],
            "answer": 0,
            "explain": "Everyday AI skills require clear communication, not coding.",
            "hint": "CivicAscent lessons use plain words, with zero coding."
          }
        ]
      },
      {
        "id": "l2-prompting",
        "instructorId": "joseph",
        "kicker": "Lesson 2 · Practice Lab",
        "title": "Prompting Without Fear",
        "dur": "0:30",
        "desc": "Use Goal, Context, Constraints, and Output to make requests clearer.",
        "href": "building/practice-lab.html",
        "linkLabel": "Open Practice Lab →",
        "bg": "assets/building/practice-lab-scene.webp",
        "pose": "explain",
        "chunks": [
          {
            "title": "The four parts of a clear request",
            "pose": "explain",
            "lines": [
              "A prompt is simply what you ask the assistant to do. There are no magic words.",
              "For a stronger answer, give four things: your Goal (what you want), Context (who or what it is for), Constraints (any limits like length or tone), and Output (the format you want, such as a short checklist)."
            ],
            "help": "Remember the 4 parts: Goal (what), Context (background), Constraints (limits), and Output (format like bullet points or a short text).",
            "check": {
              "question": "Which four parts help make an AI request clear and useful?",
              "options": [
                "Goal, Context, Constraints, and Output",
                "Password, Address, Phone Number, and Age",
                "Font size, Screen color, Battery level, and Wi-Fi speed"
              ],
              "answer": 0,
              "rightWhy": "Giving Goal, Context, Constraints, and Output tells the assistant exactly what you need and how to shape it.",
              "wrongWhy": "Never share private info or device specs. Clear prompts use Goal, Context, Constraints (limits), and Output (format).",
              "hint": "Look for the four communication building blocks: what you want, background, limits, and format."
            }
          },
          {
            "title": "Progress over perfection",
            "pose": "thumbsup",
            "lines": [
              "If the first response misses the mark, do not give up or feel stuck. Simply tell the assistant what needs to change.",
              "Good prompting is not about perfection on the first try. It is clear communication followed by small adjustments."
            ],
            "help": "If the answer is too long or too stiff, just reply: \"Make it shorter and friendlier.\"",
            "check": {
              "question": "What should you do if the assistant’s first answer is too long or too formal?",
              "options": [
                "Tell the assistant what to change, such as \"Make it shorter and friendlier\"",
                "Close the browser because you wrote the prompt wrong",
                "Accept the draft even though it does not fit your needs"
              ],
              "answer": 0,
              "rightWhy": "Telling the assistant what to adjust is normal and quickly brings the draft closer to what you want.",
              "wrongWhy": "You do not have to stop or settle for a bad draft. Just say what needs to change.",
              "hint": "You are in charge — ask for the exact adjustment you want."
            }
          }
        ],
        "quiz": [
          {
            "q": "What is a \"prompt\"?",
            "options": [
              "Simply what you ask the AI assistant to do",
              "A paid add-on you must buy",
              "A computer error message"
            ],
            "answer": 0,
            "explain": "A prompt is just your request or question to the assistant.",
            "hint": "It is the message you type or speak to the AI."
          },
          {
            "q": "In the 4-part prompt method, what is \"Constraints\"?",
            "options": [
              "Helpful limits, such as keeping it under 5 sentences or using plain words",
              "Your home street address",
              "A rule that blocks you from asking follow-up questions"
            ],
            "answer": 0,
            "explain": "Constraints set helpful limits like length, tone, or reading level.",
            "hint": "Constraints = limits like length or tone."
          },
          {
            "q": "In the 4-part prompt method, what is \"Output\"?",
            "options": [
              "The format you want back, like a 5-item checklist or short email",
              "Your printer model",
              "The speed of your internet connection"
            ],
            "answer": 0,
            "explain": "Output describes the shape of the answer you want, such as bullet points or a short message.",
            "hint": "Think about how you want the answer formatted."
          },
          {
            "q": "Which prompt is clearer?",
            "options": [
              "\"Write a 4-sentence reminder for a free community class in warm, plain words as a text message.\"",
              "\"Write something about a class.\"",
              "\"Help.\""
            ],
            "answer": 0,
            "explain": "The first prompt includes Goal, Context, Constraints (4 sentences, warm plain words), and Output (text message).",
            "hint": "Pick the prompt that gives goal, context, limits, and format."
          },
          {
            "q": "Is a good prompt about perfection on the very first try?",
            "options": [
              "No — it is clear communication followed by refinement",
              "Yes — you only get one chance",
              "Yes — any typo breaks the tool"
            ],
            "answer": 0,
            "explain": "Prompting is a normal back-and-forth process, not a one-shot test.",
            "hint": "Clear communication + small refinements win every time."
          }
        ]
      },
      {
        "id": "l3-conversation",
        "instructorId": "joseph",
        "kicker": "Lesson 3 · Theater",
        "title": "Conversation Is the Superpower",
        "dur": "0:28",
        "desc": "Improve answers through follow-up questions instead of chasing a perfect first prompt.",
        "href": "building/theater.html",
        "linkLabel": "Open Theater →",
        "bg": "assets/building/theater-scene.webp",
        "pose": "explain",
        "chunks": [
          {
            "title": "Treat AI like a back-and-forth chat",
            "pose": "explain",
            "lines": [
              "You do not need a perfect first prompt. Treat the chat like a back-and-forth conversation with a helper.",
              "Start simple, read what comes back, and steer the next reply one step at a time."
            ],
            "help": "Instead of spending ten minutes crafting one giant prompt, send a short starter question and refine it with follow-ups.",
            "check": {
              "question": "Why is a back-and-forth conversation often better than trying to write one giant first prompt?",
              "options": [
                "Each follow-up shapes the answer closer to what you actually need",
                "AI assistants can only read five words at a time",
                "Follow-up questions cost less money"
              ],
              "answer": 0,
              "rightWhy": "Follow-ups let you see what is missing and steer the assistant directly toward a useful result.",
              "wrongWhy": "The power of conversation is that each follow-up steers the answer closer to your real goal.",
              "hint": "Think about how talking back and forth helps you narrow down an answer."
            }
          },
          {
            "title": "Three easy follow-ups that always help",
            "pose": "thumbsup",
            "lines": [
              "Keep three easy follow-ups in your pocket: \"Make this shorter\", \"Explain this in simpler words\", and \"Give me a real-life example.\"",
              "Each quick follow-up turns a confusing wall of text into something clear you can actually use."
            ],
            "help": "Whenever an answer feels too complicated, ask: \"Use simpler words and give me one everyday example.\"",
            "check": {
              "question": "The assistant gives you a long answer full of technical jargon. Which follow-up fixes it fastest?",
              "options": [
                "\"Explain this in simpler words and give one everyday example.\"",
                "Copy and paste the jargon even though you do not understand it",
                "Start over on a different website"
              ],
              "answer": 0,
              "rightWhy": "Asking for simpler words and a real-life example immediately makes the answer clear and practical.",
              "wrongWhy": "Never settle for confusing jargon — ask the assistant to simplify it and add an everyday example.",
              "hint": "Use one of the three easy follow-ups Joseph just taught."
            }
          }
        ],
        "quiz": [
          {
            "q": "What is the \"superpower\" of conversational AI?",
            "options": [
              "Improving answers step by step through follow-up questions",
              "Never needing to read the answer",
              "Getting a perfect answer without any follow-up"
            ],
            "answer": 0,
            "explain": "Back-and-forth follow-up questions turn an average first draft into a great result.",
            "hint": "It is right in the lesson title: conversation!"
          },
          {
            "q": "Which is a helpful follow-up if an answer is too long?",
            "options": [
              "\"Shorten this to three bullet points.\"",
              "\"Write five more pages.\"",
              "\"Never mind.\""
            ],
            "answer": 0,
            "explain": "Asking for a shorter length or bullet points quickly trims a long response.",
            "hint": "Ask directly for the shorter version you want."
          },
          {
            "q": "Which follow-up helps when an explanation feels too abstract?",
            "options": [
              "\"Give me a real-life everyday example.\"",
              "\"Use harder vocabulary.\"",
              "\"Remove all examples.\""
            ],
            "answer": 0,
            "explain": "A real-life example connects an abstract idea to something familiar.",
            "hint": "Examples make abstract ideas concrete."
          },
          {
            "q": "If the assistant misunderstands part of your question, what should you do?",
            "options": [
              "Correct the part it missed in your next reply",
              "Assume the topic is impossible",
              "Keep the wrong answer"
            ],
            "answer": 0,
            "explain": "Just clarify the missed detail in your next message so the assistant can adjust.",
            "hint": "Treat it like a normal conversation — clarify and continue."
          },
          {
            "q": "Who stays in charge of steering the conversation?",
            "options": [
              "You — the learner",
              "Only the AI assistant",
              "A human instructor who must approve each message"
            ],
            "answer": 0,
            "explain": "You decide what to ask next, what to change, and when the answer is good enough.",
            "hint": "You are always the driver."
          }
        ]
      },
      {
        "id": "l4-voice",
        "instructorId": "joseph",
        "kicker": "Lesson 4 · Library",
        "title": "Voice and Accessibility",
        "dur": "0:28",
        "desc": "Use voice or dictation when available while protecting private information.",
        "href": "assistive-tools-guide.html",
        "linkLabel": "Open Assistive Tools Guide →",
        "bg": "assets/building/library-scene.webp",
        "pose": "thumbsup",
        "chunks": [
          {
            "title": "Make AI comfortable for your eyes, ears, and hands",
            "pose": "wave",
            "lines": [
              "Typing is not the only way to use AI. Many phones and computers let you speak your question out loud and listen to the answer.",
              "You can also adjust text size, screen contrast, speech speed, and live subtitles so learning stays comfortable at your own pace."
            ],
            "help": "Your phone or browser already has built-in tools: microphone dictation, larger text, and read-aloud voices.",
            "check": {
              "question": "If typing on a small screen is uncomfortable, what can you use instead?",
              "options": [
                "Voice dictation, larger text, audio playback, and subtitles",
                "Give up on using AI on a phone",
                "Ask a stranger to type your private questions"
              ],
              "answer": 0,
              "rightWhy": "Voice tools, larger text, and subtitles make AI accessible and comfortable on any device.",
              "wrongWhy": "You do not need to stop or hand your phone to a stranger — built-in voice, text size, and subtitle tools are made to help.",
              "hint": "Look for the built-in accessibility tools Joseph mentioned."
            }
          },
          {
            "title": "Protect private information — typed or spoken",
            "pose": "explain",
            "lines": [
              "Whether you type or speak out loud, privacy rules stay the exact same.",
              "Never share passwords, one-time security codes, Social Security numbers, or private bank and card numbers with an AI chat."
            ],
            "help": "Rule of thumb: if you would not write it on a postcard, do not type or speak it into an AI chat.",
            "check": {
              "question": "Which item should NEVER be typed or spoken into an AI assistant?",
              "options": [
                "Your banking password or a one-time security code",
                "A request for a grocery checklist",
                "A question about how to organize a community flyer"
              ],
              "answer": 0,
              "rightWhy": "Passwords, security codes, and private financial numbers must always stay out of AI chats.",
              "wrongWhy": "Grocery lists and community flyers are safe to ask about. Passwords and security codes should never be shared.",
              "hint": "Pick the item that protects your private accounts."
            }
          }
        ],
        "quiz": [
          {
            "q": "Is typing the only way to ask an AI assistant a question?",
            "options": [
              "No — many devices support speaking your question and listening back",
              "Yes — voice never works with AI",
              "Yes — only desktop keyboards work"
            ],
            "answer": 0,
            "explain": "Most phones and computers offer voice dictation and spoken playback.",
            "hint": "Think about the microphone and speaker tools on your phone."
          },
          {
            "q": "Which settings help make learning more comfortable?",
            "options": [
              "Larger text, high contrast, slower speech, and live subtitles",
              "Tiny low-contrast text",
              "Turning off all captions and audio"
            ],
            "answer": 0,
            "explain": "Text size, contrast, speech speed, and subtitles all support comfortable learning.",
            "hint": "Look for the comfort and accessibility options."
          },
          {
            "q": "Do privacy rules still apply when you use voice instead of typing?",
            "options": [
              "Yes — never speak passwords, codes, or private financial numbers either",
              "No — spoken words are automatically private everywhere",
              "Only on Mondays"
            ],
            "answer": 0,
            "explain": "Spoken prompts are turned into text and processed the same way, so keep private info out.",
            "hint": "Typing and speaking follow the exact same privacy rule."
          },
          {
            "q": "Which of these is SAFE to ask an AI assistant?",
            "options": [
              "\"Help me draft a polite thank-you note to a volunteer.\"",
              "\"Here is my Social Security number, fill out this form.\"",
              "\"Here is my debit card PIN, remember it for me.\""
            ],
            "answer": 0,
            "explain": "Drafting a polite note with no personal secrets is completely safe.",
            "hint": "Choose the request with zero sensitive personal numbers."
          },
          {
            "q": "Why does CivicAscent include both voice and live subtitles in Class with Joseph?",
            "options": [
              "So learners can listen, read along, or slow the pace to fit their needs",
              "Because subtitles are required by law for every blog",
              "To make the page load slower"
            ],
            "answer": 0,
            "explain": "Pairing voice with live subtitles and speed controls supports every kind of learner.",
            "hint": "It helps learners choose how they learn best."
          }
        ]
      },
      {
        "id": "l5-work",
        "instructorId": "joseph",
        "kicker": "Lesson 5 · Games Room",
        "title": "Put AI to Work",
        "dur": "0:39",
        "desc": "Complete a useful real-world task, verify important information, and review the result.",
        "href": "building/games-room.html",
        "linkLabel": "Open Games Room →",
        "bg": "assets/building/games-room-scene.webp",
        "pose": "thumbsup",
        "chunks": [
          {
            "title": "Pick one real everyday task",
            "pose": "explain",
            "lines": [
              "The best way to build confidence is to finish one real everyday task — like drafting a clear message, organizing a weekly checklist, or summarizing a long handout.",
              "Use your four prompt parts (Goal, Context, Constraints, Output) and refine the draft with one or two quick follow-ups."
            ],
            "help": "Start small: a 4-line reminder message or a 5-step checklist is a great real-world win.",
            "check": {
              "question": "What is a smart way to put AI to work on a real task?",
              "options": [
                "Pick one everyday task, give clear Goal and Context, and refine the draft",
                "Ask AI to run your entire life without reading what it writes",
                "Only use AI for riddles and never for practical tasks"
              ],
              "answer": 0,
              "rightWhy": "One focused everyday task with a clear prompt and a quick refinement builds real, lasting skill.",
              "wrongWhy": "Practical, bite-sized tasks that you review yourself are the safest and most useful way to use AI.",
              "hint": "Focus on one real task with clear Goal and Context."
            }
          },
          {
            "title": "Review and stay in charge",
            "pose": "thumbsup",
            "lines": [
              "Before you send, print, or rely on any AI draft, read it with a careful eye.",
              "Check every date, name, number, and fact, and make sure the tone sounds like you. AI is your assistant — you always stay in charge of the final result."
            ],
            "help": "Your final 3-point check: 1) Facts match the source, 2) No private info included, 3) Sounds like you.",
            "check": {
              "question": "Before sending a message drafted with AI, who is responsible for checking the facts and tone?",
              "options": [
                "You — always review dates, names, facts, and tone before sending",
                "Nobody — AI drafts are ready to send unread",
                "The person who receives the message"
              ],
              "answer": 0,
              "rightWhy": "You stay in charge of every message you send. A quick final review protects your accuracy and voice.",
              "wrongWhy": "Never send an AI draft unread. Checking dates, names, facts, and tone keeps you in control.",
              "hint": "Remember Joseph’s closing rule: you stay in charge of the final result."
            }
          }
        ],
        "quiz": [
          {
            "q": "Which is a good everyday real-world task for AI?",
            "options": [
              "Drafting a clear message or organizing a checklist",
              "Guessing someone’s private medical diagnosis without a doctor",
              "Sending emails automatically without your review"
            ],
            "answer": 0,
            "explain": "Drafting messages and organizing checklists are practical, low-risk tasks you can easily review.",
            "hint": "Pick a practical task where you can check the draft easily."
          },
          {
            "q": "What should you check before sending an AI-assisted draft?",
            "options": [
              "Every date, name, number, fact, and the overall tone",
              "Only the first word",
              "Nothing — send it immediately"
            ],
            "answer": 0,
            "explain": "A complete check of dates, names, facts, and tone catches errors before anyone else sees them.",
            "hint": "Check all key facts and make sure it sounds like you."
          },
          {
            "q": "If an AI draft sounds stiff and does not sound like you, what should you do?",
            "options": [
              "Edit it yourself or ask for a warmer, simpler rewrite",
              "Send it anyway",
              "Never write messages again"
            ],
            "answer": 0,
            "explain": "You can always edit the draft in your own voice or ask the assistant for a warmer version.",
            "hint": "Your message should sound like you."
          },
          {
            "q": "Putting all 5 lessons together, what is the safest workflow?",
            "options": [
              "Clear prompt → follow-ups → protect privacy → verify facts → you approve the final result",
              "Share passwords → skip review → send immediately",
              "Write code → never ask follow-ups → trust every confident claim"
            ],
            "answer": 0,
            "explain": "Clear prompting, follow-up refinement, privacy protection, and fact verification put you safely in charge.",
            "hint": "Look for the workflow that combines every habit from Lessons 1–5."
          },
          {
            "q": "Who stays in charge of the final result when using AI?",
            "options": [
              "You do",
              "The AI tool",
              "Nobody"
            ],
            "answer": 0,
            "explain": "AI is a helper, never the boss. You always own and approve the final result.",
            "hint": "You are always in charge."
          }
        ]
      }
    ]
  },
  "es": {
    "id": "ai-essentials-1",
    "instructorId": "joseph",
    "title": "Nivel 1: Fundamentos de IA Cotidiana",
    "passPercent": 80,
    "lessons": [
      {
        "id": "l1-meet",
        "instructorId": "joseph",
        "kicker": "Lección 1 · Salón de Clases",
        "title": "Conoce al asistente",
        "dur": "0:35",
        "desc": "Comprende la IA de conversación y por qué los datos importantes aún necesitan verificación.",
        "href": "building/classroom.html",
        "linkLabel": "Abrir Salón de Clases →",
        "bg": "../assets/building/classroom-scene.webp",
        "pose": "wave",
        "chunks": [
          {
            "title": "Qué es un asistente de IA",
            "pose": "wave",
            "lines": [
              "Bienvenido a CivicAscent AI. Un asistente de IA es una herramienta de conversación con la que puedes hablar o escribir en lenguaje cotidiano.",
              "No necesitas comandos especiales ni saber programar. Empieza con un tema que ya te interese, pide una explicación sencilla y luego pide un ejemplo."
            ],
            "help": "Piensa en un asistente de IA como un ayudante paciente al que le escribes en español normal. Empieza con una pregunta sencilla sobre algo que ya conoces.",
            "check": {
              "question": "¿Cómo debes escribir tu primera pregunta a un asistente de IA?",
              "options": [
                "Usa palabras sencillas y cotidianas sobre un tema que te interese",
                "Escribe código de programación o comandos técnicos especiales",
                "Memoriza primero una lista secreta de palabras mágicas"
              ],
              "answer": 0,
              "rightWhy": "Los asistentes de IA están hechos para conversar de forma natural. El lenguaje sencillo funciona mejor desde el primer minuto.",
              "wrongWhy": "Nunca necesitas código ni palabras secretas. Un asistente de IA entiende oraciones normales de todos los días.",
              "hint": "Busca la opción que usa palabras normales y cotidianas en lugar de código."
            }
          },
          {
            "title": "Verifica siempre los datos importantes",
            "pose": "explain",
            "lines": [
              "Hoy comienza un hábito clave: una respuesta segura puede estar equivocada.",
              "Un borrador de IA puede cambiar una fecha, hora, lugar o precio. Cuando un dato importa — como una fecha límite, un aviso o un volante — compáralo siempre con tu fuente original."
            ],
            "help": "Sonar amable y seguro no demuestra que la respuesta sea correcta. Revisa siempre fechas, horas, nombres y precios.",
            "check": {
              "question": "Un asistente de IA escribe un resumen muy seguro de un volante de evento. ¿Qué debes hacer antes de compartirlo?",
              "options": [
                "Compartirlo de inmediato porque suena muy seguro",
                "Comparar la fecha, hora, lugar y costo con el volante original",
                "Borrar el volante original para no confundirte"
              ],
              "answer": 1,
              "rightWhy": "Comparar el borrador con el volante original detecta cambios de fecha, hora o precio antes de confundir a alguien.",
              "wrongWhy": "La seguridad en el tono no garantiza exactitud. Comprueba siempre los datos importantes con la fuente original.",
              "hint": "Pregúntate: ¿cómo puedes asegurar que la IA no cambió una fecha o un precio?"
            }
          }
        ],
        "quiz": [
          {
            "q": "¿Qué tipo de herramienta es un asistente de IA?",
            "options": [
              "Una herramienta de conversación que usas con lenguaje cotidiano",
              "Una herramienta solo para programadores",
              "Una base de datos que nunca comete errores"
            ],
            "answer": 0,
            "explain": "Un asistente de IA funciona mediante conversación normal en lenguaje sencillo.",
            "hint": "Le hablas igual que en un mensaje normal."
          },
          {
            "q": "¿Cuál es un buen primer paso al probar la IA por primera vez?",
            "options": [
              "Empezar con un tema que te interese y pedir una explicación sencilla",
              "Intentar escribir un manual técnico de diez páginas",
              "Compartir la contraseña de tu banco para probarla"
            ],
            "answer": 0,
            "explain": "Empezar con un tema familiar te ayuda a notar fácilmente si la explicación tiene sentido.",
            "hint": "Elige algo conocido y pide una explicación sencilla."
          },
          {
            "q": "¿Por qué debes verificar los datos importantes de un asistente de IA?",
            "options": [
              "Porque una respuesta segura todavía puede estar equivocada",
              "Porque la IA solo funciona entre semana",
              "Porque la IA no responde preguntas sobre fechas"
            ],
            "answer": 0,
            "explain": "La IA puede sonar completamente segura incluso cuando una fecha, cifra o dato es incorrecto.",
            "hint": "Recuerda el hábito clave: sonar seguro no siempre significa tener razón."
          },
          {
            "q": "Tu volante original dice \"Viernes, 2 PM, Gratis\", y el borrador de IA dice \"Jueves, 3 PM, $15\". ¿Qué debes hacer?",
            "options": [
              "Corregir el borrador para que coincida con el volante original antes de enviarlo",
              "Enviar el borrador tal como está",
              "Cambiar tu evento al jueves"
            ],
            "answer": 0,
            "explain": "Corrige siempre cualquier fecha, hora, lugar o costo que no coincida con tu fuente original.",
            "hint": "El volante original es la fuente real — corrige el borrador."
          },
          {
            "q": "¿Necesitas experiencia en programación para aprender IA cotidiana?",
            "options": [
              "No — basta con usar palabras sencillas de todos los días",
              "Sí — debes aprender Python primero",
              "Sí — solo el personal de tecnología puede usarla"
            ],
            "answer": 0,
            "explain": "Las habilidades cotidianas de IA se basan en comunicación clara, no en programación.",
            "hint": "Las lecciones de CivicAscent usan lenguaje sencillo, sin código."
          }
        ]
      },
      {
        "id": "l2-prompting",
        "instructorId": "joseph",
        "kicker": "Lección 2 · Laboratorio",
        "title": "Hacer peticiones sin miedo",
        "dur": "0:30",
        "desc": "Usa meta, contexto, restricciones y resultado para que tus peticiones sean más claras.",
        "href": "building/practice-lab.html",
        "linkLabel": "Abrir Laboratorio →",
        "bg": "../assets/building/practice-lab-scene.webp",
        "pose": "explain",
        "chunks": [
          {
            "title": "Las cuatro partes de una petición clara",
            "pose": "explain",
            "lines": [
              "Una petición es simplemente lo que le pides al asistente. No existen palabras mágicas.",
              "Para una mejor respuesta, da cuatro cosas: tu Meta (qué quieres), Contexto (para quién o qué es), Restricciones (límites de extensión o tono) y Resultado (el formato que deseas, como una lista corta)."
            ],
            "help": "Recuerda las 4 partes: Meta (qué), Contexto (fondo), Restricciones (límites) y Resultado (formato como lista o mensaje corto).",
            "check": {
              "question": "¿Qué cuatro partes ayudan a que una petición de IA sea clara y útil?",
              "options": [
                "Meta, Contexto, Restricciones y Resultado",
                "Contraseña, Dirección, Teléfono y Edad",
                "Tamaño de letra, Color de pantalla, Batería y Wi-Fi"
              ],
              "answer": 0,
              "rightWhy": "Dar Meta, Contexto, Restricciones y Resultado le dice al asistente exactamente qué necesitas y en qué formato.",
              "wrongWhy": "Nunca compartas datos privados ni datos del equipo. Las peticiones claras usan Meta, Contexto, Restricciones y Resultado.",
              "hint": "Busca los cuatro elementos de comunicación: qué quieres, contexto, límites y formato."
            }
          },
          {
            "title": "Progreso en lugar de perfección",
            "pose": "thumbsup",
            "lines": [
              "Si la primera respuesta no funciona bien, no te rindas ni te quedes atascado. Dile al asistente qué necesitas cambiar.",
              "Hacer buenas peticiones no se trata de perfección al primer intento, sino de comunicación clara seguida de pequeños ajustes."
            ],
            "help": "Si la respuesta es muy larga o muy seria, responde: \"Hazla más corta y más amable.\"",
            "check": {
              "question": "¿Qué debes hacer si la primera respuesta del asistente es demasiado larga o demasiado formal?",
              "options": [
                "Decirle qué cambiar, por ejemplo: \"Hazla más corta y más amable\"",
                "Cerrar el navegador porque escribiste mal la petición",
                "Aceptar el borrador aunque no te sirva"
              ],
              "answer": 0,
              "rightWhy": "Pedir ajustes concretos es completamente normal y acerca el borrador a lo que necesitas.",
              "wrongWhy": "No tienes que rendirte ni conformarte con un mal borrador. Solo dile qué cambiar.",
              "hint": "Tú tienes el control — pide exactamente el ajuste que quieres."
            }
          }
        ],
        "quiz": [
          {
            "q": "¿Qué es una \"petición\" (prompt)?",
            "options": [
              "Simplemente lo que le pides al asistente de IA que haga",
              "Una función de pago que debes comprar",
              "Un mensaje de error de la computadora"
            ],
            "answer": 0,
            "explain": "Una petición es simplemente tu solicitud o pregunta al asistente.",
            "hint": "Es el mensaje que escribes o dictas a la IA."
          },
          {
            "q": "En el método de 4 partes, ¿qué son las \"Restricciones\"?",
            "options": [
              "Límites útiles, como máximo 5 oraciones o usar palabras sencillas",
              "La dirección de tu casa",
              "Una regla que impide hacer preguntas de seguimiento"
            ],
            "answer": 0,
            "explain": "Las restricciones fijan límites útiles como extensión, tono o sencillez.",
            "hint": "Restricciones = límites como longitud o tono."
          },
          {
            "q": "En el método de 4 partes, ¿qué es el \"Resultado\"?",
            "options": [
              "El formato que deseas recibir, como una lista de 5 pasos o un correo corto",
              "El modelo de tu impresora",
              "La velocidad de tu internet"
            ],
            "answer": 0,
            "explain": "El resultado describe la forma de la respuesta, por ejemplo viñetas o un mensaje breve.",
            "hint": "Piensa en el formato en que quieres ver la respuesta."
          },
          {
            "q": "¿Cuál petición es más clara?",
            "options": [
              "\"Escribe un recordatorio de 4 oraciones para una clase gratuita en tono cálido y sencillo, como mensaje de texto.\"",
              "\"Escribe algo sobre una clase.\"",
              "\"Ayuda.\""
            ],
            "answer": 0,
            "explain": "La primera incluye Meta, Contexto, Restricciones (4 oraciones, tono cálido) y Resultado (mensaje de texto).",
            "hint": "Elige la petición que incluye meta, contexto, límites y formato."
          },
          {
            "q": "¿Una buena petición requiere perfección en el primer intento?",
            "options": [
              "No — es comunicación clara seguida de ajustes",
              "Sí — solo tienes una oportunidad",
              "Sí — cualquier error de ortografía rompe la herramienta"
            ],
            "answer": 0,
            "explain": "Hacer peticiones es un proceso de ida y vuelta, no un examen de un solo intento.",
            "hint": "Comunicación clara + pequeños ajustes siempre ganan."
          }
        ]
      },
      {
        "id": "l3-conversation",
        "instructorId": "joseph",
        "kicker": "Lección 3 · Teatro",
        "title": "La conversación es el superpoder",
        "dur": "0:28",
        "desc": "Mejora las respuestas con preguntas de seguimiento en lugar de buscar la petición perfecta.",
        "href": "building/theater.html",
        "linkLabel": "Abrir Teatro →",
        "bg": "../assets/building/theater-scene.webp",
        "pose": "explain",
        "chunks": [
          {
            "title": "Trata la IA como un diálogo",
            "pose": "explain",
            "lines": [
              "No necesitas una primera pregunta perfecta. Trata la conversación como un diálogo con un ayudante.",
              "Empieza de forma sencilla, lee lo que responde y guía el siguiente paso poco a poco."
            ],
            "help": "En lugar de pasar diez minutos escribiendo una petición gigante, envía una pregunta corta y mejórala con seguimientos.",
            "check": {
              "question": "¿Por qué un diálogo de ida y vuelta suele ser mejor que intentar escribir una sola petición gigante?",
              "options": [
                "Cada seguimiento acerca la respuesta a lo que realmente necesitas",
                "Los asistentes de IA solo pueden leer cinco palabras a la vez",
                "Las preguntas de seguimiento cuestan menos dinero"
              ],
              "answer": 0,
              "rightWhy": "Los seguimientos te permiten ver qué falta y guiar al asistente directo hacia un resultado útil.",
              "wrongWhy": "El poder del diálogo es que cada pregunta de seguimiento moldea la respuesta hacia tu meta real.",
              "hint": "Piensa en cómo conversar ida y vuelta te ayuda a afinar una respuesta."
            }
          },
          {
            "title": "Tres seguimientos sencillos que siempre ayudan",
            "pose": "thumbsup",
            "lines": [
              "Guarda estos tres seguimientos rápidos: \"Hazlo más corto\", \"Explícalo con palabras más sencillas\" y \"Dame un ejemplo de la vida real.\"",
              "Cada seguimiento convierte un texto difícil en algo claro que de verdad puedes usar."
            ],
            "help": "Cuando una respuesta se sienta complicada, pide: \"Usa palabras más sencillas y dame un ejemplo cotidiano.\"",
            "check": {
              "question": "El asistente te da una respuesta larga llena de palabras técnicas. ¿Qué seguimiento lo arregla más rápido?",
              "options": [
                "\"Explícalo con palabras más sencillas y dame un ejemplo cotidiano.\"",
                "Copiar y pegar las palabras técnicas aunque no las entiendas",
                "Empezar de cero en otro sitio web"
              ],
              "answer": 0,
              "rightWhy": "Pedir palabras más sencillas y un ejemplo real hace que la respuesta sea clara y práctica de inmediato.",
              "wrongWhy": "Nunca te conformes con un texto confuso — pide al asistente que lo simplifique y agregue un ejemplo cotidiano.",
              "hint": "Usa uno de los tres seguimientos sencillos que Joseph acaba de enseñar."
            }
          }
        ],
        "quiz": [
          {
            "q": "¿Cuál es el \"superpoder\" de la IA de conversación?",
            "options": [
              "Mejorar las respuestas paso a paso con preguntas de seguimiento",
              "No tener que leer nunca la respuesta",
              "Obtener una respuesta perfecta sin ningún seguimiento"
            ],
            "answer": 0,
            "explain": "Las preguntas de seguimiento transforman un primer borrador normal en un gran resultado.",
            "hint": "Está en el título de la lección: ¡la conversación!"
          },
          {
            "q": "¿Qué seguimiento ayuda cuando una respuesta es demasiado larga?",
            "options": [
              "\"Resúmelo en tres puntos cortos.\"",
              "\"Escribe cinco páginas más.\"",
              "\"Olvídalo.\""
            ],
            "answer": 0,
            "explain": "Pedir una extensión más corta o viñetas recorta rápidamente una respuesta larga.",
            "hint": "Pide directamente la versión más corta que necesitas."
          },
          {
            "q": "¿Qué seguimiento ayuda cuando una explicación suena demasiado abstracta?",
            "options": [
              "\"Dame un ejemplo de la vida real.\"",
              "\"Usa vocabulario más difícil.\"",
              "\"Quita todos los ejemplos.\""
            ],
            "answer": 0,
            "explain": "Un ejemplo cotidiano conecta una idea abstracta con algo conocido.",
            "hint": "Los ejemplos hacen concretas las ideas difíciles."
          },
          {
            "q": "Si el asistente malinterpreta parte de tu pregunta, ¿qué debes hacer?",
            "options": [
              "Aclarar la parte que faltó en tu siguiente mensaje",
              "Suponer que el tema es imposible",
              "Quedarte con la respuesta equivocada"
            ],
            "answer": 0,
            "explain": "Solo aclara el detalle en tu siguiente mensaje para que el asistente ajuste su respuesta.",
            "hint": "Trátalo como una conversación normal: aclara y sigue."
          },
          {
            "q": "¿Quién mantiene el control de la conversación?",
            "options": [
              "Tú — el estudiante",
              "Solo el asistente de IA",
              "Un maestro humano que debe aprobar cada mensaje"
            ],
            "answer": 0,
            "explain": "Tú decides qué preguntar después, qué cambiar y cuándo el resultado está listo.",
            "hint": "Tú siempre llevas el volante."
          }
        ]
      },
      {
        "id": "l4-voice",
        "instructorId": "joseph",
        "kicker": "Lección 4 · Biblioteca",
        "title": "Voz y accesibilidad",
        "dur": "0:28",
        "desc": "Usa la voz o el dictado cuando estén disponibles y protege tu información privada.",
        "href": "accessibility.html",
        "linkLabel": "Ver opciones de accesibilidad →",
        "bg": "../assets/building/library-scene.webp",
        "pose": "thumbsup",
        "chunks": [
          {
            "title": "Haz que la IA sea cómoda para tus ojos, oídos y manos",
            "pose": "wave",
            "lines": [
              "Escribir no es la única forma de usar la IA. Muchos teléfonos y computadoras permiten hablar tu pregunta en voz alta y escuchar la respuesta.",
              "También puedes ajustar el tamaño del texto, el contraste, la velocidad de la voz y los subtítulos en vivo para aprender a tu propio ritmo."
            ],
            "help": "Tu teléfono o navegador ya tiene herramientas integradas: dictado por micrófono, letra más grande y lectura en voz alta.",
            "check": {
              "question": "Si escribir en una pantalla pequeña resulta incómodo, ¿qué puedes usar en su lugar?",
              "options": [
                "Dictado por voz, texto más grande, audio y subtítulos",
                "Dejar de usar la IA en el teléfono",
                "Pedirle a un desconocido que escriba tus preguntas privadas"
              ],
              "answer": 0,
              "rightWhy": "La voz, la letra grande y los subtítulos hacen que la IA sea accesible y cómoda en cualquier dispositivo.",
              "wrongWhy": "No necesitas rendirte ni darle tu teléfono a un desconocido — las herramientas de voz, texto grande y subtítulos están ahí para ayudarte.",
              "hint": "Busca las herramientas de accesibilidad integradas que mencionó Joseph."
            }
          },
          {
            "title": "Protege tu información privada — escrita o hablada",
            "pose": "explain",
            "lines": [
              "Ya sea que escribas o hables en voz alta, las reglas de privacidad son exactamente las mismas.",
              "Nunca compartas contraseñas, códigos de seguridad de un solo uso, números de Seguro Social ni números privados de banco o tarjeta en un chat de IA."
            ],
            "help": "Regla práctica: si no lo escribirías en una postal, no lo escribas ni lo digas en un chat de IA.",
            "check": {
              "question": "¿Qué dato NUNCA debes escribir ni dictar a un asistente de IA?",
              "options": [
                "Tu contraseña bancaria o un código de seguridad de un solo uso",
                "Una petición para una lista del supermercado",
                "Una pregunta sobre cómo organizar un volante comunitario"
              ],
              "answer": 0,
              "rightWhy": "Las contraseñas, códigos de seguridad y números financieros privados siempre deben quedarse fuera de los chats de IA.",
              "wrongWhy": "Las listas de compras y volantes comunitarios son seguros. Las contraseñas y códigos nunca deben compartirse.",
              "hint": "Elige el dato que protege tus cuentas privadas."
            }
          }
        ],
        "quiz": [
          {
            "q": "¿Escribir es la única manera de hacer una pregunta a un asistente de IA?",
            "options": [
              "No — muchos dispositivos permiten hablar tu pregunta y escuchar la respuesta",
              "Sí — la voz nunca funciona con la IA",
              "Sí — solo funcionan los teclados de escritorio"
            ],
            "answer": 0,
            "explain": "La mayoría de los teléfonos y computadoras ofrecen dictado por voz y lectura en audio.",
            "hint": "Piensa en el micrófono y la bocina de tu teléfono."
          },
          {
            "q": "¿Qué ajustes ayudan a aprender con más comodidad?",
            "options": [
              "Texto más grande, alto contraste, voz más lenta y subtítulos en vivo",
              "Texto diminuto con poco contraste",
              "Apagar todos los subtítulos y el audio"
            ],
            "answer": 0,
            "explain": "El tamaño del texto, el contraste, la velocidad de voz y los subtítulos facilitan el aprendizaje.",
            "hint": "Busca las opciones de comodidad y accesibilidad."
          },
          {
            "q": "¿Siguen aplicando las reglas de privacidad cuando usas voz en lugar de escribir?",
            "options": [
              "Sí — tampoco digas contraseñas, códigos ni números financieros privados",
              "No — las palabras habladas siempre son privadas en todas partes",
              "Solo los lunes"
            ],
            "answer": 0,
            "explain": "Las peticiones habladas se convierten en texto y se procesan igual, así que protege tus datos privados.",
            "hint": "Escribir y hablar siguen exactamente la misma regla de privacidad."
          },
          {
            "q": "¿Cuál de estas peticiones es SEGURA para un asistente de IA?",
            "options": [
              "\"Ayúdame a redactar una nota amable de agradecimiento para un voluntario.\"",
              "\"Aquí está mi número de Seguro Social, llena este formulario.\"",
              "\"Aquí está el PIN de mi tarjeta, guárdalo.\""
            ],
            "answer": 0,
            "explain": "Redactar una nota amable sin datos confidenciales es totalmente seguro.",
            "hint": "Elige la petición que no incluye números personales sensibles."
          },
          {
            "q": "¿Por qué CivicAscent incluye voz y subtítulos en vivo en Clase con Joseph?",
            "options": [
              "Para que puedas escuchar, leer a la vez o bajar la velocidad según necesites",
              "Porque los subtítulos son obligatorios por ley en todo blog",
              "Para que la página cargue más lento"
            ],
            "answer": 0,
            "explain": "Combinar voz, subtítulos en vivo y control de velocidad apoya a cada estudiante.",
            "hint": "Ayuda a cada persona a elegir cómo aprende mejor."
          }
        ]
      },
      {
        "id": "l5-work",
        "instructorId": "joseph",
        "kicker": "Lección 5 · Sala de Juegos",
        "title": "Pon la IA a trabajar",
        "dur": "0:39",
        "desc": "Completa una tarea útil de la vida real, verifica la información importante y revisa el resultado.",
        "href": "building/games-room.html",
        "linkLabel": "Abrir Sala de Juegos →",
        "bg": "../assets/building/games-room-scene.webp",
        "pose": "thumbsup",
        "chunks": [
          {
            "title": "Elige una tarea real del día a día",
            "pose": "explain",
            "lines": [
              "La mejor manera de ganar confianza es completar una tarea real cotidiana — como redactar un mensaje claro, organizar una lista semanal o resumir un folleto largo.",
              "Usa tus cuatro partes (Meta, Contexto, Restricciones y Resultado) y mejora el borrador con uno o dos seguimientos rápidos."
            ],
            "help": "Empieza en pequeño: un mensaje de recordatorio de 4 líneas o una lista de 5 pasos es una gran victoria real.",
            "check": {
              "question": "¿Cuál es una manera inteligente de poner la IA a trabajar en una tarea real?",
              "options": [
                "Elegir una tarea cotidiana, dar Meta y Contexto claros y pulir el borrador",
                "Pedirle a la IA que maneje tu vida sin leer lo que escribe",
                "Usar la IA solo para adivinanzas y nunca para tareas prácticas"
              ],
              "answer": 0,
              "rightWhy": "Una tarea cotidiana enfocada, con una petición clara y un ajuste rápido, construye habilidad real.",
              "wrongWhy": "Las tareas prácticas y manejables que tú mismo revisas son la forma más segura y útil de usar la IA.",
              "hint": "Concéntrate en una tarea real con Meta y Contexto claros."
            }
          },
          {
            "title": "Revisa y mantén el control",
            "pose": "thumbsup",
            "lines": [
              "Antes de enviar, imprimir o confiar en un borrador de IA, léelo con calma.",
              "Verifica cada fecha, nombre, cifra y dato, y asegúrate de que suene como tú. La IA es tu asistente — tú siempre tienes el control final."
            ],
            "help": "Tu revisión final en 3 pasos: 1) Los datos coinciden con la fuente, 2) Sin información privada, 3) Suena como tú.",
            "check": {
              "question": "Antes de enviar un mensaje redactado con IA, ¿quién es responsable de revisar los datos y el tono?",
              "options": [
                "Tú — revisa siempre fechas, nombres, datos y tono antes de enviar",
                "Nadie — los borradores de IA se envían sin leer",
                "La persona que recibe el mensaje"
              ],
              "answer": 0,
              "rightWhy": "Tú sigues a cargo de cada mensaje que envías. Una revisión rápida protege tu precisión y tu voz.",
              "wrongWhy": "Nunca envíes un borrador de IA sin leerlo. Revisar fechas, nombres, datos y tono te mantiene en control.",
              "hint": "Recuerda la regla final de Joseph: tú siempre tienes el control final."
            }
          }
        ],
        "quiz": [
          {
            "q": "¿Cuál es una buena tarea cotidiana real para la IA?",
            "options": [
              "Redactar un mensaje claro u organizar una lista de pasos",
              "Adivinar un diagnóstico médico privado sin un doctor",
              "Enviar correos automáticamente sin tu revisión"
            ],
            "answer": 0,
            "explain": "Redactar mensajes y organizar listas son tareas prácticas de bajo riesgo que puedes revisar fácilmente.",
            "hint": "Elige una tarea práctica donde puedas revisar el borrador."
          },
          {
            "q": "¿Qué debes revisar antes de enviar un borrador hecho con IA?",
            "options": [
              "Cada fecha, nombre, cifra, dato y el tono general",
              "Solo la primera palabra",
              "Nada — envíalo de inmediato"
            ],
            "answer": 0,
            "explain": "Revisar fechas, nombres, datos y tono detecta errores antes de que alguien más los vea.",
            "hint": "Comprueba todos los datos clave y asegúrate de que suene como tú."
          },
          {
            "q": "Si un borrador de IA suena rígido y no suena como tú, ¿qué debes hacer?",
            "options": [
              "Editarlo tú mismo o pedir una versión más cálida y sencilla",
              "Enviarlo de todos modos",
              "No volver a escribir mensajes"
            ],
            "answer": 0,
            "explain": "Siempre puedes editar el borrador con tu propia voz o pedir una versión más cálida.",
            "hint": "Tu mensaje debe sonar como tú."
          },
          {
            "q": "Juntando las 5 lecciones, ¿cuál es el flujo más seguro?",
            "options": [
              "Petición clara → seguimientos → proteger privacidad → verificar datos → tú apruebas el resultado final",
              "Compartir contraseñas → saltar revisión → enviar de inmediato",
              "Escribir código → nunca hacer seguimientos → confiar en todo"
            ],
            "answer": 0,
            "explain": "Peticiones claras, seguimiento, privacidad y verificación te mantienen seguro y en control.",
            "hint": "Busca el flujo que combina todos los hábitos de las Lecciones 1 a 5."
          },
          {
            "q": "¿Quién mantiene siempre el control final al usar la IA?",
            "options": [
              "Tú",
              "La herramienta de IA",
              "Nadie"
            ],
            "answer": 0,
            "explain": "La IA es una ayudante, nunca la jefa. Tú siempre apruebas el resultado final.",
            "hint": "Tú siempre tienes el control."
          }
        ]
      }
    ]
  }
};
})();
