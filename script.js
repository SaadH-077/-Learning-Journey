/* ===== script.js — Learning Journey ===== */

// ─── Module Detail Data ───
const moduleData = {
    1: {
        title: 'Module 1 — Microsoft Office Suite',
        subtitle: '6 classes · The digital productivity foundation',
        sections: [
            {
                heading: 'Microsoft Excel',
                items: [
                    'Creating spreadsheets, working with formulas and functions',
                    'Making spreadsheets look professional and printing them',
                    'Managing worksheets, workbooks, tables, data cells, ranges and charts',
                    'Performing operations using formulas and functions',
                    'Data visualization with charts and conditional formatting'
                ]
            },
            {
                heading: 'Microsoft Word',
                items: [
                    'Creating professional-looking reports, multi-column newsletters, résumés and business correspondence',
                    'Managing documents and document collaboration',
                    'Inserting and formatting text and graphic elements',
                    'Managing tables and lists, headers and footers',
                    'Using styles, themes and templates for consistent formatting'
                ]
            },
            {
                heading: 'Microsoft PowerPoint',
                items: [
                    'Creating, saving and presenting a basic presentation',
                    'Applying formatting basics and adding multimedia',
                    'Managing slides and presentations efficiently',
                    'Applying transitions and animations for engagement',
                    'Inserting elements and informative content',
                    'Making presentations more engaging with visual storytelling'
                ]
            },
            {
                heading: 'Microsoft Teams',
                items: [
                    'Learning the basic layout of Microsoft Teams',
                    'Teamsite and channel creation for collaboration',
                    'Setting up calendars and using the chat function',
                    'File sharing and real-time collaboration features'
                ]
            },
            {
                heading: 'Microsoft OneNote',
                items: [
                    'Creating a free Microsoft 365 account',
                    'Exploring sections and pages in OneNote',
                    'Sharing created notes with others',
                    'Organizing digital notebooks for school, work and personal use'
                ]
            }
        ],
        highlight: 'This module laid the foundation for all digital productivity — from building spreadsheets and writing professional documents to designing slide decks and collaborating in Teams.'
    },
    2: {
        title: 'Module 2 — Python Fundamentals',
        subtitle: '6 classes · Core programming concepts',
        sections: [
            {
                heading: 'Python Basics',
                items: [
                    'Python installation and environment setup',
                    'Data Types: int, float, str, bool and type conversion',
                    'Variables, naming conventions and assignment operators',
                    'String operations, slicing and formatting (f-strings)',
                    'Input/Output: reading user input and printing results'
                ]
            },
            {
                heading: 'Data Structures',
                items: [
                    'Lists — ordered, mutable collections with indexing',
                    'Sets — unordered unique elements, set operations',
                    'Dictionaries — key-value pairs, nesting and iteration',
                    'Tuples — immutable sequences, packing/unpacking',
                    'Indexing, slicing and nested data structures'
                ]
            },
            {
                heading: 'Functions & Control Flow',
                items: [
                    'Basic functions: def, parameters, return values',
                    'Advanced functions: *args, **kwargs, lambda, map, filter',
                    'For loops, while loops, nested loops and loop control',
                    'Conditional statements: if/elif/else chains',
                    'List comprehensions and generator expressions'
                ]
            },
            {
                heading: 'Object-Oriented Programming',
                items: [
                    'Classes, objects, __init__ constructors',
                    'Instance attributes and methods',
                    'Inheritance, encapsulation and polymorphism concepts',
                    'Exception handling: try/except/finally blocks',
                    'File handling: reading, writing, appending text and CSV files'
                ]
            },
            {
                heading: 'AI Applications Explored',
                items: [
                    'Flux-1 — text-to-image generation',
                    'Bing Image Creator — DALL-E 3 powered images',
                    'Google Gemini — multimodal AI assistant',
                    'GPT Models: GPT-4o, GPT-4o-Mini and GPT o1 Preview'
                ]
            }
        ],
        highlight: 'Two quizzes were conducted in this module. Both Alia and Sahar demonstrated strong understanding of programming fundamentals — from data types and loops to classes and file handling.'
    },
    3: {
        title: 'Module 3 — Advanced Python & Graphics',
        subtitle: '6 classes · Game development & visual programming',
        sections: [
            {
                heading: 'Advanced Programming',
                items: [
                    'Modular programming — organizing code into reusable modules',
                    'Advanced function techniques and higher-order functions',
                    'Code organization, imports and project structure',
                    'Debugging strategies and error tracing'
                ]
            },
            {
                heading: 'Turtle Graphics',
                items: [
                    'Drawing shapes, patterns and geometric art',
                    'Color control, pen styling and fill operations',
                    'Creating complex visual patterns with loops',
                    'Interactive turtle programs with keyboard input'
                ]
            },
            {
                heading: 'Tkinter GUI Development',
                items: [
                    'Creating windows, frames and widget layouts',
                    'Buttons, labels, entry fields and text widgets',
                    'Event handling and callback functions',
                    'Building interactive desktop applications'
                ]
            },
            {
                heading: 'Pygame Game Development',
                items: [
                    'Game window setup, surfaces and display management',
                    'Sprite creation, movement and collision detection',
                    'Game loops, frame rates and event processing',
                    'Sound effects, score tracking and game states',
                    'Building complete playable games from scratch'
                ]
            },
            {
                heading: 'Hardware & AI Tools',
                items: [
                    'NVIDIA, Intel and AMD microprocessors overview',
                    'NVIDIA GPUs and their role in AI computing',
                    'NVIDIA microchips powering modern AI systems',
                    'GPT-4o Web Citation Tool, Picture Editor and Canvas',
                    'GPT o1 Preview for advanced reasoning',
                    'Meta-LLaMA-3.1-70B-Instruct on HuggingFace',
                    'NVIDIA/LLaMA-3.1-Nemotron-70B-Instruct'
                ]
            }
        ],
        highlight: 'Quiz on Python Graphics — they found it easy! A strong signal of growing confidence and mastery. They went from writing basic functions to building full games in just one module.'
    },
    4: {
        title: 'Module 4 — Computer Vision',
        subtitle: '6 classes · Image processing & hardware fundamentals',
        sections: [
            {
                heading: 'Hardware Fundamentals',
                items: [
                    'CPU vs GPU — architecture differences and use cases',
                    'Why GPUs are essential for AI and parallel processing',
                    'NVIDIA microprocessors and the CUDA ecosystem',
                    'Intel processors — strengths in general computing',
                    'Razer microprocessors — gaming and edge computing'
                ]
            },
            {
                heading: 'What is Computer Vision?',
                items: [
                    'Understanding how machines "see" and interpret images',
                    'Real-world applications: self-driving cars, medical imaging, security',
                    'The role of deep learning in modern computer vision',
                    'Image representation as pixel arrays and tensors'
                ]
            },
            {
                heading: 'Image Processing in Python',
                items: [
                    'Loading, displaying and saving images programmatically',
                    'Modifying images: resize, crop, rotate, flip',
                    'Color space conversions (RGB, grayscale, HSV)',
                    'Pixel manipulation and drawing on images'
                ]
            },
            {
                heading: 'Data Annotation',
                items: [
                    'Why annotation is critical for training AI models',
                    'Bounding boxes, segmentation masks and keypoints',
                    'Labeling tools and workflows for ML datasets',
                    'Quality control in annotation pipelines'
                ]
            },
            {
                heading: 'CV Filters & Detection',
                items: [
                    'CV Filters and Filter Banks — edge detection, blur, sharpen',
                    'Gaussian, Sobel and Laplacian filter operations',
                    'Colour Detection Filters — isolating specific colors in images',
                    'HSV-based color masking and thresholding',
                    'Motion Detection Filter — identifying movement between frames',
                    'Frame differencing and background subtraction techniques'
                ]
            }
        ],
        highlight: 'This module bridged the gap between hardware understanding and hands-on image processing — from understanding why NVIDIA GPUs matter to actually building colour detection and motion detection systems in Python.'
    },
    5: {
        title: 'Module 5 — Intro to AI, ML & Deep Learning',
        subtitle: '6 classes · The modern AI landscape',
        sections: [
            {
                heading: 'NLP Fundamentals',
                items: [
                    'What is Natural Language Processing?',
                    'Text processing basics and preprocessing pipelines',
                    'Tokenization — English and multilingual approaches',
                    'Stop words removal and word frequency analysis',
                    'Stemming and lemmatization for text normalization'
                ]
            },
            {
                heading: 'NLP Techniques',
                items: [
                    'Parts of Speech (POS) Tagging — identifying word roles',
                    'Named Entity Recognition (NER) — extracting people, places, organizations',
                    'Sentiment Analysis — determining positive/negative/neutral tone',
                    'Translation and multilingual NLP capabilities'
                ]
            },
            {
                heading: 'Multi-Agent Systems',
                items: [
                    'What are multi-agent systems and their applications',
                    'Agent communication, cooperation and competition',
                    'Real-world examples: robotics, traffic systems, game AI'
                ]
            },
            {
                heading: 'Deep Learning History & Models',
                items: [
                    'A brief history of deep learning from 1998 to the present day',
                    'Key milestones: LeNet, AlexNet, ResNet, Transformers, GPT',
                    'CLIP — vision-language model connecting images and text',
                    'LSTM — long short-term memory for sequence learning',
                    'AI tools like Scribble AI, free image generators and educational websites'
                ]
            },
            {
                heading: 'Modern AI LLMs Explored',
                items: [
                    'Grok — xAI\'s real-time conversational model',
                    'Gemini — Google\'s multimodal AI assistant',
                    'GPT-4.5 — OpenAI\'s latest advancement',
                    'Claude — Anthropic\'s thoughtful AI assistant',
                    'Perplexity — AI-powered search with citations'
                ]
            }
        ],
        highlight: '"Despite their age, I\'m genuinely happy to see how well they\'ve progressed. They\'re now familiar with the terminology and are able to identify concepts accurately and relate them to past lessons. They\'ve started building a solid mental model of how AI systems work."'
    },
    6: {
        title: 'Module 6 — RAG, Chatbots & LLMs',
        subtitle: '6 classes · Building an AI chatbot from scratch',
        sections: [
            {
                heading: '1. Embeddings',
                items: [
                    'What are embeddings and why they\'re needed',
                    'Generating embeddings using HuggingFace (HuggingFaceEmbeddings)',
                    'OpenAI embeddings (text-embedding-ada-002)',
                    'Sentence Transformers for semantic similarity'
                ]
            },
            {
                heading: '2. Vector Databases',
                items: [
                    'Introduction to vector databases and why they\'re used',
                    'Pinecone — fully managed cloud vector DB',
                    'FAISS — Facebook\'s GPU-accelerated similarity search',
                    'ChromaDB — open-source, runs locally',
                    'Storing vectors and performing similarity search'
                ]
            },
            {
                heading: '3. Retrievers',
                items: [
                    'What is a retriever and its role in RAG',
                    'Dense Retrieval — using embeddings for semantic search',
                    'Sparse Retrieval — BM25, TF-IDF keyword matching',
                    'Implementing a retriever in the RAG pipeline'
                ]
            },
            {
                heading: '4. Large Language Models',
                items: [
                    'Role of LLMs in RAG — generating answers from context',
                    'Connecting LLMs with retrieval for grounded responses',
                    'LLMs used: GPT Models, Mistral-7B, Falcon-7B',
                    'Prompt engineering — crafting effective instructions',
                    'Temperature and response control for output quality'
                ]
            },
            {
                heading: '5. RAG Pipeline',
                items: [
                    'Step-by-step breakdown of the full RAG architecture',
                    'How documents are chunked, embedded and stored',
                    'How queries trigger retrieval and feed into the LLM',
                    'RAG vs Traditional Chatbots — key differences'
                ]
            },
            {
                heading: '6. AI Chatbot Project',
                items: [
                    'Data preparation using real university PDFs',
                    'Creating a vector store from document chunks',
                    'Implementing a retriever for relevant passage lookup',
                    'Connecting to an LLM for answer generation',
                    'Building a complete chat interface'
                ]
            }
        ],
        highlight: 'The capstone of this module was building a fully functional AI chatbot — from raw PDF documents all the way through to a working chat interface. A complete end-to-end AI project.'
    },
    7: {
        title: 'Module 7 — Natural Language Processing',
        subtitle: '6 classes · Comprehensive text processing & analysis',
        sections: [
            {
                heading: 'Text Processing Fundamentals',
                items: [
                    'What is NLP and why it matters in modern AI',
                    'Text preprocessing pipelines: cleaning, normalizing, transforming',
                    'Regular expressions for pattern matching in text',
                    'Unicode handling for multilingual text'
                ]
            },
            {
                heading: 'Tokenization',
                items: [
                    'Word tokenization — splitting text into individual words',
                    'Sentence tokenization — splitting text into sentences',
                    'Subword tokenization (BPE, WordPiece) used by modern LLMs',
                    'Multilingual tokenization — handling English, Arabic, Urdu and more'
                ]
            },
            {
                heading: 'Text Normalization',
                items: [
                    'Stop words — identifying and removing common filler words',
                    'Word frequencies — counting and analyzing term distributions',
                    'Stemming — reducing words to root form (e.g., "running" → "run")',
                    'Lemmatization — dictionary-based normalization with context awareness'
                ]
            },
            {
                heading: 'Advanced NLP Techniques',
                items: [
                    'Parts of Speech (POS) Tagging — noun, verb, adjective, adverb identification',
                    'Named Entity Recognition (NER) — extracting people, places, dates, organizations',
                    'Sentiment Analysis — classifying text as positive, negative or neutral',
                    'Translation and multilingual NLP — bridging language barriers with AI'
                ]
            }
        ],
        highlight: 'This module gave a thorough grounding in how computers process and understand human language — from splitting text into tokens to understanding sentiment and extracting named entities across multiple languages.'
    },
    8: {
        title: 'Module 8 — Deep Learning & Reinforcement Learning',
        subtitle: '6 classes · Advanced AI concepts & Gemini deep dive',
        sections: [
            {
                heading: 'Recap & Comprehensive Testing',
                items: [
                    'Comprehensive test covering all previous 3 modules',
                    'Alia scored 57/70 and Sahar scored 61/70',
                    'Very encouraging progress demonstrating retention and understanding',
                    'Quiz discussion and areas for improvement'
                ]
            },
            {
                heading: 'Chatbots vs LLMs',
                items: [
                    'Deep dive into the fundamental differences',
                    'Rule-based chatbots vs neural language models',
                    'When to use a chatbot vs when you need an LLM',
                    'Architecture comparison: decision trees vs transformer networks'
                ]
            },
            {
                heading: 'Gemini Deep Dive',
                items: [
                    'Detailed breakdown of Google\'s Gemini architecture',
                    'Gemini 2.5 Flash — optimized for speed and efficiency',
                    'Gemini 2.5 Pro — maximum capability for complex tasks',
                    'How Gemini compares to GPT-4o and Claude',
                    'Mini report-writing activity based on Gemini analysis'
                ]
            },
            {
                heading: 'Reinforcement Learning',
                items: [
                    'What is Reinforcement Learning and how it differs from supervised/unsupervised',
                    'Q-Learning — how AI learns from reward and punishment',
                    'Key concepts: Agent, Environment, State, Action, Reward',
                    'Exploration vs exploitation trade-off',
                    'Real-world applications: game AI, robotics, recommendation systems'
                ]
            },
            {
                heading: 'Multi-Agent Systems',
                items: [
                    'What are multi-agent systems and their applications',
                    'Agent communication protocols and cooperation strategies',
                    'Competitive and cooperative agent behaviors',
                    'Examples: autonomous vehicles, swarm robotics, market simulations'
                ]
            }
        ],
        highlight: '"I\'m genuinely pleased with how both Alia and Sahar are progressing. They not only understand the terminology but are now starting to apply concepts independently."'
    },
    9: {
        title: 'Module 9 — SQL, Web Dev, Research, Careers & Cloud',
        subtitle: '6 classes · A comprehensive toolkit for the real world',
        sections: [
            {
                heading: 'Week 1–2: Databases & SQL',
                items: [
                    'Fundamentals of database design — conceptual, logical and physical models',
                    'Introduction to MySQL and relational databases',
                    'Relationship schemas and why they matter',
                    'Basic SQL: SELECT, FROM, WHERE, ORDER BY',
                    'Types of JOINs: Inner, Left, Right, Outer',
                    'Creating tables and inserting values',
                    'Primary keys and foreign keys — data integrity'
                ]
            },
            {
                heading: 'Week 2: Vercel V0',
                items: [
                    'Understanding Vercel and how it simplifies web deployment',
                    'How developers use V0 for AI-driven frontend scaffolding',
                    'Describing a UI in natural language and getting React/Next.js code'
                ]
            },
            {
                heading: 'Week 3: AI-Powered Creative Tools',
                items: [
                    'Lovable.dev — full-stack AI app builder from plain English',
                    'Presenti.ai — generating slide decks from text, PDFs and mind maps',
                    'How AI is transforming creative workflows'
                ]
            },
            {
                heading: 'Week 4: Code Editors vs Code Assistants',
                items: [
                    'Cursor — AI-native code editor with built-in intelligence',
                    'VS Code — the world\'s most popular extensible code editor',
                    'What a code editor does vs what a code assistant adds',
                    'Practical differences between writing code and AI-assisted coding'
                ]
            },
            {
                heading: 'Week 4: Research Tools',
                items: [
                    'SciSpace — AI literature reviews, manuscript drafting and citation generation',
                    'Scite — Smart Citations showing support/contradiction across 200M+ sources',
                    'ChatPDF — upload and chat with any PDF document (10M+ users)',
                    'Consensus — search 250M+ papers, see where literature agrees/disagrees',
                    'Whimsical — flowcharts, wireframes and mind maps',
                    'PubMed & Google Scholar — academic research databases',
                    'How to conduct independent literature reviews'
                ]
            },
            {
                heading: 'Week 5: Careers in Tech',
                items: [
                    'Data Scientist — statistics, Python, ML, data storytelling',
                    'Software Engineer — building applications and systems',
                    'AI/ML Engineer — designing and deploying AI models',
                    'Skills and pathways for each career track',
                    'Matching personal interests to potential career paths'
                ]
            },
            {
                heading: 'Week 6: Cloud Platforms',
                items: [
                    'What the cloud is and why businesses use it',
                    'On-premise vs cloud infrastructure trade-offs',
                    'AWS — 200+ services, the world\'s largest cloud provider',
                    'Google Cloud — strong in AI/ML with Vertex AI and BigQuery',
                    'Microsoft Azure — enterprise integration, 60+ global regions',
                    'Oracle Cloud — autonomous database, competitive pricing'
                ]
            }
        ],
        highlight: '"They now understand not just how to use tools, but also where they fit into the bigger picture of technology and careers." This packed module covered SQL, web development, research skills, career planning and cloud platforms in 6 weeks.'
    },
    10: {
        title: 'Module 10 — Latest Advancements in AI',
        subtitle: '6 classes · The cutting edge of artificial intelligence',
        sections: [
            {
                heading: 'Reasoning & Frontier Models',
                items: [
                    'GPT-4.5 — OpenAI\'s latest with improved reasoning and reduced hallucination',
                    'GPT o1 and o3 — chain-of-thought reasoning models',
                    'DeepSeek-R1 — rivaling top models at a fraction of the cost',
                    'How reasoning models "think step by step" before answering'
                ]
            },
            {
                heading: 'Next-Gen Conversational AI',
                items: [
                    'Grok — xAI\'s real-time model with X (Twitter) data access',
                    'Claude — Anthropic\'s thoughtful, safety-focused assistant',
                    'Perplexity — AI search engine with real-time citations',
                    'Gemini 2.5 — Google\'s multimodal powerhouse (Flash and Pro)',
                    'Microsoft Copilot — AI integrated into Windows, Edge and Office'
                ]
            },
            {
                heading: 'Text-to-Video Generation',
                items: [
                    'Sora — OpenAI\'s text-to-video model generating realistic HD clips',
                    'Runway Gen-4.5 — professional creative AI for filmmakers',
                    'Pika — video creation and editing with simple text commands',
                    'Synthesia — 240+ AI avatars speaking 160+ languages',
                    'Hailuo AI — MiniMax\'s fluid video generation model',
                    'Kling AI — Kuaishou\'s competitor with impressive motion quality'
                ]
            },
            {
                heading: 'AI Music Generation',
                items: [
                    'Suno — generate full songs with vocals and instruments from text',
                    'Udio — describe any song and get it created by AI',
                    'SOUNDRAW — 100% copyright-safe AI music, royalty-free forever',
                    'How AI is democratizing music creation for everyone'
                ]
            },
            {
                heading: 'AI Presentations & Productivity',
                items: [
                    'Gamma — 50M+ users, AI creates presentations, websites and documents',
                    'Beautiful.ai — Smart Slides auto-design professional decks',
                    'Presenti.ai — turns PDFs and mind maps into polished slides',
                    'How AI is transforming knowledge work and creative output'
                ]
            },
            {
                heading: 'The Future: AI Agents & Beyond',
                items: [
                    'AI agents that plan, execute and iterate autonomously',
                    'Multimodal AI — models that see, hear, read and create',
                    'Open-source vs proprietary model ecosystems',
                    'The evolving AI landscape and what it means for students',
                    'Ethics, safety and responsible AI development'
                ]
            }
        ],
        highlight: 'This final module brought everything full circle — connecting the fundamentals learned in earlier modules to the cutting edge of AI technology. From text-to-video to AI music to autonomous agents, Alia and Sahar now understand where the entire field is heading.'
    }
};

// ─── Particle Canvas ───
(function initParticles() {
    const canvas = document.getElementById('particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let w, h;

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const count = Math.min(60, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * w, y: Math.random() * h,
            vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
            r: Math.random() * 1.5 + .5
        });
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        particles.forEach((p, i) => {
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
            if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(99,102,241,.35)'; ctx.fill();
            for (let j = i + 1; j < particles.length; j++) {
                const dx = p.x - particles[j].x, dy = p.y - particles[j].y;
                const d = Math.sqrt(dx * dx + dy * dy);
                if (d < 120) {
                    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(99,102,241,${.08 * (1 - d / 120)})`;
                    ctx.stroke();
                }
            }
        });
        requestAnimationFrame(draw);
    }
    draw();
})();

// ─── Navbar Scroll ───
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ─── Mobile Nav Toggle ───
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('open');
    });
});

// ─── Counter Animation ───
function animateCounters() {
    document.querySelectorAll('.stat-number').forEach(el => {
        const target = +el.dataset.target;
        const duration = 2000;
        const start = performance.now();
        function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * ease);
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    });
}
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { animateCounters(); heroObserver.disconnect(); } });
}, { threshold: 0.3 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) heroObserver.observe(heroStats);

// ─── Search & Filter ───
const searchInput = document.getElementById('searchInput');
const searchClear = document.getElementById('searchClear');
const filterTags = document.querySelectorAll('.filter-tag');
const moduleCards = document.querySelectorAll('.module-card');
let activeFilter = 'all';

function filterAndSearch() {
    const query = searchInput.value.toLowerCase().trim();
    searchClear.classList.toggle('visible', query.length > 0);
    let visibleCount = 0;
    moduleCards.forEach(card => {
        const cat = card.dataset.category;
        const keywords = (card.dataset.keywords || '') + ' ' + card.textContent;
        const matchesFilter = activeFilter === 'all' || cat === activeFilter;
        const matchesSearch = !query || keywords.toLowerCase().includes(query);
        const visible = matchesFilter && matchesSearch;
        card.classList.toggle('hidden', !visible);
        if (visible) visibleCount++;
    });
}

filterTags.forEach(tag => {
    tag.addEventListener('click', () => {
        filterTags.forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
        activeFilter = tag.dataset.filter;
        filterAndSearch();
    });
});

searchInput.addEventListener('input', filterAndSearch);
searchClear.addEventListener('click', () => {
    searchInput.value = '';
    filterAndSearch();
    searchInput.focus();
});

// Keyboard shortcut: / to focus search
document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput) {
        e.preventDefault();
        searchInput.focus();
        searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (e.key === 'Escape') {
        if (modalOverlay.classList.contains('active')) closeModal();
        else if (document.activeElement === searchInput) searchInput.blur();
    }
});

// ─── Module Detail Modal ───
const modalOverlay = document.getElementById('modalOverlay');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');
const modalHeader = document.getElementById('modalHeader');
const modalBody = document.getElementById('modalBody');

function openModal(moduleNum) {
    const data = moduleData[moduleNum];
    if (!data) return;

    modalHeader.innerHTML = `<h2>${data.title}</h2><p class="modal-subtitle">${data.subtitle}</p>`;

    let bodyHTML = '';
    data.sections.forEach(section => {
        bodyHTML += `<h3><i class="fas fa-chevron-right" style="font-size:.7rem;margin-right:8px;opacity:.5"></i>${section.heading}</h3><ul>`;
        section.items.forEach(item => { bodyHTML += `<li>${item}</li>`; });
        bodyHTML += '</ul>';
    });
    if (data.highlight) {
        bodyHTML += `<div class="modal-highlight">${data.highlight}</div>`;
    }
    modalBody.innerHTML = bodyHTML;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    modal.scrollTop = 0;
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Attach to expand buttons
document.querySelectorAll('.card-expand-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = e.target.closest('.module-card');
        const moduleNum = card?.dataset.module;
        if (moduleNum) openModal(+moduleNum);
    });
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

// ─── Tools Filter ───
const toolFilterBtns = document.querySelectorAll('.tool-filter-btn');
const toolCards = document.querySelectorAll('.tool-card');
const toolsCount = document.getElementById('toolsCount');

function filterTools(category) {
    let count = 0;
    toolCards.forEach(card => {
        const cat = card.dataset.toolCat;
        const visible = category === 'all' || cat === category;
        card.classList.toggle('hidden', !visible);
        if (visible) count++;
    });
    if (toolsCount) toolsCount.textContent = `Showing ${count} of ${toolCards.length} tools`;
}

toolFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        toolFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterTools(btn.dataset.toolFilter);
    });
});

// Initialize tools count
filterTools('all');

// ─── Scroll Animations ───
const fadeEls = document.querySelectorAll(
    '.module-card, .timeline-item, .tool-card, .achievement-card, .section-header'
);
fadeEls.forEach(el => el.classList.add('fade-in'));

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            scrollObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => scrollObserver.observe(el));

// ─── Back to Top ───
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
});
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── Smooth anchor scrolling ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
