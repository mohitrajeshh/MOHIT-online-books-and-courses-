(() => {
  'use strict';

  /* =========================================================================
     Online Book Store — Zero-Dependency Static JavaScript (ES6+)
     Works directly on GitHub Pages, Hostinger, or any static host with no
     React, Node.js, framework, or build step.
     ========================================================================= */

  const STORE_NAME = 'Online Book Store';
  const STORE_EMAIL = 'mohitrajeshh@gmail.com';
  const STORE_UPI_ID = 'onlinebookstore@upi';
  // Optional: set an external HTTPS OTP backend base URL (e.g. Cloudflare Worker / serverless API)
  // to enable live server-sent SMS/Email 6-digit OTPs. Leave empty for pure static GitHub Pages.
  const OTP_API_BASE = '';
  const FREE_SHIPPING_THRESHOLD = 599;
  const PHYSICAL_SHIPPING_FEE = 49;

  const STORAGE_KEYS = {
    books: 'obs_static_books_v1',
    courses: 'obs_static_courses_v1',
    services: 'obs_static_services_v1',
    orders: 'obs_static_orders_v1',
    cart: 'obs_static_cart_v1',
    adminCred: 'obs_static_admin_cred_v1',
  };

  const BOOK_CATEGORIES = [
    'Self-Help & Personal Growth',
    'Business, Wealth & Startups',
    'Indian Literature & Classics',
    'Technology, Science & Mind',
  ];

  const COURSE_CATEGORIES = [
    'Development & Tech',
    'Finance & Investing',
    'Marketing & Design',
    'Career & Communication',
  ];

  const SERVICE_CATEGORIES = ['Mentorship', 'Consulting', 'Tech Setup'];

  const CATEGORY_NOTES = {
    'Self-Help & Personal Growth':
      'Actionable habits, clear thinking, and calm personal growth for everyday Indian readers.',
    'Business, Wealth & Startups':
      'Timeless lessons on money, entrepreneurship, and building enduring companies.',
    'Indian Literature & Classics':
      'Unforgettable voices, biographies, and epic storytelling rooted in depth and wisdom.',
    'Technology, Science & Mind':
      'Essential guides to human history, software engineering, and resilient psychology.',
  };

  const INDIAN_STATES = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Delhi (NCT)', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh',
    'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra',
    'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry',
    'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  ];

  const FORMAT_LABELS = {
    physical: 'Physical Book',
    pdf: 'PDF Format',
    combo: 'Physical + PDF Combo',
  };

  const ORDER_STATUSES = ['Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];

  const olCover = (isbn) => `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`;

  const INITIAL_BOOKS = [
    {
      id: 'atomic-habits', isbn: '9780735211292', title: 'Atomic Habits',
      subtitle: 'An Easy & Proven Way to Build Good Habits & Break Bad Ones', author: 'James Clear',
      category: 'Self-Help & Personal Growth', language: 'English', pages: 320,
      publisher: 'Penguin Random House', year: 2018, coverUrl: olCover('9780735211292'),
      coverColor: '#F3EFE4', coverAccent: '#B58B3B', coverTextColor: '#1E1D1A',
      summary: 'A practical system showing how tiny 1% daily improvements compound into remarkable results over time, built around environment design and identity shifts.',
      whoShouldRead: 'Ideal for students, working professionals, and anyone struggling to stay consistent with study, fitness, or career goals.',
      keyTakeaways: ['The Four Laws of Behavior Change for everyday routines', 'How to replace willpower with friction-free systems', 'Habit stacking and tracking templates that stick'],
      physicalPrice: 449, pdfPrice: 149, comboPrice: 529, stock: 28, binding: 'Paperback',
    },
    {
      id: 'psychology-of-money', isbn: '9780857197689', title: 'The Psychology of Money',
      subtitle: 'Timeless Lessons on Wealth, Greed, and Happiness', author: 'Morgan Housel',
      category: 'Self-Help & Personal Growth', language: 'English', pages: 256,
      publisher: 'Jaico Publishing House', year: 2020, coverUrl: olCover('9780857197689'),
      coverColor: '#EAECE8', coverAccent: '#1E4639', coverTextColor: '#16211D',
      summary: 'Nineteen short stories exploring why doing well with money depends far more on calm behavior and patience than on spreadsheets or stock tips.',
      whoShouldRead: 'Best for young earners in India, SIP investors, freelancers, and families looking to build stress-free long-term wealth.',
      keyTakeaways: ['Why compounding rewards patience over chasing quick returns', 'The difference between being rich and staying wealthy', 'Setting a clear definition of "enough" in personal finance'],
      physicalPrice: 349, pdfPrice: 129, comboPrice: 429, stock: 34, binding: 'Paperback',
    },
    {
      id: 'ikigai', isbn: '9780143130727', title: 'Ikigai',
      subtitle: 'The Japanese Secret to a Long and Happy Life', author: 'Héctor García & Francesc Miralles',
      category: 'Self-Help & Personal Growth', language: 'English', pages: 208,
      publisher: 'Penguin India', year: 2017, coverUrl: olCover('9780143130727'),
      coverColor: '#D8E5E8', coverAccent: '#235A6B', coverTextColor: '#152A33',
      summary: 'Draws from interviews with Okinawa’s longest-living residents to reveal calm daily habits around purpose, movement, community, and flow.',
      whoShouldRead: 'Recommended for readers feeling burned out, career switchers seeking purpose, and beginners starting a mindful reading habit.',
      keyTakeaways: ['Practical steps to enter deep focus ("flow") at work', 'Simple nutrition and movement principles from Okinawa', 'Building resilient friendships and unhurried mornings'],
      physicalPrice: 329, pdfPrice: 119, comboPrice: 399, stock: 4, binding: 'Hardcover',
    },
    {
      id: 'deep-work', isbn: '9781455586691', title: 'Deep Work',
      subtitle: 'Rules for Focused Success in a Distracted World', author: 'Cal Newport',
      category: 'Self-Help & Personal Growth', language: 'English', pages: 304,
      publisher: 'Grand Central Publishing', year: 2016, coverUrl: olCover('9781455586691'),
      coverColor: '#1E2C45', coverAccent: '#E2B857', coverTextColor: '#F7F5EF',
      summary: 'A sharp blueprint for reclaiming uninterrupted concentration so you can master hard skills faster and produce high-value work in fewer hours.',
      whoShouldRead: 'Essential for UPSC/GATE aspirants, software engineers, researchers, and knowledge workers distracted by constant notifications.',
      keyTakeaways: ['Four scheduling philosophies for deep focus blocks', 'How to quit low-value shallow busywork without guilt', 'Digital minimalism rules to restore attention stamina'],
      physicalPrice: 399, pdfPrice: 139, comboPrice: 479, stock: 19, binding: 'Paperback',
    },
    {
      id: 'rich-dad-poor-dad', isbn: '9781612680194', title: 'Rich Dad Poor Dad',
      subtitle: 'What the Rich Teach Their Kids About Money', author: 'Robert T. Kiyosaki',
      category: 'Business, Wealth & Startups', language: 'English', pages: 336,
      publisher: 'Plata Publishing', year: 1997, coverUrl: olCover('9781612680194'),
      coverColor: '#2D2040', coverAccent: '#E6C25A', coverTextColor: '#FAF7F0',
      summary: 'Contrasts two mindsets about earning and spending, breaking down assets versus liabilities in clear, approachable everyday language.',
      whoShouldRead: 'Great first finance book for college students, first-job holders, and aspiring entrepreneurs beginning their wealth journey.',
      keyTakeaways: ['Distinguishing income-generating assets from liabilities', 'Why financial literacy matters beyond a monthly salary', 'Mindset shifts for owning businesses and investments'],
      physicalPrice: 379, pdfPrice: 129, comboPrice: 449, stock: 22, binding: 'Paperback',
    },
    {
      id: 'zero-to-one', isbn: '9780804139298', title: 'Zero to One',
      subtitle: 'Notes on Startups, or How to Build the Future', author: 'Peter Thiel & Blake Masters',
      category: 'Business, Wealth & Startups', language: 'English', pages: 224,
      publisher: 'Currency', year: 2014, coverUrl: olCover('9780804139298'),
      coverColor: '#1F3A7A', coverAccent: '#F3F3EE', coverTextColor: '#FFFFFF',
      summary: 'Encourages founders to create genuinely original value instead of fighting crowded copycat markets, distilling lessons from building enduring companies.',
      whoShouldRead: 'Tailored for startup founders, product managers, MBA students, and builders looking to launch differentiated ventures in India.',
      keyTakeaways: ['Vertical progress (0 to 1) versus copying existing models', 'The seven questions every enduring business must answer', 'Distribution, sales strategy, and founding team alignment'],
      physicalPrice: 469, pdfPrice: 159, comboPrice: 549, stock: 15, binding: 'Hardcover',
    },
    {
      id: 'think-and-grow-rich', isbn: '9781585424337', title: 'Think and Grow Rich',
      subtitle: 'The Landmark Classic on Personal Achievement', author: 'Napoleon Hill',
      category: 'Business, Wealth & Startups', language: 'English', pages: 320,
      publisher: 'TarcherPerigee', year: 1937, coverUrl: olCover('9781585424337'),
      coverColor: '#5B1F22', coverAccent: '#E0BD6C', coverTextColor: '#FBF7EE',
      summary: 'Distills decades of interviews with self-made builders into timeless principles covering burning desire, persistence, autosuggestion, and mastermind groups.',
      whoShouldRead: 'Built for business owners, sales leaders, and ambitious dreamers seeking classic motivation paired with disciplined goal planning.',
      keyTakeaways: ['Six concrete steps to turn clear goals into action plans', 'The power of surrounding yourself with a mastermind circle', 'Overcoming procrastination and fear of criticism'],
      physicalPrice: 249, pdfPrice: 99, comboPrice: 319, stock: 42, binding: 'Paperback',
    },
    {
      id: 'the-lean-startup', isbn: '9780307887894', title: 'The Lean Startup',
      subtitle: 'How Today’s Entrepreneurs Use Continuous Innovation', author: 'Eric Ries',
      category: 'Business, Wealth & Startups', language: 'English', pages: 336,
      publisher: 'Crown Business', year: 2011, coverUrl: olCover('9780307887894'),
      coverColor: '#1E4C9A', coverAccent: '#F8D46B', coverTextColor: '#FFFFFF',
      summary: 'Replaces risky multi-year guesswork with rapid Build-Measure-Learn loops so teams validate real customer demand before spending big.',
      whoShouldRead: 'Must-read for solo makers, SaaS/app developers, D2C brand founders, and corporate innovation leads.',
      keyTakeaways: ['Launching a Minimum Viable Product (MVP) quickly', 'Validated learning vs. misleading vanity metrics', 'Knowing when to pivot or persevere on product direction'],
      physicalPrice: 499, pdfPrice: 179, comboPrice: 599, stock: 3, binding: 'Paperback',
    },
    {
      id: 'wings-of-fire', isbn: '9788173711466', title: 'Wings of Fire',
      subtitle: 'An Autobiography of A.P.J. Abdul Kalam', author: 'A.P.J. Abdul Kalam & Arun Tiwari',
      category: 'Indian Literature & Classics', language: 'English', pages: 180,
      publisher: 'Universities Press India', year: 1999, coverUrl: olCover('9788173711466'),
      coverColor: '#233142', coverAccent: '#D98E45', coverTextColor: '#FAF6EE',
      summary: 'The inspiring journey of a boy from Rameswaram who rose through humility, teamwork, and scientific rigor to lead India’s space and missile programs.',
      whoShouldRead: 'A timeless gift for Indian school & college students, teachers, engineers, and anyone seeking grounded inspiration.',
      keyTakeaways: ['Resilience through early failures and humble beginnings', 'Servant leadership lessons from Vikram Sarabhai and ISRO', 'Pairing big national dreams with disciplined daily study'],
      physicalPrice: 299, pdfPrice: 99, comboPrice: 359, stock: 50, binding: 'Paperback',
    },
    {
      id: 'palace-of-illusions', isbn: '9781400096206', title: 'The Palace of Illusions',
      subtitle: 'A Retelling of the Mahabharata Through Draupadi’s Eyes', author: 'Chitra Banerjee Divakaruni',
      category: 'Indian Literature & Classics', language: 'English', pages: 384,
      publisher: 'Anchor Books', year: 2008, coverUrl: olCover('9781400096206'),
      coverColor: '#6C2A3B', coverAccent: '#E3B96A', coverTextColor: '#FAF5EC',
      summary: 'Reimagines the Mahabharata from Panchaali’s intimate perspective — exploring love, duty, fiery pride, and the quiet humanity behind epic legend.',
      whoShouldRead: 'Perfect for lovers of Indian mythology, literary fiction readers, and book clubs seeking rich, unforgettable storytelling.',
      keyTakeaways: ['A nuanced, emotional portrait of Draupadi and Karna', 'Fresh perspective on friendship, dharma, and fate', 'Lush prose suited for unhurried weekend reading'],
      physicalPrice: 399, pdfPrice: 149, comboPrice: 489, stock: 14, binding: 'Paperback',
    },
    {
      id: 'the-alchemist', isbn: '9780062315007', title: 'The Alchemist',
      subtitle: 'A Fable About Following Your Dream', author: 'Paulo Coelho',
      category: 'Indian Literature & Classics', language: 'English', pages: 208,
      publisher: 'HarperOne', year: 1988, coverUrl: olCover('9780062315007'),
      coverColor: '#C57B27', coverAccent: '#1D1813', coverTextColor: '#FFF9EC',
      summary: 'Follows Santiago, a young shepherd traveling across the desert in search of treasure, discovering that the true journey lies in listening to one’s heart.',
      whoShouldRead: 'Beloved by first-time readers, dreamers, travelers, and anyone standing at a personal or creative crossroads.',
      keyTakeaways: ['Listening to intuition when choosing a life path', 'How setbacks often guide us closer to our calling', 'Finding meaning in the present moment, not just destinations'],
      physicalPrice: 289, pdfPrice: 109, comboPrice: 359, stock: 26, binding: 'Paperback',
    },
    {
      id: 'discovery-of-india', isbn: '9780143031031', title: 'The Discovery of India',
      subtitle: 'A Sweeping Portrait of Indian History, Culture & Thought', author: 'Jawaharlal Nehru',
      category: 'Indian Literature & Classics', language: 'English', pages: 656,
      publisher: 'Penguin India', year: 1946, coverUrl: olCover('9780143031031'),
      coverColor: '#3A463B', coverAccent: '#DFB668', coverTextColor: '#F5F3EC',
      summary: 'Written during imprisonment at Ahmednagar Fort, this classic sweeps across Indus Valley origins, classical philosophy, art, and India’s modern awakening.',
      whoShouldRead: 'Highly valuable for UPSC/Civil Services aspirants, history enthusiasts, and readers curious about India’s cultural heritage.',
      keyTakeaways: ['Panoramic narrative from ancient civilization to 1940s India', 'Insights into unity in diversity and philosophical traditions', 'Rich reference foundation for essay and GS preparation'],
      physicalPrice: 549, pdfPrice: 169, comboPrice: 649, stock: 9, binding: 'Paperback',
    },
    {
      id: 'sapiens', isbn: '9780062316097', title: 'Sapiens',
      subtitle: 'A Brief History of Humankind', author: 'Yuval Noah Harari',
      category: 'Technology, Science & Mind', language: 'English', pages: 464,
      publisher: 'Harper Perennial', year: 2015, coverUrl: olCover('9780062316097'),
      coverColor: '#EFECE3', coverAccent: '#B33F2E', coverTextColor: '#1B1A18',
      summary: 'Connects biology, economics, and shared myths to explain how Homo sapiens moved from small foraging bands to global digital civilizations.',
      whoShouldRead: 'Ideal for curious thinkers, university students, and non-fiction fans who love big-picture questions about society and future tech.',
      keyTakeaways: ['How shared stories enabled money, nations, and laws', 'Trade-offs of the Agricultural and Scientific Revolutions', 'Thought-provoking look at happiness and modern progress'],
      physicalPrice: 499, pdfPrice: 179, comboPrice: 599, stock: 17, binding: 'Paperback',
    },
    {
      id: 'clean-code', isbn: '9780132350884', title: 'Clean Code',
      subtitle: 'A Handbook of Agile Software Craftsmanship', author: 'Robert C. Martin',
      category: 'Technology, Science & Mind', language: 'English', pages: 464,
      publisher: 'Prentice Hall', year: 2008, coverUrl: olCover('9780132350884'),
      coverColor: '#1F2429', coverAccent: '#5AA469', coverTextColor: '#F3F5F4',
      summary: 'A classic manual packed with practical refactoring advice on naming, small functions, clean tests, and writing code teammates actually enjoy maintaining.',
      whoShouldRead: 'Designed for B.Tech/CS students, junior developers preparing for interviews, and software engineers leveling up code quality.',
      keyTakeaways: ['Writing self-explanatory names and single-purpose functions', 'Spotting code smells before technical debt piles up', 'Practical unit-testing and error-handling habits'],
      physicalPrice: 699, pdfPrice: 249, comboPrice: 829, stock: 11, binding: 'Paperback',
    },
    {
      id: 'ddia', isbn: '9781449373320', title: 'Designing Data-Intensive Applications',
      subtitle: 'The Big Ideas Behind Reliable, Scalable & Maintainable Systems', author: 'Martin Kleppmann',
      category: 'Technology, Science & Mind', language: 'English', pages: 616,
      publisher: 'O’Reilly Media', year: 2017, coverUrl: olCover('9781449373320'),
      coverColor: '#2B3A42', coverAccent: '#C94E3E', coverTextColor: '#F8F7F4',
      summary: 'Unpacks databases, replication, partitioning, transactions, and distributed streaming systems so engineers can make confident architecture trade-offs.',
      whoShouldRead: 'Built for backend engineers, system design interview candidates, and tech leads working on scalable web services.',
      keyTakeaways: ['Deep clarity on indexes, LSM-trees, and B-trees', 'Understanding consistency, replication lag, and consensus', 'Comparing batch processing vs. real-time event streams'],
      physicalPrice: 899, pdfPrice: 299, comboPrice: 1049, stock: 2, binding: 'Paperback',
    },
    {
      id: 'mans-search-for-meaning', isbn: '9780807014271', title: 'Man’s Search for Meaning',
      subtitle: 'The Classic Tribute to Hope and Resilience', author: 'Viktor E. Frankl',
      category: 'Technology, Science & Mind', language: 'English', pages: 184,
      publisher: 'Beacon Press', year: 1946, coverUrl: olCover('9780807014271'),
      coverColor: '#2A2C30', coverAccent: '#D1A14A', coverTextColor: '#F4F1EA',
      summary: 'Part memoir, part psychological guide showing how discovering personal meaning empowers human resilience even under unimaginable hardship.',
      whoShouldRead: 'Recommended for psychology learners, readers navigating tough transitions, and anyone seeking quiet inner strength.',
      keyTakeaways: ['Choosing your attitude as the ultimate human freedom', 'Foundations of logotherapy and purpose-centered living', 'Why meaning outlasts fleeting comfort or pleasure'],
      physicalPrice: 279, pdfPrice: 99, comboPrice: 349, stock: 0, binding: 'Paperback',
    },
  ];

  const INITIAL_COURSES = [
    {
      id: 'fullstack-web-bootcamp',
      title: 'Complete Web Development: HTML, CSS, JavaScript & React',
      instructor: 'Rohan Kulkarni', category: 'Development & Tech', level: 'Beginner',
      language: 'Hindi + English', duration: '18.5 hrs', lessonCount: 64, rating: 4.8,
      studentsCount: 3420, price: 799, originalPrice: 2499,
      thumbnailUrl: './assets/images/course-web-dev.jpg', coverColor: '#1E2D28', coverAccent: '#D9B36C',
      summary: 'Step-by-step recorded video training covering modern HTML5, CSS layouts, JavaScript fundamentals, React components, and live deployment.',
      whoShouldTake: 'College students, beginners without coding experience, and aspiring frontend developers preparing for internships in India.',
      whatYouLearn: [
        'Build responsive storefronts and dashboards using HTML, CSS & Tailwind',
        'Master modern JavaScript (ES6+), DOM events, and API calls',
        'Create interactive multi-view React projects for your portfolio',
        'Deploy websites live on custom domains with GitHub',
      ],
      curriculum: [
        {
          title: '01. Foundations of the Web',
          lessons: [
            { title: 'How browsers render HTML, CSS, and JavaScript', duration: '12:40', preview: true, notes: 'Understand the DOM tree, styling cascade, and how user clicks trigger JavaScript updates without refreshing the page.' },
            { title: 'Semantic HTML5 pages and accessible forms', duration: '18:20' },
            { title: 'Flexbox and CSS Grid real layout practice', duration: '24:15' },
          ],
        },
        {
          title: '02. JavaScript & Real Projects',
          lessons: [
            { title: 'Variables, functions, arrays, and async/await', duration: '29:05' },
            { title: 'Building a shopping cart and checkout validator', duration: '34:50' },
          ],
        },
        {
          title: '03. React & Deployment',
          lessons: [
            { title: 'Components, props, and clean state architecture', duration: '26:10' },
            { title: 'Launching your portfolio website live', duration: '15:30' },
          ],
        },
      ],
    },
    {
      id: 'personal-finance-india',
      title: 'Personal Finance, Mutual Funds & SIP Masterclass',
      instructor: 'Ananya Deshmukh', category: 'Finance & Investing', level: 'All Levels',
      language: 'Hindi + English', duration: '8.5 hrs', lessonCount: 32, rating: 4.9,
      studentsCount: 5180, price: 499, originalPrice: 1499,
      thumbnailUrl: './assets/images/course-finance.jpg', coverColor: '#25312D', coverAccent: '#C9A45C',
      summary: 'Cut through market noise with a calm, structured system covering emergency funds, term/health insurance, index funds, SIPs, and basic tax planning.',
      whoShouldTake: 'Young professionals earning their first salary, freelancers, and families looking to build disciplined wealth in India.',
      whatYouLearn: [
        'Set up the 50/30/20 budgeting system in Indian Rupees',
        'Compare Nifty 50 index funds, active mutual funds, and PPF',
        'Calculate emergency fund targets and avoid common insurance traps',
        'Understand old vs. new income tax regime basics clearly',
      ],
      curriculum: [
        {
          title: '01. Strong Money Foundations',
          lessons: [
            { title: 'Your first 3-bucket Indian bank account setup', duration: '14:10', preview: true, notes: 'Separate monthly expenses, emergency savings, and long-term SIP investments so saving happens automatically on salary day.' },
            { title: 'Term life & health insurance checklist', duration: '21:45' },
          ],
        },
        {
          title: '02. Investing with Clarity',
          lessons: [
            { title: 'How SIP compounding really works over 10–20 years', duration: '19:30' },
            { title: 'Asset allocation across equity, debt, and gold', duration: '22:00' },
          ],
        },
      ],
    },
    {
      id: 'digital-marketing-d2c',
      title: 'Digital Marketing, Content & Social Growth Blueprint',
      instructor: 'Kabir Malhotra', category: 'Marketing & Design', level: 'All Levels',
      language: 'Hindi + English', duration: '11.0 hrs', lessonCount: 41, rating: 4.7,
      studentsCount: 2890, price: 599, originalPrice: 1999,
      thumbnailUrl: './assets/images/course-marketing.jpg', coverColor: '#2B2B29', coverAccent: '#C99A58',
      summary: 'Learn organic SEO, Instagram & YouTube content frameworks, simple ad funnels, and high-converting product page writing for small businesses.',
      whoShouldTake: 'D2C founders, bookstore/shop owners, creators, and freelancers wanting consistent online customers.',
      whatYouLearn: [
        'Write clear hooks and product descriptions that build trust',
        'Plan a 30-day Instagram & YouTube Shorts calendar efficiently',
        'Set up Google Search & Instagram campaigns with small budgets',
        'Measure real conversions instead of vanity follower counts',
      ],
      curriculum: [
        {
          title: '01. Positioning & Content Systems',
          lessons: [
            { title: 'Why simple, honest storytelling converts better online', duration: '11:25', preview: true, notes: 'Frame your product around who it serves, the exact problem it solves, and clear proof instead of loud discounts.' },
            { title: 'Designing scroll-stopping thumbnails & clean carousels', duration: '17:50' },
          ],
        },
        {
          title: '02. Search, Ads & Conversion',
          lessons: [
            { title: 'SEO basics for Indian e-commerce websites', duration: '20:15' },
            { title: 'Reading Meta & Google analytics without overwhelm', duration: '18:40' },
          ],
        },
      ],
    },
    {
      id: 'python-data-foundations',
      title: 'Python Programming & Practical Data Analytics',
      instructor: 'Vikram Nair', category: 'Development & Tech', level: 'Beginner',
      language: 'English', duration: '14.0 hrs', lessonCount: 52, rating: 4.8,
      studentsCount: 4110, price: 699, originalPrice: 2299,
      thumbnailUrl: '', coverColor: '#1E3044', coverAccent: '#D4A85B',
      summary: 'Hands-on video modules teaching Python fundamentals, Pandas spreadsheets cleanup, automating daily tasks, and crisp data visualizations.',
      whoShouldTake: 'B.Tech/BCA/B.Com students, Excel analysts, and career switchers entering data or software roles.',
      whatYouLearn: [
        'Write clean Python loops, dictionaries, and file-handling scripts',
        'Analyze sales and inventory CSV files using Pandas',
        'Build clear bar, line, and trend charts for business reports',
        'Complete 3 portfolio-ready mini analytics projects',
      ],
      curriculum: [
        {
          title: '01. Python Essentials',
          lessons: [
            { title: 'Setting up Python & writing your first automation script', duration: '13:15', preview: true, notes: 'Install Python cleanly, run scripts in VS Code, and automate repetitive file renaming in under 10 lines.' },
            { title: 'Working with lists, dictionaries, and JSON data', duration: '23:40' },
          ],
        },
        {
          title: '02. Data Analysis & Reporting',
          lessons: [
            { title: 'Cleaning messy Excel datasets with Pandas', duration: '28:10' },
            { title: 'Creating executive-ready charts and summaries', duration: '21:25' },
          ],
        },
      ],
    },
    {
      id: 'english-interview-fluency',
      title: 'Spoken English, Confidence & Interview Preparation',
      instructor: 'Meera Iyer', category: 'Career & Communication', level: 'All Levels',
      language: 'Hindi + English', duration: '9.0 hrs', lessonCount: 36, rating: 4.9,
      studentsCount: 6240, price: 399, originalPrice: 1299,
      thumbnailUrl: '', coverColor: '#3A2E39', coverAccent: '#E0B973',
      summary: 'Practical daily speaking templates designed to remove hesitation, structure concise answers, and speak naturally in college placements and office meetings.',
      whoShouldTake: 'Final-year students, freshers preparing for placements, and professionals aiming for clearer client communication.',
      whatYouLearn: [
        'Answer "Tell me about yourself" clearly in 60 seconds',
        'Replace filler words with calm pauses and structured thoughts',
        'Write crisp workplace emails and WhatsApp project updates',
        'Practice 20 common HR & behavioral interview frameworks',
      ],
      curriculum: [
        {
          title: '01. Thinking Clearly in English',
          lessons: [
            { title: 'The 15-minute daily speaking habit that ends hesitation', duration: '10:55', preview: true, notes: 'Stop translating sentence-by-sentence in your head by practicing 5 core everyday structures aloud for 15 minutes.' },
            { title: 'Body language, tone, and confident introductions', duration: '16:20' },
          ],
        },
        {
          title: '02. Placement & Office Readiness',
          lessons: [
            { title: 'STAR framework for tough interview questions', duration: '19:45' },
            { title: 'Negotiating salary politely in Indian companies', duration: '14:30' },
          ],
        },
      ],
    },
    {
      id: 'excel-office-productivity',
      title: 'Excel Mastery, Dashboards & Business Productivity',
      instructor: 'Siddharth Rao', category: 'Finance & Investing', level: 'Intermediate',
      language: 'Hindi + English', duration: '10.5 hrs', lessonCount: 44, rating: 4.8,
      studentsCount: 3950, price: 449, originalPrice: 1599,
      thumbnailUrl: '', coverColor: '#1E3A2F', coverAccent: '#D9BC7A',
      summary: 'Turn raw spreadsheets into clear monthly dashboards using XLOOKUP, dynamic Pivot Tables, conditional formatting, and time-saving keyboard shortcuts.',
      whoShouldTake: 'Store managers, accountants, MBA students, analysts, and small business owners tracking sales and stock.',
      whatYouLearn: [
        'Master XLOOKUP, SUMIFS, IFERROR, and text cleaning formulas',
        'Build interactive monthly stock & sales Pivot dashboards',
        'Eliminate manual copy-pasting with structured Excel tables',
        'Export crisp one-page PDF reports for clients or managers',
      ],
      curriculum: [
        {
          title: '01. Essential Formulas & Speed',
          lessons: [
            { title: '12 Excel shortcuts that cut spreadsheet time in half', duration: '09:40', preview: true, notes: 'Navigate large sheets instantly, lock cell references cleanly, and format tables consistently without reaching for the mouse.' },
            { title: 'XLOOKUP vs VLOOKUP made effortless', duration: '18:10' },
          ],
        },
        {
          title: '02. Dashboards & Inventory Tracking',
          lessons: [
            { title: 'Building a live bookstore stock & profit tracker', duration: '25:35' },
            { title: 'Pivot Tables and visual KPI summaries', duration: '21:50' },
          ],
        },
      ],
    },
  ];

  const INITIAL_SERVICES = [
    {
      id: 'career-resume-mentorship',
      title: '1-on-1 Career & Resume Review Session',
      category: 'Mentorship', provider: 'Online Book Store Mentors',
      deliveryTime: 'Scheduled within 24 hrs', sessionInfo: '45 min video call + written notes',
      price: 599, thumbnailUrl: './assets/images/service-mentorship.jpg',
      summary: 'Private line-by-line review of your resume, LinkedIn profile, and interview roadmap tailored to Indian tech, finance, and business roles.',
      whoIsItFor: 'Freshers, final-year students, and working professionals preparing to switch jobs or apply for higher roles.',
      deliverables: [
        'Live 45-minute Google Meet / Zoom consultation',
        'Annotated ATS-friendly resume feedback PDF',
        'Personalized 30-day job & interview action plan',
      ],
      available: true,
    },
    {
      id: 'custom-reading-roadmap',
      title: 'Personalized Book & Study Roadmap',
      category: 'Consulting', provider: 'Editorial Curation Desk',
      deliveryTime: 'Delivered in 48 hrs', sessionInfo: 'Tailored PDF plan + email follow-up',
      price: 299, thumbnailUrl: '',
      summary: 'Tell us your goals (UPSC, coding, startups, personal finance, or reading habit) and receive a structured 12-week reading list with weekly notes.',
      whoIsItFor: 'Students and lifelong learners who want to avoid wasting time on random books and follow a clear, focused sequence.',
      deliverables: [
        'Handpicked 6–8 book sequence matched to your level',
        'Week-by-week page schedule that fits a busy day',
        'One email follow-up round for adjustments',
      ],
      available: true,
    },
    {
      id: 'portfolio-website-setup',
      title: 'Portfolio or Small Store Website Setup',
      category: 'Tech Setup', provider: 'Digital Studio Team',
      deliveryTime: '5–7 business days', sessionInfo: 'Mobile-ready design + deployment',
      price: 2499, thumbnailUrl: '',
      summary: 'Clean, fast, minimalist website setup for freelancers, educators, authors, or local shops with contact form, WhatsApp/email links, and SEO basics.',
      whoIsItFor: 'Founders, creators, tutors, and small business owners in India needing a credible online presence quickly.',
      deliverables: [
        'Responsive 1–4 section clean modern layout',
        'Domain connection & basic SEO meta setup',
        'Handover walkthrough call so you can edit text easily',
      ],
      available: true,
    },
    {
      id: 'finance-sip-consultation',
      title: 'Personal Finance & SIP Planning Call',
      category: 'Consulting', provider: 'Independent Financial Educator',
      deliveryTime: 'Scheduled within 48 hrs', sessionInfo: '60 min educational session',
      price: 799, thumbnailUrl: '',
      summary: 'Educational walkthrough of your monthly budget, emergency reserve, debt payoff order, and beginner-friendly index fund goal mapping (no commission sales).',
      whoIsItFor: 'Salaried individuals and freelancers wanting clear, unbiased financial education tailored to Indian tax and investment rules.',
      deliverables: [
        '60-minute structured budget & goal planning call',
        'Clean spreadsheet template for monthly SIP tracking',
        'Summary checklist of next educational steps',
      ],
      available: true,
    },
  ];

  /* ---------------- Safe Helpers ---------------- */
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(url) {
    if (!url || typeof url !== 'string') return '';
    const trimmed = url.trim();
    if (trimmed.startsWith('./assets/') || trimmed.startsWith('assets/')) return trimmed;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return trimmed;
    } catch {
      return '';
    }
    return '';
  }

  function formatINR(num) {
    return `₹${Number(num || 0).toLocaleString('en-IN')}`;
  }

  function getBookPrice(book, format) {
    if (format === 'physical') return book.physicalPrice;
    if (format === 'pdf') return book.pdfPrice;
    return book.comboPrice;
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota issues
    }
  }

  async function hashPasscode(passcode, saltHex) {
    const enc = new TextEncoder();
    const data = enc.encode(`${saltHex}:${passcode}`);
    if (window.crypto && window.crypto.subtle) {
      const digest = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    let h = 2166136261;
    const str = `${saltHex}:${passcode}`;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }

  function randomSaltHex() {
    const bytes = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
    }
    return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  function maskTarget(channel, target) {
    if (channel === 'mobile') return `+91 ••••••${target.slice(-4)}`;
    const [local, domain] = target.split('@');
    const vis = local.slice(0, Math.min(2, local.length));
    return `${vis}${'•'.repeat(Math.max(2, local.length - vis.length))}@${domain}`;
  }

  function checkIconSvg() {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
  }

  function closeIconSvg() {
    return `<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
  }

  function playIconSvg(sizeClass = 'icon-sm') {
    return `<svg class="${sizeClass}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;
  }

  function pauseIconSvg(sizeClass = 'icon-sm') {
    return `<svg class="${sizeClass}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
  }

  function starIconSvg() {
    return `<svg style="width:12px;height:12px;fill:#9A7440;color:#9A7440;" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  }

  function qrSvg(amount) {
    const size = 21;
    const seed = `${STORE_UPI_ID}:${amount}`;
    const isFinder = (r, c) => {
      const tl = r < 7 && c < 7;
      const tr = r < 7 && c >= size - 7;
      const bl = r >= size - 7 && c < 7;
      if (!tl && !tr && !bl) return null;
      const lr = r >= size - 7 ? r - (size - 7) : r;
      const lc = c >= size - 7 ? c - (size - 7) : c;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    };
    let rects = '';
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        const f = isFinder(r, c);
        if (f === true) {
          rects += `<rect x="${c}" y="${r}" width="0.92" height="0.92" fill="#181816"/>`;
          continue;
        }
        if (f === false) continue;
        if (
          (r === 7 && c <= 7) || (c === 7 && r <= 7) ||
          (r === 7 && c >= size - 8) || (c === size - 8 && r <= 7) ||
          (r === size - 8 && c <= 7) || (c === 7 && r >= size - 8)
        ) continue;
        const code = seed.charCodeAt((r * 7 + c * 13) % seed.length);
        if ((code + r * 31 + c * 17 + r * c) % 10 < 5) {
          rects += `<rect x="${c}" y="${r}" width="0.92" height="0.92" fill="#181816"/>`;
        }
      }
    }
    return `
      <div class="qr-card">
        <svg width="132" height="132" viewBox="0 0 ${size} ${size}" role="img" aria-label="UPI QR graphic for ${formatINR(amount)}">
          <rect width="${size}" height="${size}" fill="#FFFFFF"/>
          ${rects}
        </svg>
        <span class="font-mono tabular-nums" style="margin-top:6px;font-size:11px;color:#5A5852;">${formatINR(amount)}</span>
      </div>`;
  }

  /* ---------------- Application State ---------------- */
  const state = {
    books: loadJson(STORAGE_KEYS.books, INITIAL_BOOKS),
    courses: loadJson(STORAGE_KEYS.courses, INITIAL_COURSES),
    services: loadJson(STORAGE_KEYS.services, INITIAL_SERVICES),
    orders: loadJson(STORAGE_KEYS.orders, []),
    cart: loadJson(STORAGE_KEYS.cart, []),
    view: 'store',
    selectedBookCategory: 'ALL',
    selectedCourseCategory: 'ALL',
    bookSearch: '',
    drawerOpen: false,
    drawerView: 'bag', // 'bag' | 'checkout' | 'success'
    completedOrder: null,
    // Checkout form values
    checkout: {
      name: '', phone: '', email: '', address: '', city: '', state: 'Maharashtra', pincode: '',
      paymentMethod: 'UPI', upiRef: '',
      otpChannel: 'mobile', otpInput: '', otpSent: false, otpChallengeToken: '',
      otpSentTarget: '', otpInfo: '', otpSending: false, otpVerifying: false,
      otpCooldownUntil: 0, otpVerified: null, otpError: '', submitError: '',
      otpStatus: null,
    },
    // Admin session (held strictly in memory)
    adminUnlocked: false,
    adminTab: 'books',
    adminSearch: '',
    adminCategory: 'ALL',
    adminStockFilter: 'all',
    adminPendingDelete: null,
    adminMessage: '',
    adminError: '',
    previewTimer: null,
  };

  function persistAll() {
    saveJson(STORAGE_KEYS.books, state.books);
    saveJson(STORAGE_KEYS.courses, state.courses);
    saveJson(STORAGE_KEYS.services, state.services);
    saveJson(STORAGE_KEYS.orders, state.orders);
    saveJson(STORAGE_KEYS.cart, state.cart);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast-root');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  /* ---------------- Cover & Thumbnail Builders ---------------- */
  function bookCoverHtml(book, size = 'md') {
    const url = safeUrl(book.coverUrl);
    const showMeta = size !== 'sm';
    return `
      <div class="book-cover-wrap" style="background:${esc(book.coverColor)};color:${esc(book.coverTextColor)};">
        <div class="book-cover-fallback ${size}">
          <div class="cover-top" style="border-top-color:${esc(book.coverAccent)}88;">
            ${showMeta ? `<span class="cover-author">${esc(book.author)}</span>` : ''}
            <p class="cover-title">${esc(book.title)}</p>
          </div>
          <div class="cover-bottom">
            <div class="cover-rule" style="background:${esc(book.coverAccent)};"></div>
            ${showMeta ? `<div class="cover-meta"><span>${esc(book.publisher)}</span><span class="font-mono">${esc(String(book.isbn || '').slice(-4))}</span></div>` : ''}
          </div>
        </div>
        ${
          url
            ? `<img src="${esc(url)}" alt="${esc(book.title)} cover" class="book-cover-img" referrerpolicy="no-referrer" loading="lazy" data-book-cover-img />`
            : ''
        }
        <div class="book-spine-crease"></div>
      </div>`;
  }

  function wireCoverImageFallbacks(container) {
    container.querySelectorAll('img[data-book-cover-img]').forEach((img) => {
      const revealFallback = () => {
        img.remove();
      };
      const revealImg = () => {
        if (img.naturalWidth < 40 || img.naturalHeight < 60) {
          revealFallback();
          return;
        }
        img.classList.add('loaded');
        const fb = img.parentElement && img.parentElement.querySelector('.book-cover-fallback');
        if (fb) fb.classList.add('hidden-by-img');
      };
      img.addEventListener('load', revealImg);
      img.addEventListener('error', revealFallback);
      if (img.complete && img.naturalWidth > 0) revealImg();
    });
  }

  function courseThumbHtml(course, showPlay = true) {
    const url = safeUrl(course.thumbnailUrl);
    return `
      <div class="course-thumb-wrap" style="background:${esc(course.coverColor)};">
        ${
          url
            ? `<img src="${esc(url)}" alt="${esc(course.title)} preview" class="course-thumb-img" loading="lazy" /><div class="course-thumb-scrim"></div>`
            : `<div class="course-thumb-typo">
                <div class="course-thumb-top"><span>${esc(course.category)}</span><span class="font-mono">${esc(course.duration)}</span></div>
                <div><div style="height:1px;width:40px;background:${esc(course.coverAccent)};"></div><p class="course-thumb-title">${esc(course.title)}</p></div>
                <span class="course-thumb-foot tabular-nums">${esc(course.lessonCount)} recorded video lessons</span>
              </div>`
        }
        ${showPlay ? `<span class="play-badge">${playIconSvg('icon-sm')}</span>` : ''}
      </div>`;
  }

  /* ---------------- Bag Operations ---------------- */
  function updateBagCounter() {
    const count = state.cart.reduce((sum, i) => sum + i.quantity, 0);
    const label = document.getElementById('header-bag-label');
    if (label) label.textContent = `Bag (${count})`;
  }

  function addBookToBag(bookId, format, openCheckout = false) {
    const book = state.books.find((b) => b.id === bookId);
    if (!book) return;
    if ((format === 'physical' || format === 'combo') && book.stock <= 0) {
      showToast(`"${book.title}" is out of physical stock — PDF edition is available.`);
      return;
    }
    const existing = state.cart.find((i) => i.kind === 'book' && i.itemId === bookId && i.format === format);
    if (existing) {
      if ((format === 'physical' || format === 'combo') && existing.quantity + 1 > book.stock) {
        showToast(`Only ${book.stock} physical copy/copies left in stock.`);
        return;
      }
      existing.quantity = Math.min(20, existing.quantity + 1);
    } else {
      state.cart.push({ kind: 'book', itemId: bookId, format, quantity: 1 });
    }
    persistAll();
    updateBagCounter();
    if (openCheckout) {
      openDrawer('checkout');
    } else {
      showToast(`Added "${book.title}" (${FORMAT_LABELS[format]}) to your bag.`);
    }
  }

  function addCourseToBag(courseId, openCheckout = false) {
    const course = state.courses.find((c) => c.id === courseId);
    if (!course) return;
    const exists = state.cart.some((i) => i.kind === 'course' && i.itemId === courseId);
    if (!exists) state.cart.push({ kind: 'course', itemId: courseId, quantity: 1 });
    persistAll();
    updateBagCounter();
    if (openCheckout) openDrawer('checkout');
    else showToast(`Added "${course.title}" course to your bag.`);
  }

  function addServiceToBag(serviceId, openCheckout = false) {
    const service = state.services.find((s) => s.id === serviceId);
    if (!service || !service.available) {
      showToast('This service currently has no open slots.');
      return;
    }
    const exists = state.cart.some((i) => i.kind === 'service' && i.itemId === serviceId);
    if (!exists) state.cart.push({ kind: 'service', itemId: serviceId, quantity: 1 });
    persistAll();
    updateBagCounter();
    if (openCheckout) openDrawer('checkout');
    else showToast(`Added "${service.title}" to your bag.`);
  }

  function enrichCart() {
    const bookMap = new Map(state.books.map((b) => [b.id, b]));
    const courseMap = new Map(state.courses.map((c) => [c.id, c]));
    const serviceMap = new Map(state.services.map((s) => [s.id, s]));
    return state.cart
      .map((item) => {
        if (item.kind === 'book') {
          const book = bookMap.get(item.itemId);
          if (!book) return null;
          const fmt = item.format || 'physical';
          const unitPrice = getBookPrice(book, fmt);
          return { ...item, format: fmt, title: book.title, subtitle: book.author, label: FORMAT_LABELS[fmt], unitPrice, lineTotal: unitPrice * item.quantity, book };
        }
        if (item.kind === 'course') {
          const course = courseMap.get(item.itemId);
          if (!course) return null;
          return { ...item, title: course.title, subtitle: course.instructor, label: `Video Course · ${course.duration}`, unitPrice: course.price, lineTotal: course.price * item.quantity, course };
        }
        const service = serviceMap.get(item.itemId);
        if (!service) return null;
        return { ...item, title: service.title, subtitle: service.provider, label: `Online Service · ${service.deliveryTime}`, unitPrice: service.price, lineTotal: service.price * item.quantity, service };
      })
      .filter(Boolean);
  }

  /* ---------------- Storefront Rendering ---------------- */
  function renderBookCategoryTabs() {
    const root = document.getElementById('book-category-tabs');
    if (!root) return;
    const allCount = state.books.length;
    let html = `<button type="button" class="filter-tab ${state.selectedBookCategory === 'ALL' ? 'active' : ''}" data-book-cat="ALL">All Categories (${allCount})</button>`;
    BOOK_CATEGORIES.forEach((cat) => {
      const count = state.books.filter((b) => b.category === cat).length;
      html += `<button type="button" class="filter-tab ${state.selectedBookCategory === cat ? 'active' : ''}" data-book-cat="${esc(cat)}">${esc(cat)} (${count})</button>`;
    });
    root.innerHTML = html;
    root.querySelectorAll('[data-book-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedBookCategory = btn.getAttribute('data-book-cat') || 'ALL';
        renderBookCategoryTabs();
        renderBooksCatalog();
      });
    });
  }

  function renderBooksCatalog() {
    const root = document.getElementById('books-catalog-container');
    if (!root) return;
    const q = state.bookSearch.trim().toLowerCase();
    const filtered = state.books.filter((b) => {
      if (state.selectedBookCategory !== 'ALL' && b.category !== state.selectedBookCategory) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.whoShouldRead.toLowerCase().includes(q) ||
        b.summary.toLowerCase().includes(q)
      );
    });

    const cats = state.selectedBookCategory === 'ALL' ? BOOK_CATEGORIES : [state.selectedBookCategory];
    const sections = cats
      .map((cat) => ({ category: cat, items: filtered.filter((b) => b.category === cat) }))
      .filter((s) => s.items.length > 0);

    if (sections.length === 0) {
      root.innerHTML = `
        <div style="padding:64px 0;text-align:center;">
          <p class="font-serif" style="font-size:26px;margin:0 0 8px;">No matching books found</p>
          <p style="font-size:13px;color:var(--ink-secondary);margin:0 0 18px;">Try another search term or clear your category filter.</p>
          <button type="button" class="btn btn-outline btn-sm" id="reset-book-filters">Reset Filters</button>
        </div>`;
      const resetBtn = document.getElementById('reset-book-filters');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.bookSearch = '';
          state.selectedBookCategory = 'ALL';
          const input = document.getElementById('book-search-input');
          if (input) input.value = '';
          renderBookCategoryTabs();
          renderBooksCatalog();
        });
      }
      return;
    }

    root.innerHTML = sections
      .map((sec, idx) => `
        <div class="category-block">
          <div class="category-header">
            <div>
              <h3 class="category-title">${String(idx + 1).padStart(2, '0')}. ${esc(sec.category)}</h3>
              <p class="category-note">${esc(CATEGORY_NOTES[sec.category] || '')}</p>
            </div>
            <span class="meta-count tabular-nums">${sec.items.length} titles</span>
          </div>
          <div class="books-grid">
            ${sec.items.map((book) => {
              const out = book.stock <= 0;
              const low = book.stock > 0 && book.stock <= 5;
              const stockClass = out ? 'stock-out' : low ? 'stock-low' : 'stock-ok';
              const stockText = out ? 'PDF only' : low ? `${book.stock} left` : 'In stock';
              return `
                <article class="book-card">
                  <div>
                    <button type="button" class="book-cover-stage" data-open-book="${esc(book.id)}" aria-label="View details for ${esc(book.title)}">
                      ${bookCoverHtml(book, 'md')}
                    </button>
                    <div class="book-info">
                      <div class="book-meta-row">
                        <span class="book-author-text">${esc(book.author)}</span>
                        <span class="${stockClass}">${stockText}</span>
                      </div>
                      <button type="button" class="book-title" data-open-book="${esc(book.id)}">${esc(book.title)}</button>
                      <p class="book-audience">${esc(book.whoShouldRead)}</p>
                    </div>
                  </div>
                  <div class="book-footer">
                    <div class="book-price-row">
                      <span class="price-primary tabular-nums">${formatINR(book.physicalPrice)}<span class="price-label">print</span></span>
                      <span class="price-secondary tabular-nums">${formatINR(book.pdfPrice)}<span class="price-label">PDF</span></span>
                    </div>
                    <div class="book-quick-btns">
                      <button type="button" class="btn btn-primary btn-xs" ${out ? 'disabled' : ''} data-add-book="${esc(book.id)}" data-fmt="physical">+ Physical</button>
                      <button type="button" class="btn btn-outline btn-xs" data-add-book="${esc(book.id)}" data-fmt="pdf">+ PDF</button>
                    </div>
                  </div>
                </article>`;
            }).join('')}
          </div>
        </div>`)
      .join('');

    wireCoverImageFallbacks(root);
    root.querySelectorAll('[data-open-book]').forEach((el) => {
      el.addEventListener('click', () => openBookModal(el.getAttribute('data-open-book')));
    });
    root.querySelectorAll('[data-add-book]').forEach((el) => {
      el.addEventListener('click', () =>
        addBookToBag(el.getAttribute('data-add-book'), el.getAttribute('data-fmt') || 'physical', false),
      );
    });
  }

  function renderCourseTabs() {
    const root = document.getElementById('course-category-tabs');
    if (!root) return;
    let html = `<button type="button" class="filter-tab ${state.selectedCourseCategory === 'ALL' ? 'active' : ''}" data-course-cat="ALL">All Courses (${state.courses.length})</button>`;
    COURSE_CATEGORIES.forEach((cat) => {
      const count = state.courses.filter((c) => c.category === cat).length;
      html += `<button type="button" class="filter-tab ${state.selectedCourseCategory === cat ? 'active' : ''}" data-course-cat="${esc(cat)}">${esc(cat)} (${count})</button>`;
    });
    root.innerHTML = html;
    root.querySelectorAll('[data-course-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedCourseCategory = btn.getAttribute('data-course-cat') || 'ALL';
        renderCourseTabs();
        renderCoursesGrid();
      });
    });
  }

  function renderCoursesGrid() {
    const root = document.getElementById('courses-grid');
    const countLabel = document.getElementById('courses-count-label');
    if (!root) return;
    const items =
      state.selectedCourseCategory === 'ALL'
        ? state.courses
        : state.courses.filter((c) => c.category === state.selectedCourseCategory);
    if (countLabel) countLabel.textContent = `${items.length} courses available`;

    root.innerHTML = items
      .map((c) => `
        <article class="course-card">
          <div>
            <button type="button" style="display:block;width:100%;" data-open-course="${esc(c.id)}" aria-label="Preview ${esc(c.title)}">
              ${courseThumbHtml(c, true)}
            </button>
            <div class="course-body">
              <div class="course-meta-top">
                <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.instructor)} · ${esc(c.language)}</span>
                <span class="course-rating tabular-nums">${starIconSvg()}${Number(c.rating).toFixed(1)}</span>
              </div>
              <button type="button" class="course-title" data-open-course="${esc(c.id)}">${esc(c.title)}</button>
              <p class="course-audience">${esc(c.whoShouldTake)}</p>
              <p class="course-stats tabular-nums">${esc(c.duration)} · ${c.lessonCount} lessons · ${esc(c.level)} · ${Number(c.studentsCount).toLocaleString('en-IN')} students</p>
            </div>
          </div>
          <div class="course-footer">
            <div class="course-price-group">
              <span class="course-price tabular-nums">${formatINR(c.price)}</span>
              ${c.originalPrice > c.price ? `<span class="course-mrp tabular-nums">${formatINR(c.originalPrice)}</span>` : ''}
            </div>
            <div class="course-actions">
              <button type="button" class="btn btn-outline btn-xs" data-open-course="${esc(c.id)}">Preview</button>
              <button type="button" class="btn btn-primary btn-xs" data-add-course="${esc(c.id)}">+ Enroll</button>
            </div>
          </div>
        </article>`)
      .join('');

    root.querySelectorAll('[data-open-course]').forEach((el) => {
      el.addEventListener('click', () => openCourseModal(el.getAttribute('data-open-course')));
    });
    root.querySelectorAll('[data-add-course]').forEach((el) => {
      el.addEventListener('click', () => addCourseToBag(el.getAttribute('data-add-course'), false));
    });
  }

  function renderServicesGrid() {
    const root = document.getElementById('services-grid');
    if (!root) return;
    root.innerHTML = state.services
      .map((s, idx) => `
        <article class="service-card">
          <div>
            <div class="service-top-row">
              <span>${String(idx + 1).padStart(2, '0')}. ${esc(s.category)}</span>
              <span class="${s.available ? 'service-status-open' : 'service-status-paused'}">${s.available ? 'Accepting bookings' : 'Slots full'}</span>
            </div>
            <button type="button" class="service-title" data-open-service="${esc(s.id)}">${esc(s.title)}</button>
            <p class="service-summary">${esc(s.summary)}</p>
            <p class="service-fit"><strong>Best for:</strong> ${esc(s.whoIsItFor)}</p>
            <ul class="check-list">
              ${(s.deliverables || []).slice(0, 3).map((d) => `<li>${checkIconSvg()}<span>${esc(d)}</span></li>`).join('')}
            </ul>
          </div>
          <div class="service-footer">
            <div>
              <p class="service-price tabular-nums">${formatINR(s.price)}</p>
              <p class="service-turnaround">${esc(s.deliveryTime)} · ${esc(s.sessionInfo)}</p>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn-outline btn-sm" data-open-service="${esc(s.id)}">Details</button>
              <button type="button" class="btn btn-primary btn-sm" ${s.available ? '' : 'disabled'} data-book-service="${esc(s.id)}">${s.available ? 'Book Service' : 'Paused'}</button>
            </div>
          </div>
        </article>`)
      .join('');

    root.querySelectorAll('[data-open-service]').forEach((el) => {
      el.addEventListener('click', () => openServiceModal(el.getAttribute('data-open-service')));
    });
    root.querySelectorAll('[data-book-service]').forEach((el) => {
      el.addEventListener('click', () => addServiceToBag(el.getAttribute('data-book-service'), true));
    });
  }

  /* ---------------- Modals ---------------- */
  function closeModal() {
    clearInterval(state.previewTimer);
    state.previewTimer = null;
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  }

  function openBookModal(bookId) {
    const book = state.books.find((b) => b.id === bookId);
    if (!book) return;
    let selectedFmt = book.stock > 0 ? 'physical' : 'pdf';
    const root = document.getElementById('modal-root');

    const render = () => {
      const price = getBookPrice(book, selectedFmt);
      const comboSave = book.physicalPrice + book.pdfPrice - book.comboPrice;
      const options = [
        { id: 'physical', label: FORMAT_LABELS.physical, desc: book.stock > 0 ? `${book.binding} · Dispatched in 24h · UPI or COD` : 'Currently out of stock', price: book.physicalPrice, disabled: book.stock <= 0 },
        { id: 'pdf', label: FORMAT_LABELS.pdf, desc: 'Instant digital PDF · Zero shipping · UPI only', price: book.pdfPrice, disabled: false },
        { id: 'combo', label: FORMAT_LABELS.combo, desc: book.stock > 0 ? `Save ${formatINR(comboSave)} · Both formats included` : 'Physical edition out of stock', price: book.comboPrice, disabled: book.stock <= 0 },
      ];

      root.innerHTML = `
        <div class="backdrop" data-modal-backdrop role="dialog" aria-modal="true">
          <div class="modal-card">
            <button type="button" class="modal-close" data-close-modal aria-label="Close">${closeIconSvg()}</button>
            <div class="pdp-grid">
              <div class="pdp-media">
                ${bookCoverHtml(book, 'lg')}
                <div style="text-align:center;font-size:12px;color:var(--ink-secondary);">
                  <span>${esc(book.binding)}</span> · <span class="tabular-nums">${book.pages} pages</span> · <span>${esc(book.language)}</span>
                  <div class="font-mono" style="margin-top:4px;font-size:11px;color:var(--ink-muted);">ISBN ${esc(book.isbn)}</div>
                </div>
              </div>
              <div class="pdp-content">
                <div>
                  <p style="margin:0;font-size:12px;color:var(--ink-muted);">${esc(book.category)} · ${esc(book.publisher)} · ${esc(book.year)}</p>
                  <h2 class="font-serif" style="margin:6px 0 4px;font-size:32px;line-height:1.08;">${esc(book.title)}</h2>
                  <p style="margin:0;font-size:13px;color:var(--ink-secondary);">${esc(book.author)}${book.subtitle ? ` — ${esc(book.subtitle)}` : ''}</p>
                </div>
                <div style="border-top:1px solid var(--hairline);border-bottom:1px solid var(--hairline);padding:16px 0;">
                  <p style="margin:0 0 10px;font-size:14px;line-height:1.55;">${esc(book.summary)}</p>
                  <p style="margin:0 0 4px;font-size:12px;font-weight:600;color:var(--accent);">Who should read this</p>
                  <p style="margin:0 0 12px;font-size:13px;color:var(--ink-secondary);">${esc(book.whoShouldRead)}</p>
                  <ul class="check-list">
                    ${(book.keyTakeaways || []).map((t) => `<li>${checkIconSvg()}<span>${esc(t)}</span></li>`).join('')}
                  </ul>
                </div>
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:8px;">
                    <strong>Choose your edition</strong>
                    <span style="color:var(--ink-secondary);" class="tabular-nums">${book.stock > 5 ? `${book.stock} physical in stock` : book.stock > 0 ? `Only ${book.stock} left` : 'PDF edition available'}</span>
                  </div>
                  ${options.map((o) => `
                    <button type="button" class="format-option ${selectedFmt === o.id ? 'active' : ''}" ${o.disabled ? 'disabled' : ''} data-pdp-fmt="${o.id}">
                      <div>
                        <div style="font-size:13px;font-weight:600;">${esc(o.label)}</div>
                        <div style="font-size:11px;color:var(--ink-secondary);">${esc(o.desc)}</div>
                      </div>
                      <span class="font-mono tabular-nums" style="font-weight:600;font-size:14px;">${formatINR(o.price)}</span>
                    </button>`).join('')}
                </div>
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
                  <div>
                    <div style="font-size:11px;color:var(--ink-muted);">Selected price</div>
                    <div class="font-mono tabular-nums" style="font-size:24px;font-weight:600;">${formatINR(price)}</div>
                  </div>
                  <div style="display:flex;gap:10px;">
                    <button type="button" class="btn btn-outline btn-sm" id="pdp-add-btn">Add to Bag</button>
                    <button type="button" class="btn btn-primary btn-sm" id="pdp-buy-btn">Buy Now</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`;

      wireCoverImageFallbacks(root);
      root.querySelector('[data-close-modal]').addEventListener('click', closeModal);
      root.querySelector('[data-modal-backdrop]').addEventListener('click', (e) => {
        if (e.target.hasAttribute('data-modal-backdrop')) closeModal();
      });
      root.querySelectorAll('[data-pdp-fmt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedFmt = btn.getAttribute('data-pdp-fmt');
          render();
        });
      });
      document.getElementById('pdp-add-btn').addEventListener('click', () => {
        addBookToBag(book.id, selectedFmt, false);
        closeModal();
      });
      document.getElementById('pdp-buy-btn').addEventListener('click', () => {
        addBookToBag(book.id, selectedFmt, true);
        closeModal();
      });
    };

    render();
  }

  function openCourseModal(courseId) {
    const course = state.courses.find((c) => c.id === courseId);
    if (!course) return;
    let openModIdx = 0;
    let playing = false;
    let progress = 22;
    const allLessons = (course.curriculum || []).flatMap((m) => m.lessons || []);
    let activeLesson = allLessons.find((l) => l.preview) || allLessons[0] || { title: course.title, duration: '10:00', notes: course.summary };
    const root = document.getElementById('modal-root');

    const startTimer = () => {
      clearInterval(state.previewTimer);
      state.previewTimer = setInterval(() => {
        progress = progress >= 100 ? 0 : progress + 2;
        const fill = root.querySelector('.progress-fill');
        if (fill) fill.style.width = `${progress}%`;
      }, 450);
    };

    const render = () => {
      const discount =
        course.originalPrice > course.price
          ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
          : 0;
      const thumbUrl = safeUrl(course.thumbnailUrl);

      root.innerHTML = `
        <div class="backdrop" data-modal-backdrop role="dialog" aria-modal="true">
          <div class="modal-card wide">
            <button type="button" class="modal-close" data-close-modal aria-label="Close">${closeIconSvg()}</button>
            <div class="course-top-grid">
              <div class="player-pane">
                <div class="player-stage">
                  ${thumbUrl ? `<img src="${esc(thumbUrl)}" alt="${esc(course.title)}" />` : ''}
                  <div class="player-overlay">
                    <div style="display:flex;justify-content:space-between;font-size:11px;opacity:0.85;">
                      <span>Free lesson preview</span>
                      <span class="font-mono">${esc(activeLesson.duration || '10:00')}</span>
                    </div>
                    <div class="player-center">
                      <button type="button" class="player-play-btn" id="course-play-toggle" aria-label="${playing ? 'Pause preview' : 'Play preview'}">
                        ${playing ? pauseIconSvg('icon-md') : playIconSvg('icon-md')}
                      </button>
                      <div class="font-serif" style="font-size:20px;font-weight:600;">${esc(activeLesson.title)}</div>
                      ${playing && activeLesson.notes ? `<p style="margin:0;max-width:420px;font-size:12px;opacity:0.88;">${esc(activeLesson.notes)}</p>` : ''}
                    </div>
                    <div>
                      <div class="progress-track"><div class="progress-fill" style="width:${progress}%;"></div></div>
                      <div style="display:flex;justify-content:space-between;font-size:10px;opacity:0.75;margin-top:6px;">
                        <span>${playing ? 'Playing preview sample' : 'Click play to preview lesson notes'}</span>
                        <span>${esc(course.language)}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div style="font-size:12px;opacity:0.82;">${esc(course.category)} · ${esc(course.level)} · ${esc(course.duration)} · ${course.lessonCount} lessons</div>
              </div>
              <div class="enroll-pane">
                <div style="display:flex;flex-direction:column;gap:10px;">
                  <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--ink-secondary);">
                    ${starIconSvg()} <strong class="font-mono" style="color:var(--ink);">${Number(course.rating).toFixed(1)}</strong> · <span class="tabular-nums">${Number(course.studentsCount).toLocaleString('en-IN')} enrolled</span>
                  </div>
                  <h2 class="font-serif" style="margin:0;font-size:28px;line-height:1.1;">${esc(course.title)}</h2>
                  <p style="margin:0;font-size:12px;color:var(--ink-secondary);">Taught by <strong style="color:var(--ink);">${esc(course.instructor)}</strong> · ${esc(course.language)}</p>
                  <p style="margin:0;font-size:13px;line-height:1.55;color:var(--ink-secondary);">${esc(course.summary)}</p>
                </div>
                <div style="border-top:1px solid var(--hairline);padding-top:16px;display:flex;flex-direction:column;gap:12px;">
                  <div style="display:flex;align-items:baseline;gap:10px;">
                    <span class="font-mono tabular-nums" style="font-size:28px;font-weight:600;">${formatINR(course.price)}</span>
                    ${discount > 0 ? `<span class="font-mono tabular-nums" style="color:var(--ink-muted);text-decoration:line-through;">${formatINR(course.originalPrice)}</span><span style="font-size:12px;font-weight:600;color:var(--accent);">${discount}% off</span>` : ''}
                  </div>
                  <div class="book-quick-btns">
                    <button type="button" class="btn btn-outline btn-sm" id="course-add-btn">Add to Bag</button>
                    <button type="button" class="btn btn-primary btn-sm" id="course-enroll-btn">Enroll Now</button>
                  </div>
                  <p style="margin:0;font-size:11px;color:var(--ink-secondary);">Lifetime access · UPI checkout with mandatory OTP verification</p>
                </div>
              </div>
            </div>
            <div style="padding:28px;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:28px;">
              <div>
                <h3 class="font-serif" style="margin:0 0 8px;font-size:22px;">Who this course is for</h3>
                <p style="margin:0 0 20px;font-size:13px;line-height:1.55;color:var(--ink-secondary);">${esc(course.whoShouldTake)}</p>
                <h3 class="font-serif" style="margin:0 0 10px;font-size:22px;">What you will learn</h3>
                <ul class="check-list">
                  ${(course.whatYouLearn || []).map((w) => `<li>${checkIconSvg()}<span>${esc(w)}</span></li>`).join('')}
                </ul>
              </div>
              <div>
                <h3 class="font-serif" style="margin:0 0 10px;font-size:22px;">Course curriculum</h3>
                <div class="curriculum-list">
                  ${(course.curriculum || []).map((mod, idx) => `
                    <div>
                      <button type="button" class="module-header" data-toggle-mod="${idx}">
                        <span>${esc(mod.title)}</span>
                        <span style="font-size:11px;font-weight:400;color:var(--ink-muted);">${(mod.lessons || []).length} lessons</span>
                      </button>
                      ${
                        openModIdx === idx
                          ? (mod.lessons || []).map((les, lIdx) => `
                              <div class="lesson-row">
                                <span>${esc(les.title)}</span>
                                <span style="display:flex;gap:10px;align-items:center;flex-shrink:0;">
                                  ${les.preview ? `<button type="button" style="color:var(--accent);text-decoration:underline;font-weight:600;" data-preview-mod="${idx}" data-preview-les="${lIdx}">Preview</button>` : ''}
                                  <span class="font-mono" style="color:var(--ink-muted);">${esc(les.duration)}</span>
                                </span>
                              </div>`).join('')
                          : ''
                      }
                    </div>`).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>`;

      root.querySelector('[data-close-modal]').addEventListener('click', closeModal);
      root.querySelector('[data-modal-backdrop]').addEventListener('click', (e) => {
        if (e.target.hasAttribute('data-modal-backdrop')) closeModal();
      });
      document.getElementById('course-play-toggle').addEventListener('click', () => {
        playing = !playing;
        if (playing) startTimer();
        else clearInterval(state.previewTimer);
        render();
      });
      document.getElementById('course-add-btn').addEventListener('click', () => {
        addCourseToBag(course.id, false);
        closeModal();
      });
      document.getElementById('course-enroll-btn').addEventListener('click', () => {
        addCourseToBag(course.id, true);
        closeModal();
      });
      root.querySelectorAll('[data-toggle-mod]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.getAttribute('data-toggle-mod'));
          openModIdx = openModIdx === i ? -1 : i;
          render();
        });
      });
      root.querySelectorAll('[data-preview-mod]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const m = Number(btn.getAttribute('data-preview-mod'));
          const l = Number(btn.getAttribute('data-preview-les'));
          activeLesson = course.curriculum[m].lessons[l];
          playing = true;
          progress = 8;
          startTimer();
          render();
        });
      });
    };

    render();
  }

  function openServiceModal(serviceId) {
    const svc = state.services.find((s) => s.id === serviceId);
    if (!svc) return;
    const root = document.getElementById('modal-root');
    const url = safeUrl(svc.thumbnailUrl);
    root.innerHTML = `
      <div class="backdrop" data-modal-backdrop role="dialog" aria-modal="true">
        <div class="modal-card" style="max-width:640px;">
          <button type="button" class="modal-close" data-close-modal aria-label="Close">${closeIconSvg()}</button>
          ${url ? `<img src="${esc(url)}" alt="${esc(svc.title)}" style="width:100%;aspect-ratio:16/7;object-fit:cover;" />` : ''}
          <div style="padding:28px;display:flex;flex-direction:column;gap:18px;">
            <div>
              <p style="margin:0;font-size:12px;color:var(--ink-muted);">${esc(svc.category)} · ${esc(svc.provider)}</p>
              <h2 class="font-serif" style="margin:6px 0 6px;font-size:30px;line-height:1.1;">${esc(svc.title)}</h2>
              <p style="margin:0;font-size:12px;color:var(--ink-secondary);">${esc(svc.sessionInfo)} · ${esc(svc.deliveryTime)}</p>
            </div>
            <div style="border-top:1px solid var(--hairline);border-bottom:1px solid var(--hairline);padding:16px 0;">
              <p style="margin:0 0 10px;font-size:14px;line-height:1.55;">${esc(svc.summary)}</p>
              <p style="margin:0 0 4px;font-size:12px;font-weight:600;color:var(--accent);">Who this service is for</p>
              <p style="margin:0 0 12px;font-size:13px;color:var(--ink-secondary);">${esc(svc.whoIsItFor)}</p>
              <ul class="check-list">
                ${(svc.deliverables || []).map((d) => `<li>${checkIconSvg()}<span>${esc(d)}</span></li>`).join('')}
              </ul>
            </div>
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
              <div>
                <div style="font-size:11px;color:var(--ink-muted);">Service fee</div>
                <div class="font-mono tabular-nums" style="font-size:24px;font-weight:600;">${formatINR(svc.price)}</div>
              </div>
              <div style="display:flex;gap:8px;">
                <button type="button" class="btn btn-outline btn-sm" ${svc.available ? '' : 'disabled'} id="svc-add-btn">Add to Bag</button>
                <button type="button" class="btn btn-primary btn-sm" ${svc.available ? '' : 'disabled'} id="svc-book-btn">${svc.available ? 'Book Now' : 'Slots Full'}</button>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    root.querySelector('[data-close-modal]').addEventListener('click', closeModal);
    root.querySelector('[data-modal-backdrop]').addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-modal-backdrop')) closeModal();
    });
    document.getElementById('svc-add-btn').addEventListener('click', () => {
      addServiceToBag(svc.id, false);
      closeModal();
    });
    document.getElementById('svc-book-btn').addEventListener('click', () => {
      addServiceToBag(svc.id, true);
      closeModal();
    });
  }

  function openOrdersModal() {
    const root = document.getElementById('modal-root');
    let lookupResult = null;
    let lookupError = '';

    const renderOrderCard = (order) => `
      <div class="card-box" style="margin-top:12px;">
        <div style="display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid var(--hairline);padding-bottom:8px;margin-bottom:8px;">
          <div>
            <div class="font-mono" style="font-size:13px;font-weight:600;">${esc(order.id)}</div>
            <div style="font-size:11px;color:var(--ink-muted);">${esc(new Date(order.createdAt).toLocaleDateString('en-IN'))} · ${esc(order.paymentStatus)}</div>
          </div>
          <span style="font-size:12px;font-weight:600;color:var(--accent);">${esc(order.status)}</span>
        </div>
        ${order.items.map((it) => `
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
            <span>${esc(it.title)} · ${esc(it.label)} × ${it.quantity}</span>
            <span class="font-mono tabular-nums">${formatINR(it.lineTotal)}</span>
          </div>`).join('')}
        <div style="display:flex;justify-content:space-between;border-top:1px solid var(--hairline);padding-top:8px;margin-top:8px;font-size:12px;font-weight:600;">
          <span>Total (${esc(order.paymentMethod)})</span>
          <span class="font-mono tabular-nums">${formatINR(order.totalAmount)}</span>
        </div>
      </div>`;

    const render = () => {
      root.innerHTML = `
        <div class="backdrop" data-modal-backdrop role="dialog" aria-modal="true">
          <div class="modal-card narrow">
            <button type="button" class="modal-close" data-close-modal aria-label="Close">${closeIconSvg()}</button>
            <h2 class="font-serif" style="margin:0 0 6px;font-size:30px;">Track Your Order</h2>
            <p style="margin:0 0 18px;font-size:13px;color:var(--ink-secondary);">Enter your Order ID and the email or mobile number used during OTP verification.</p>
            <form id="order-lookup-form" style="display:flex;flex-direction:column;gap:10px;">
              <div class="grid-2">
                <input type="text" required id="lookup-id" class="input font-mono" placeholder="OBS-2026-1001" />
                <input type="text" required id="lookup-contact" class="input" placeholder="Mobile or email" />
              </div>
              <button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start;">Find Order</button>
              ${lookupError ? `<div class="error-box">${esc(lookupError)}</div>` : ''}
            </form>
            ${lookupResult ? renderOrderCard(lookupResult) : ''}
            ${
              state.orders.length > 0
                ? `<div style="margin-top:24px;border-top:1px solid var(--hairline);padding-top:16px;">
                    <div style="font-size:12px;font-weight:600;color:var(--ink-secondary);">Recent orders on this browser</div>
                    ${state.orders.slice(0, 5).map(renderOrderCard).join('')}
                  </div>`
                : ''
            }
          </div>
        </div>`;

      root.querySelector('[data-close-modal]').addEventListener('click', closeModal);
      root.querySelector('[data-modal-backdrop]').addEventListener('click', (e) => {
        if (e.target.hasAttribute('data-modal-backdrop')) closeModal();
      });
      document.getElementById('order-lookup-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const oid = document.getElementById('lookup-id').value.trim().toUpperCase();
        const contact = document.getElementById('lookup-contact').value.trim().toLowerCase();
        const phone = contact.replace(/\D/g, '').slice(-10);
        const match = state.orders.find(
          (o) =>
            o.id.toUpperCase() === oid &&
            (o.customer.email.toLowerCase() === contact || (phone.length === 10 && o.customer.phone === phone)),
        );
        if (!match) {
          lookupResult = null;
          lookupError = 'No matching order found. Check your Order ID and contact details.';
        } else {
          lookupError = '';
          lookupResult = match;
        }
        render();
      });
    };

    render();
  }

  /* ---------------- Slide-over Bag & OTP Checkout Drawer ---------------- */
  let otpCooldownTimer = null;

  function stopOtpCooldownTimer() {
    if (otpCooldownTimer) {
      clearInterval(otpCooldownTimer);
      otpCooldownTimer = null;
    }
  }

  function updateResendButtonLabel() {
    const btn = document.getElementById('co-send-otp');
    if (!btn) return;
    const c = state.checkout;
    if (c.otpSending) {
      btn.disabled = true;
      btn.textContent = 'Sending...';
      return;
    }
    const left = Math.ceil((c.otpCooldownUntil - Date.now()) / 1000);
    if (left > 0) {
      btn.disabled = true;
      btn.textContent = `Resend (${left}s)`;
    } else {
      btn.disabled = false;
      btn.textContent = c.otpSent ? 'Resend OTP' : 'Send OTP';
      stopOtpCooldownTimer();
    }
  }

  function startOtpCooldownTimer() {
    stopOtpCooldownTimer();
    updateResendButtonLabel();
    otpCooldownTimer = setInterval(updateResendButtonLabel, 500);
  }

  function hasOtpBackend() {
    return Boolean(OTP_API_BASE && OTP_API_BASE.trim());
  }

  function otpEndpoint(path) {
    return `${OTP_API_BASE.trim().replace(/\/+$/, '')}${path}`;
  }

  async function fetchOtpStatus() {
    if (!hasOtpBackend()) {
      state.checkout.otpStatus = { emailConfigured: false, smsConfigured: false, staticMode: true };
      return;
    }
    try {
      const res = await fetch(otpEndpoint('/api/otp/status'), { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      state.checkout.otpStatus = {
        emailConfigured: Boolean(data.emailConfigured),
        smsConfigured: Boolean(data.smsConfigured),
      };
      if (state.checkout.otpChannel === 'mobile' && !data.smsConfigured && data.emailConfigured) {
        state.checkout.otpChannel = 'email';
      } else if (state.checkout.otpChannel === 'email' && !data.emailConfigured && data.smsConfigured) {
        state.checkout.otpChannel = 'mobile';
      }
      if (state.drawerOpen && state.drawerView === 'checkout') {
        renderDrawer();
      }
    } catch {
      state.checkout.otpStatus = { emailConfigured: false, smsConfigured: false, unreachable: true };
    }
  }

  function openDrawer(view = 'bag') {
    state.drawerOpen = true;
    state.drawerView = state.cart.length > 0 || view === 'success' ? view : 'bag';
    renderDrawer();
    if (state.checkout.otpStatus === null) {
      fetchOtpStatus();
    }
  }

  function closeDrawer() {
    stopOtpCooldownTimer();
    state.drawerOpen = false;
    const root = document.getElementById('drawer-root');
    if (root) root.innerHTML = '';
  }

  function downloadReceipt(order) {
    const lines = [
      `${STORE_NAME} — Order Receipt`,
      `Order ID: ${order.id}`,
      `Date: ${new Date(order.createdAt).toLocaleString('en-IN')}`,
      `Status: ${order.status}`,
      `Customer: ${order.customer.name}`,
      `Mobile: +91 ${order.customer.phone}`,
      `Email: ${order.customer.email}`,
      `OTP Verified Via: ${order.otpVerifiedVia === 'mobile' ? 'Mobile' : 'Email'} (${order.otpVerifiedTarget})`,
      `Payment: ${order.paymentStatus}${order.upiRef ? ` (${order.upiRef})` : ''}`,
      '',
      'Items:',
      ...order.items.map((it) => `- ${it.title} [${it.label}] x${it.quantity} = ${formatINR(it.lineTotal)}`),
      '',
      `Subtotal: ${formatINR(order.subtotal)}`,
      `Shipping: ${order.shippingFee === 0 ? 'FREE' : formatINR(order.shippingFee)}`,
      `Total: ${formatINR(order.totalAmount)}`,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${order.id}-receipt.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function renderDrawer() {
    const root = document.getElementById('drawer-root');
    if (!root || !state.drawerOpen) return;
    const items = enrichCart();
    const hasPhysical = items.some((i) => i.kind === 'book' && (i.format === 'physical' || i.format === 'combo'));
    const hasDigital = items.some((i) => i.kind === 'course' || i.kind === 'service' || (i.kind === 'book' && (i.format === 'pdf' || i.format === 'combo')));
    const subtotal = items.reduce((s, i) => s + i.lineTotal, 0);
    const shippingFee = hasPhysical ? (subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : PHYSICAL_SHIPPING_FEE) : 0;
    const totalAmount = subtotal + shippingFee;

    if (!hasPhysical && state.checkout.paymentMethod === 'COD') {
      state.checkout.paymentMethod = 'UPI';
    }

    const titleText =
      state.drawerView === 'bag'
        ? `Your Bag (${items.reduce((s, i) => s + i.quantity, 0)})`
        : state.drawerView === 'checkout'
          ? 'Verified Checkout'
          : 'Order Confirmed';

    let bodyHtml = '';
    if (state.drawerView === 'bag') {
      if (items.length === 0) {
        bodyHtml = `
          <div style="padding:72px 0;text-align:center;">
            <p class="font-serif" style="font-size:26px;margin:0 0 8px;">Your bag is empty</p>
            <p style="font-size:13px;color:var(--ink-secondary);margin:0 0 20px;">Browse books, video courses, or online services to get started.</p>
            <button type="button" class="btn btn-primary btn-sm" data-close-drawer>Explore Catalog</button>
          </div>`;
      } else {
        const freeRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
        bodyHtml = `
          ${hasPhysical ? `<div class="card-box" style="font-size:12px;margin-bottom:14px;">${freeRemaining === 0 ? '<strong style="color:var(--accent);">Your order qualifies for FREE physical shipping across India.</strong>' : `Add <strong class="font-mono">${formatINR(freeRemaining)}</strong> more for FREE physical shipping (otherwise ₹49).`}</div>` : ''}
          <div>
            ${items.map((item, idx) => `
              <div class="bag-item">
                <div class="bag-item-thumb ${item.kind === 'book' ? '' : 'wide'}">
                  ${
                    item.kind === 'book'
                      ? bookCoverHtml(item.book, 'sm')
                      : item.kind === 'course'
                        ? courseThumbHtml(item.course, false)
                        : `<div style="aspect-ratio:16/10;background:var(--accent);color:#fff;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:500;border-radius:3px;">Online Service</div>`
                  }
                </div>
                <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px;">
                  <div style="display:flex;justify-content:space-between;gap:8px;">
                    <div style="min-width:0;">
                      <div style="font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(item.title)}</div>
                      <div style="font-size:11px;color:var(--ink-secondary);">${esc(item.subtitle)} · ${esc(item.label)}</div>
                    </div>
                    <button type="button" data-remove-idx="${idx}" aria-label="Remove item" style="color:var(--ink-muted);font-size:16px;">×</button>
                  </div>
                  ${
                    item.kind === 'book'
                      ? `<div style="display:flex;gap:6px;flex-wrap:wrap;">
                          ${['physical', 'pdf', 'combo'].map((fmt) => `
                            <button type="button" class="btn btn-xs ${item.format === fmt ? 'btn-primary' : 'btn-outline'}" ${(fmt !== 'pdf' && item.book.stock <= 0) ? 'disabled' : ''} data-switch-idx="${idx}" data-switch-fmt="${fmt}">
                              ${fmt === 'physical' ? 'Physical' : fmt === 'pdf' ? 'PDF' : 'Combo'}
                            </button>`).join('')}
                        </div>`
                      : ''
                  }
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <div class="qty-box">
                      <button type="button" class="qty-btn" data-qty-idx="${idx}" data-qty-delta="-1">−</button>
                      <span class="qty-val tabular-nums">${item.quantity}</span>
                      <button type="button" class="qty-btn" data-qty-idx="${idx}" data-qty-delta="1">+</button>
                    </div>
                    <span class="font-mono tabular-nums" style="font-weight:600;font-size:13px;">${formatINR(item.lineTotal)}</span>
                  </div>
                </div>
              </div>`).join('')}
          </div>`;
      }
    } else if (state.drawerView === 'checkout') {
      const c = state.checkout;
      bodyHtml = `
        <form id="static-checkout-form" style="display:flex;flex-direction:column;gap:24px;">
          <section style="display:flex;flex-direction:column;gap:12px;">
            <h3 class="font-serif" style="margin:0;padding-bottom:6px;border-bottom:1px solid var(--hairline);font-size:21px;">01. Contact &amp; Delivery</h3>
            <label class="field-label"><span>Full Name</span><input type="text" required id="co-name" class="input" value="${esc(c.name)}" placeholder="e.g., Aarav Sharma" /></label>
            <div class="grid-2">
              <label class="field-label"><span>Mobile Number (+91)</span><input type="tel" required id="co-phone" class="input font-mono" value="${esc(c.phone)}" placeholder="9876543210" maxlength="14" /></label>
              <label class="field-label"><span>Email ID</span><input type="email" required id="co-email" class="input" value="${esc(c.email)}" placeholder="you@example.com" /></label>
            </div>
            ${
              hasPhysical
                ? `<label class="field-label"><span>Street Address &amp; Landmark</span><input type="text" required id="co-address" class="input" value="${esc(c.address)}" placeholder="House / Flat no., Road, Area" /></label>
                   <div class="grid-3">
                     <label class="field-label"><span>City</span><input type="text" required id="co-city" class="input" value="${esc(c.city)}" placeholder="Jaipur" /></label>
                     <label class="field-label"><span>State</span><select id="co-state" class="select">${INDIAN_STATES.map((st) => `<option value="${esc(st)}" ${c.state === st ? 'selected' : ''}>${esc(st)}</option>`).join('')}</select></label>
                     <label class="field-label"><span>PIN Code</span><input type="text" required id="co-pin" class="input font-mono" maxlength="6" value="${esc(c.pincode)}" placeholder="302001" /></label>
                   </div>`
                : `<div class="notice-box">Digital order (${hasDigital ? 'PDF / Course / Service' : 'Digital'}) — no shipping address required. Access details will be sent to your verified Email ID.</div>`
            }
          </section>

          <section style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid var(--hairline);padding-bottom:6px;">
              <h3 class="font-serif" style="margin:0;font-size:21px;">${hasOtpBackend() ? '02. Mandatory OTP Verification' : '02. Contact Verification'}</h3>
              <span style="font-size:11px;font-weight:600;color:var(--accent);">Required</span>
            </div>
            ${
              c.otpVerified
                ? `<div class="card-box accent" style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start;">
                    <div>
                      <div style="font-size:13px;font-weight:600;">${hasOtpBackend() ? 'OTP Verified' : 'Contact Confirmed'}</div>
                      <div style="font-size:12px;color:var(--ink-secondary);">Confirmed via ${c.otpVerified.channel === 'mobile' ? 'Mobile' : 'Email'} (${esc(c.otpVerified.maskedTarget)}).</div>
                    </div>
                    <button type="button" id="co-otp-reset" style="font-size:12px;text-decoration:underline;color:var(--ink-secondary);">Change</button>
                  </div>`
                : hasOtpBackend()
                  ? `<div class="card-box" style="display:flex;flex-direction:column;gap:12px;">
                      <div class="segmented">
                        <button type="button" class="seg-btn ${c.otpChannel === 'mobile' ? 'active' : ''}" data-otp-chan="mobile">Mobile OTP</button>
                        <button type="button" class="seg-btn ${c.otpChannel === 'email' ? 'active' : ''}" data-otp-chan="email">Email OTP</button>
                      </div>
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
                        <span id="co-otp-target-label" class="font-mono" style="font-size:12px;color:var(--ink-secondary);overflow:hidden;text-overflow:ellipsis;">${esc(c.otpChannel === 'mobile' ? (c.phone ? `+91 ${c.phone.replace(/\D/g, '').slice(-10)}` : 'Enter mobile above') : (c.email || 'Enter email above'))}</span>
                        <button type="button" class="btn btn-primary btn-xs" id="co-send-otp" ${c.otpSending || Date.now() < c.otpCooldownUntil ? 'disabled' : ''}>${c.otpSending ? 'Sending...' : Date.now() < c.otpCooldownUntil ? `Resend (${Math.ceil((c.otpCooldownUntil - Date.now()) / 1000)}s)` : c.otpSent ? 'Resend OTP' : 'Send OTP'}</button>
                      </div>
                      ${
                        c.otpStatus && ((c.otpChannel === 'mobile' && !c.otpStatus.smsConfigured) || (c.otpChannel === 'email' && !c.otpStatus.emailConfigured))
                          ? `<div class="notice-box" style="font-size:12px;line-height:1.5;">${c.otpChannel === 'mobile' ? 'Real SMS OTP is not active on the configured endpoint yet. Switch to Email OTP or configure SMS keys on your backend.' : 'Real Email OTP is not active on the configured endpoint yet. Configure email keys on your backend.'}</div>`
                          : ''
                      }
                      ${
                        c.otpSent
                          ? `<div style="border-top:1px solid var(--hairline);padding-top:10px;display:flex;flex-direction:column;gap:10px;">
                              ${c.otpInfo ? `<div class="notice-box" style="font-size:12px;line-height:1.5;">${esc(c.otpInfo)}</div>` : ''}
                              <div style="display:flex;gap:8px;">
                                <input type="text" id="co-otp-input" class="input font-mono" inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="${esc(c.otpInput)}" placeholder="Enter 6-digit OTP" />
                                <button type="button" class="btn btn-outline btn-sm" id="co-verify-otp" ${c.otpVerifying ? 'disabled' : ''}>${c.otpVerifying ? 'Verifying...' : 'Verify OTP'}</button>
                              </div>
                            </div>`
                          : ''
                      }
                      ${c.otpError ? `<div class="error-box">${esc(c.otpError)}</div>` : ''}
                    </div>`
                  : `<div class="card-box" style="display:flex;flex-direction:column;gap:12px;">
                      <div class="segmented">
                        <button type="button" class="seg-btn ${c.otpChannel === 'mobile' ? 'active' : ''}" data-otp-chan="mobile">Mobile (+91)</button>
                        <button type="button" class="seg-btn ${c.otpChannel === 'email' ? 'active' : ''}" data-otp-chan="email">Email ID</button>
                      </div>
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
                        <span id="co-otp-target-label" class="font-mono" style="font-size:12px;color:var(--ink-secondary);overflow:hidden;text-overflow:ellipsis;">${esc(c.otpChannel === 'mobile' ? (c.phone ? `+91 ${c.phone.replace(/\D/g, '').slice(-10)}` : 'Enter mobile above') : (c.email || 'Enter email above'))}</span>
                        <button type="button" class="btn btn-primary btn-xs" id="co-static-confirm">Confirm ${c.otpChannel === 'mobile' ? 'Mobile' : 'Email'}</button>
                      </div>
                      <div class="notice-box" style="font-size:12px;line-height:1.5;">
                        Live SMS/Email OTP delivery requires an external backend server. On static GitHub Pages, confirm your exact ${c.otpChannel === 'mobile' ? 'mobile number' : 'Email ID'} above and email your order receipt after checkout.
                      </div>
                      ${c.otpError ? `<div class="error-box">${esc(c.otpError)}</div>` : ''}
                    </div>`
            }
          </section>

          <section style="display:flex;flex-direction:column;gap:12px;">
            <h3 class="font-serif" style="margin:0;padding-bottom:6px;border-bottom:1px solid var(--hairline);font-size:21px;">03. Payment Method</h3>
            <div class="grid-2">
              <button type="button" class="card-box ${c.paymentMethod === 'UPI' ? 'accent' : ''}" style="text-align:left;" data-pay-method="UPI">
                <div style="font-size:13px;font-weight:600;">UPI Payment</div>
                <div style="font-size:11px;color:var(--ink-secondary);">GPay, PhonePe, Paytm, BHIM</div>
              </button>
              <button type="button" class="card-box ${c.paymentMethod === 'COD' ? 'accent' : ''}" style="text-align:left;" ${hasPhysical ? '' : 'disabled'} data-pay-method="COD">
                <div style="font-size:13px;font-weight:600;">Cash on Delivery</div>
                <div style="font-size:11px;color:var(--ink-secondary);">${hasPhysical ? 'Pay ₹0 extra on delivery' : 'Unavailable for digital-only'}</div>
              </button>
            </div>
            ${
              c.paymentMethod === 'UPI'
                ? `<div class="card-box" style="display:flex;flex-direction:column;gap:14px;">
                    <div class="upi-panel">
                      ${qrSvg(totalAmount)}
                      <div style="display:flex;flex-direction:column;gap:8px;">
                        <span style="font-size:12px;color:var(--ink-secondary);">Pay via any Indian UPI app to</span>
                        <div style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px;background:var(--surface-muted);border-radius:4px;">
                          <span class="font-mono" style="font-size:12px;font-weight:600;">${esc(STORE_UPI_ID)}</span>
                          <button type="button" id="co-copy-upi" style="font-size:11px;text-decoration:underline;">Copy</button>
                        </div>
                        <span style="font-size:11px;color:var(--ink-muted);">Google Pay · PhonePe · Paytm · BHIM</span>
                      </div>
                    </div>
                    <label class="field-label"><span>Your UPI ID or 12-digit Transaction Reference</span><input type="text" required id="co-upi-ref" class="input font-mono" value="${esc(c.upiRef)}" placeholder="e.g., aarav@okicici or 412345678901" /></label>
                  </div>`
                : `<div class="card-box" style="font-size:12px;color:var(--ink-secondary);">Pay <strong class="font-mono" style="color:var(--ink);">${formatINR(totalAmount)}</strong> in cash or UPI to the delivery partner when your books arrive.</div>`
            }
          </section>

          ${c.submitError ? `<div class="error-box">${esc(c.submitError)}</div>` : ''}
        </form>`;
    } else if (state.drawerView === 'success' && state.completedOrder) {
      const o = state.completedOrder;
      bodyHtml = `
        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="card-box accent" style="text-align:center;padding:24px;">
            <div style="font-size:12px;color:var(--ink-secondary);">Order confirmed</div>
            <div class="font-mono" style="font-size:24px;font-weight:600;margin:6px 0;">${esc(o.id)}</div>
            <div style="font-size:12px;color:var(--ink-secondary);">Verified via ${o.otpVerifiedVia === 'mobile' ? 'Mobile' : 'Email'} (${esc(o.otpVerifiedTarget)}) · ${esc(o.paymentStatus)}</div>
          </div>
          <div style="border-top:1px solid var(--hairline);border-bottom:1px solid var(--hairline);padding:14px 0;">
            ${o.items.map((it) => `
              <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px;">
                <div><strong>${esc(it.title)} × ${it.quantity}</strong><div style="font-size:11px;color:var(--ink-secondary);">${esc(it.label)}</div></div>
                <span class="font-mono tabular-nums">${formatINR(it.lineTotal)}</span>
              </div>`).join('')}
            <div style="display:flex;justify-content:space-between;border-top:1px solid var(--hairline);padding-top:10px;font-weight:600;">
              <span>Total (${esc(o.paymentMethod)})</span>
              <span class="font-mono tabular-nums">${formatINR(o.totalAmount)}</span>
            </div>
          </div>
          ${o.hasPhysical && o.customer.address ? `<div style="font-size:12px;color:var(--ink-secondary);"><strong style="color:var(--ink);">Shipping to:</strong> ${esc(o.customer.name)}, ${esc(o.customer.address)}, ${esc(o.customer.city)}, ${esc(o.customer.state)} — ${esc(o.customer.pincode)}</div>` : ''}
          ${o.hasDigital ? `<div class="notice-box">Digital editions, course access, or service scheduling details are prepared for <strong>${esc(o.customer.email)}</strong>.</div>` : ''}
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;gap:10px;">
              <button type="button" class="btn btn-primary btn-sm" style="flex:1;" id="receipt-download-btn">Download Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="receipt-print-btn">Print</button>
            </div>
            <a class="btn btn-outline btn-sm btn-block" href="${esc(`mailto:${STORE_EMAIL}?subject=${encodeURIComponent(`Order Confirmation ${o.id} — ${STORE_NAME}`)}&body=${encodeURIComponent(`Order ID: ${o.id}\nName: ${o.customer.name}\nMobile: +91 ${o.customer.phone}\nEmail: ${o.customer.email}\nPayment: ${o.paymentStatus}${o.upiRef ? ` (${o.upiRef})` : ''}\nTotal: ${formatINR(o.totalAmount)}\n\nItems:\n${o.items.map((it) => `- ${it.title} [${it.label}] x${it.quantity} = ${formatINR(it.lineTotal)}`).join('\n')}`)}`)}">Email Order to ${esc(STORE_EMAIL)}</a>
          </div>
        </div>`;
    }

    const footerHtml =
      state.drawerView !== 'success' && items.length > 0
        ? `<div class="drawer-footer">
            <div style="font-size:12px;color:var(--ink-secondary);display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;justify-content:space-between;"><span>Subtotal</span><span class="font-mono tabular-nums" style="color:var(--ink);">${formatINR(subtotal)}</span></div>
              <div style="display:flex;justify-content:space-between;"><span>Shipping</span><span class="font-mono tabular-nums" style="color:var(--ink);">${shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}</span></div>
              <div style="display:flex;justify-content:space-between;border-top:1px solid var(--hairline);padding-top:8px;font-size:14px;font-weight:600;color:var(--ink);"><span>Total Payable</span><span class="font-mono tabular-nums">${formatINR(totalAmount)}</span></div>
            </div>
            ${
              state.drawerView === 'bag'
                ? `<button type="button" class="btn btn-primary btn-block" id="drawer-go-checkout">Proceed to Checkout</button>`
                : `<button type="submit" form="static-checkout-form" class="btn btn-primary btn-block" ${state.checkout.otpVerified ? '' : 'disabled'}>${state.checkout.otpVerified ? `Confirm Order · ${formatINR(totalAmount)}` : hasOtpBackend() ? 'Verify OTP to Place Order' : 'Confirm Contact to Place Order'}</button>`
            }
          </div>`
        : '';

    root.innerHTML = `
      <div class="backdrop backdrop-drawer" data-drawer-backdrop role="dialog" aria-modal="true">
        <aside class="drawer">
          <div class="drawer-header">
            <div style="display:flex;align-items:center;gap:10px;">
              ${state.drawerView === 'checkout' ? `<button type="button" id="drawer-back-bag" aria-label="Back to bag" style="font-size:18px;color:var(--ink-secondary);">←</button>` : ''}
              <h2 class="drawer-title">${esc(titleText)}</h2>
            </div>
            <button type="button" data-close-drawer aria-label="Close drawer">${closeIconSvg()}</button>
          </div>
          <div class="drawer-body">${bodyHtml}</div>
          ${footerHtml}
        </aside>
      </div>`;

    wireCoverImageFallbacks(root);
    root.querySelector('[data-drawer-backdrop]').addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-drawer-backdrop')) closeDrawer();
    });
    root.querySelectorAll('[data-close-drawer]').forEach((el) => el.addEventListener('click', closeDrawer));

    const backBtn = document.getElementById('drawer-back-bag');
    if (backBtn) backBtn.addEventListener('click', () => { state.drawerView = 'bag'; renderDrawer(); });

    const goCheckout = document.getElementById('drawer-go-checkout');
    if (goCheckout) goCheckout.addEventListener('click', () => { state.drawerView = 'checkout'; renderDrawer(); });

    root.querySelectorAll('[data-remove-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cart.splice(Number(btn.getAttribute('data-remove-idx')), 1);
        persistAll(); updateBagCounter(); renderDrawer();
      });
    });

    root.querySelectorAll('[data-qty-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-qty-idx'));
        const delta = Number(btn.getAttribute('data-qty-delta'));
        const item = state.cart[idx];
        if (!item) return;
        const next = item.quantity + delta;
        if (next <= 0) state.cart.splice(idx, 1);
        else {
          if (item.kind === 'book' && item.format !== 'pdf') {
            const book = state.books.find((b) => b.id === item.itemId);
            if (book && next > book.stock) {
              showToast(`Only ${book.stock} physical copy/copies left.`);
              return;
            }
          }
          item.quantity = Math.min(20, next);
        }
        persistAll(); updateBagCounter(); renderDrawer();
      });
    });

    root.querySelectorAll('[data-switch-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-switch-idx'));
        const fmt = btn.getAttribute('data-switch-fmt');
        const item = state.cart[idx];
        if (!item || item.kind !== 'book') return;
        item.format = fmt;
        persistAll(); renderDrawer();
      });
    });

    // Checkout form bindings
    const syncField = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        state.checkout[key] = el.value;
        if (key === 'phone' || key === 'email') {
          const ch = key === 'phone' ? 'mobile' : 'email';
          const norm = key === 'phone' ? el.value.replace(/\D/g, '').slice(-10) : el.value.trim().toLowerCase();
          if (state.checkout.otpChannel === ch) {
            const label = document.getElementById('co-otp-target-label');
            if (label) {
              label.textContent = ch === 'mobile'
                ? (el.value ? `+91 ${norm}` : 'Enter mobile above')
                : (el.value || 'Enter email above');
            }
          }
          if (state.checkout.otpVerified && state.checkout.otpVerified.channel === ch && state.checkout.otpVerified.target !== norm) {
            state.checkout.otpVerified = null;
            state.checkout.otpSent = false;
            state.checkout.otpChallengeToken = '';
            state.checkout.otpInfo = '';
            renderDrawer();
          } else if (state.checkout.otpSent && state.checkout.otpChannel === ch && state.checkout.otpSentTarget !== norm) {
            state.checkout.otpSent = false;
            state.checkout.otpChallengeToken = '';
            state.checkout.otpInfo = '';
            state.checkout.otpInput = '';
            renderDrawer();
          }
        }
      });
    };
    syncField('co-name', 'name');
    syncField('co-phone', 'phone');
    syncField('co-email', 'email');
    syncField('co-address', 'address');
    syncField('co-city', 'city');
    syncField('co-state', 'state');
    syncField('co-pin', 'pincode');
    syncField('co-upi-ref', 'upiRef');
    syncField('co-otp-input', 'otpInput');

    if (Date.now() < state.checkout.otpCooldownUntil) {
      startOtpCooldownTimer();
    }

    root.querySelectorAll('[data-otp-chan]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.checkout.otpChannel = btn.getAttribute('data-otp-chan');
        state.checkout.otpSent = false;
        state.checkout.otpChallengeToken = '';
        state.checkout.otpSentTarget = '';
        state.checkout.otpInfo = '';
        state.checkout.otpInput = '';
        state.checkout.otpError = '';
        renderDrawer();
      });
    });

    const staticConfirmBtn = document.getElementById('co-static-confirm');
    if (staticConfirmBtn) {
      staticConfirmBtn.addEventListener('click', () => {
        const c = state.checkout;
        c.otpError = '';
        const target = c.otpChannel === 'mobile' ? c.phone.replace(/\D/g, '').slice(-10) : c.email.trim().toLowerCase();
        if (c.otpChannel === 'mobile' && !/^[6-9]\d{9}$/.test(target)) {
          c.otpError = 'Enter a valid 10-digit Indian mobile number above first.';
          renderDrawer(); return;
        }
        if (c.otpChannel === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(target)) {
          c.otpError = 'Enter a valid Email ID above first.';
          renderDrawer(); return;
        }
        c.otpVerified = {
          channel: c.otpChannel,
          target,
          maskedTarget: maskTarget(c.otpChannel, target),
        };
        c.otpError = '';
        c.submitError = '';
        showToast(`${c.otpChannel === 'mobile' ? 'Mobile' : 'Email'} confirmed for checkout.`);
        renderDrawer();
      });
    }

    const sendOtpBtn = document.getElementById('co-send-otp');
    if (sendOtpBtn) {
      sendOtpBtn.addEventListener('click', async () => {
        const c = state.checkout;
        if (c.otpSending || !hasOtpBackend()) return;
        c.otpError = '';
        c.otpInfo = '';
        const target = c.otpChannel === 'mobile' ? c.phone.replace(/\D/g, '').slice(-10) : c.email.trim().toLowerCase();
        if (c.otpChannel === 'mobile' && !/^[6-9]\d{9}$/.test(target)) {
          c.otpError = 'Enter a valid 10-digit Indian mobile number first.';
          renderDrawer(); return;
        }
        if (c.otpChannel === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(target)) {
          c.otpError = 'Enter a valid Email ID first.';
          renderDrawer(); return;
        }
        if (Date.now() < c.otpCooldownUntil) {
          c.otpError = `Please wait ${Math.ceil((c.otpCooldownUntil - Date.now()) / 1000)}s before resending.`;
          renderDrawer(); return;
        }

        c.otpSending = true;
        renderDrawer();

        try {
          const res = await fetch(otpEndpoint('/api/otp/send'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ channel: c.otpChannel, target }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            if (data.retryAfterSec) {
              c.otpCooldownUntil = Date.now() + Number(data.retryAfterSec) * 1000;
              startOtpCooldownTimer();
            }
            c.otpError = data.error || 'Could not send OTP right now. Please try again.';
            return;
          }
          c.otpSent = true;
          c.otpChallengeToken = String(data.challengeToken || '');
          c.otpSentTarget = target;
          c.otpInput = '';
          c.otpInfo = `We sent a 6-digit OTP to ${data.maskedTarget || maskTarget(c.otpChannel, target)}. Enter the code you received (valid for 5 minutes).`;
          c.otpCooldownUntil = Date.now() + (Number(data.resendAfterSec || 30) * 1000);
          startOtpCooldownTimer();
          showToast(`OTP sent to ${data.maskedTarget || 'your device'}.`);
        } catch {
          c.otpError = 'Could not reach the OTP server. Please check your connection and try again.';
        } finally {
          c.otpSending = false;
          renderDrawer();
        }
      });
    }

    const verifyOtpBtn = document.getElementById('co-verify-otp');
    if (verifyOtpBtn) {
      verifyOtpBtn.addEventListener('click', async () => {
        const c = state.checkout;
        if (c.otpVerifying || !hasOtpBackend()) return;
        const entered = c.otpInput.replace(/\D/g, '');
        if (!/^\d{6}$/.test(entered)) {
          c.otpError = 'Enter the 6-digit OTP sent to your phone or email.';
          renderDrawer(); return;
        }
        const target = c.otpChannel === 'mobile' ? c.phone.replace(/\D/g, '').slice(-10) : c.email.trim().toLowerCase();
        c.otpVerifying = true;
        c.otpError = '';
        renderDrawer();

        try {
          const res = await fetch(otpEndpoint('/api/otp/verify'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              channel: c.otpChannel,
              target,
              otp: entered,
              challengeToken: c.otpChallengeToken,
            }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.verified) {
            c.otpError = data.error || 'Incorrect OTP. Please try again.';
            if (data.expired) {
              c.otpSent = false;
              c.otpChallengeToken = '';
              c.otpInfo = '';
            }
            return;
          }
          stopOtpCooldownTimer();
          c.otpVerified = {
            channel: data.channel || c.otpChannel,
            target,
            maskedTarget: data.maskedTarget || maskTarget(c.otpChannel, target),
            verificationToken: data.verificationToken || '',
          };
          c.otpChallengeToken = '';
          c.otpSent = false;
          c.otpInfo = '';
          c.otpInput = '';
          c.otpError = '';
          c.submitError = '';
          showToast('OTP verified successfully.');
        } catch {
          c.otpError = 'Could not verify OTP right now. Please try again.';
        } finally {
          c.otpVerifying = false;
          renderDrawer();
        }
      });
    }

    const otpResetBtn = document.getElementById('co-otp-reset');
    if (otpResetBtn) {
      otpResetBtn.addEventListener('click', () => {
        stopOtpCooldownTimer();
        state.checkout.otpVerified = null;
        state.checkout.otpSent = false;
        state.checkout.otpChallengeToken = '';
        state.checkout.otpSentTarget = '';
        state.checkout.otpInfo = '';
        state.checkout.otpInput = '';
        state.checkout.otpError = '';
        renderDrawer();
      });
    }

    root.querySelectorAll('[data-pay-method]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.checkout.paymentMethod = btn.getAttribute('data-pay-method');
        renderDrawer();
      });
    });

    const copyUpiBtn = document.getElementById('co-copy-upi');
    if (copyUpiBtn) {
      copyUpiBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(STORE_UPI_ID);
          showToast(`Copied UPI ID: ${STORE_UPI_ID}`);
        } catch {
          showToast(STORE_UPI_ID);
        }
      });
    }

    const form = document.getElementById('static-checkout-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const c = state.checkout;
        c.submitError = '';
        if (!c.otpVerified) {
          c.submitError = 'Complete mandatory OTP verification first.';
          renderDrawer(); return;
        }
        const phone = c.phone.replace(/\D/g, '').slice(-10);
        const email = c.email.trim().toLowerCase();
        if (!/^[6-9]\d{9}$/.test(phone)) {
          c.submitError = 'Enter a valid 10-digit Indian mobile number.';
          renderDrawer(); return;
        }
        if (hasPhysical && !/^[1-9]\d{5}$/.test(c.pincode.replace(/\D/g, ''))) {
          c.submitError = 'Enter a valid 6-digit Indian PIN code.';
          renderDrawer(); return;
        }
        if (c.paymentMethod === 'UPI') {
          const ref = c.upiRef.trim();
          const validUpi = /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(ref);
          const validUtr = /^[0-9]{10,18}$/.test(ref);
          if (!validUpi && !validUtr) {
            c.submitError = 'Enter a valid UPI ID (name@okicici) or 12-digit transaction reference.';
            renderDrawer(); return;
          }
        }

        // Decrement physical stock & increment course counts
        items.forEach((it) => {
          if (it.kind === 'book' && (it.format === 'physical' || it.format === 'combo')) {
            const bk = state.books.find((b) => b.id === it.itemId);
            if (bk) bk.stock = Math.max(0, bk.stock - it.quantity);
          }
          if (it.kind === 'course') {
            const cr = state.courses.find((x) => x.id === it.itemId);
            if (cr) cr.studentsCount += it.quantity;
          }
        });

        const order = {
          id: `OBS-2026-${String(1001 + state.orders.length).padStart(4, '0')}`,
          createdAt: new Date().toISOString(),
          items: items.map(({ title, label, quantity, unitPrice, lineTotal, kind, itemId, format }) => ({ title, label, quantity, unitPrice, lineTotal, kind, itemId, format })),
          customer: {
            name: c.name.trim(), phone, email,
            ...(hasPhysical ? { address: c.address.trim(), city: c.city.trim(), state: c.state, pincode: c.pincode.replace(/\D/g, '') } : {}),
          },
          paymentMethod: c.paymentMethod,
          paymentStatus: c.paymentMethod === 'UPI' ? 'Paid (UPI)' : 'Pay on Delivery',
          upiRef: c.paymentMethod === 'UPI' ? c.upiRef.trim() : undefined,
          otpVerifiedVia: c.otpVerified.channel,
          otpVerifiedTarget: c.otpVerified.maskedTarget,
          hasPhysical, hasDigital, subtotal, shippingFee, totalAmount,
          status: 'Confirmed',
        };

        state.orders.unshift(order);
        state.completedOrder = order;
        state.cart = [];
        stopOtpCooldownTimer();
        c.otpVerified = null;
        c.otpSent = false;
        c.otpChallengeToken = '';
        c.otpSentTarget = '';
        c.otpInfo = '';
        c.otpInput = '';
        c.upiRef = '';
        state.drawerView = 'success';
        persistAll();
        updateBagCounter();
        renderAllStoreSections();
        renderDrawer();
      });
    }

    const dlBtn = document.getElementById('receipt-download-btn');
    if (dlBtn) dlBtn.addEventListener('click', () => downloadReceipt(state.completedOrder));
    const prBtn = document.getElementById('receipt-print-btn');
    if (prBtn) prBtn.addEventListener('click', () => window.print());
  }

  /* ---------------- Admin Panel ---------------- */
  function openAdminView() {
    state.view = 'admin';
    document.getElementById('storefront-view').classList.add('hidden');
    document.getElementById('admin-view').classList.remove('hidden');
    document.getElementById('nav-admin-btn').classList.add('active');
    renderAdminView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeAdminView() {
    state.view = 'store';
    document.getElementById('admin-view').classList.add('hidden');
    document.getElementById('storefront-view').classList.remove('hidden');
    document.getElementById('nav-admin-btn').classList.remove('active');
    renderAllStoreSections();
  }

  function renderAdminView() {
    const root = document.getElementById('admin-view');
    if (!root) return;

    if (!state.adminUnlocked) {
      const cred = loadJson(STORAGE_KEYS.adminCred, null);
      const needsSetup = !cred || !cred.hash;
      root.innerHTML = `
        <div class="container" style="max-width:460px;padding:64px 20px;">
          <button type="button" id="admin-exit-btn" style="font-size:12px;color:var(--ink-secondary);margin-bottom:24px;">← Back to Online Book Store</button>
          <div class="card-box" style="padding:32px;">
            <p class="eyebrow">${needsSetup ? 'First-Run Admin Setup' : 'Admin Access'}</p>
            <h1 class="font-serif" style="margin:8px 0 8px;font-size:32px;">${needsSetup ? 'Create Admin Passcode' : 'Admin Sign In'}</h1>
            <p style="margin:0 0 22px;font-size:12px;color:var(--ink-secondary);line-height:1.55;">
              ${needsSetup ? `Set your private passcode to manage books stock, video courses, online services, and orders for ${STORE_EMAIL}. Stored safely as a salted SHA-256 hash in this browser.` : 'Enter your store Admin passcode to manage inventory and orders.'}
            </p>
            <form id="admin-auth-form" style="display:flex;flex-direction:column;gap:14px;">
              <label class="field-label"><span>${needsSetup ? 'New Passcode (min 8 chars)' : 'Passcode'}</span><input type="password" required minlength="${needsSetup ? 8 : 1}" id="admin-pass" class="input" /></label>
              ${needsSetup ? `<label class="field-label"><span>Confirm Passcode</span><input type="password" required minlength="8" id="admin-pass2" class="input" /></label>` : ''}
              ${state.adminError ? `<div class="error-box">${esc(state.adminError)}</div>` : ''}
              <button type="submit" class="btn btn-primary btn-block">${needsSetup ? 'Set Passcode & Open Admin' : 'Sign In to Admin'}</button>
            </form>
          </div>
        </div>`;

      document.getElementById('admin-exit-btn').addEventListener('click', closeAdminView);
      document.getElementById('admin-auth-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        state.adminError = '';
        const p1 = document.getElementById('admin-pass').value;
        if (needsSetup) {
          const p2 = document.getElementById('admin-pass2').value;
          if (p1.length < 8) { state.adminError = 'Choose at least 8 characters.'; renderAdminView(); return; }
          if (p1 !== p2) { state.adminError = 'Passcodes do not match.'; renderAdminView(); return; }
          const salt = randomSaltHex();
          const hash = await hashPasscode(p1, salt);
          saveJson(STORAGE_KEYS.adminCred, { salt, hash });
          state.adminUnlocked = true;
          renderAdminView();
        } else {
          const hash = await hashPasscode(p1, cred.salt);
          if (hash !== cred.hash) { state.adminError = 'Incorrect admin passcode.'; renderAdminView(); return; }
          state.adminUnlocked = true;
          renderAdminView();
        }
      });
      return;
    }

    const totalStock = state.books.reduce((s, b) => s + Number(b.stock || 0), 0);
    const lowOrOut = state.books.filter((b) => b.stock <= 5).length;
    const revenue = state.orders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + o.totalAmount, 0);

    let tabContent = '';
    if (state.adminTab === 'books') {
      const q = state.adminSearch.trim().toLowerCase();
      const rows = state.books.filter((b) => {
        if (state.adminCategory !== 'ALL' && b.category !== state.adminCategory) return false;
        if (state.adminStockFilter === 'in' && b.stock <= 5) return false;
        if (state.adminStockFilter === 'low' && (b.stock === 0 || b.stock > 5)) return false;
        if (state.adminStockFilter === 'out' && b.stock > 0) return false;
        if (!q) return true;
        return b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.isbn.includes(q);
      });

      tabContent = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:18px;">
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <input type="search" id="adm-search" class="input" style="width:220px;padding:7px 12px;font-size:12px;" value="${esc(state.adminSearch)}" placeholder="Search title, author, ISBN" />
            <select id="adm-cat" class="select" style="width:auto;padding:7px 10px;font-size:12px;">
              <option value="ALL">All Categories</option>
              ${BOOK_CATEGORIES.map((c) => `<option value="${esc(c)}" ${state.adminCategory === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
          </div>
          <button type="button" class="btn btn-primary btn-xs" id="adm-add-book">+ Add New Book</button>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Book</th><th>Category</th><th>Print / PDF / Combo</th><th>Physical Stock</th><th>Status</th><th style="text-align:right;">Actions</th></tr>
            </thead>
            <tbody>
              ${rows.map((b) => `
                <tr>
                  <td><strong>${esc(b.title)}</strong><div style="font-size:11px;color:var(--ink-muted);">${esc(b.author)} · <span class="font-mono">${esc(b.isbn)}</span></div></td>
                  <td style="color:var(--ink-secondary);">${esc(b.category)}</td>
                  <td class="font-mono tabular-nums">${formatINR(b.physicalPrice)} / ${formatINR(b.pdfPrice)} / ${formatINR(b.comboPrice)}</td>
                  <td>
                    <div style="display:inline-flex;align-items:center;gap:6px;">
                      <button type="button" class="btn btn-outline btn-xs" data-stk-dec="${esc(b.id)}">−</button>
                      <input type="number" min="0" max="10000" class="stock-input" value="${b.stock}" data-stk-val="${esc(b.id)}" />
                      <button type="button" class="btn btn-outline btn-xs" data-stk-inc="${esc(b.id)}">+</button>
                      <button type="button" class="btn btn-primary btn-xs" data-stk-save="${esc(b.id)}">Save</button>
                    </div>
                  </td>
                  <td class="${b.stock === 0 ? 'stock-out' : b.stock <= 5 ? 'stock-low' : 'stock-ok'}">${b.stock === 0 ? 'Out' : b.stock <= 5 ? 'Low' : 'In stock'}</td>
                  <td style="text-align:right;white-space:nowrap;">
                    <button type="button" class="btn btn-outline btn-xs" data-adm-del-book="${esc(b.id)}">${state.adminPendingDelete === b.id ? 'Confirm?' : 'Delete'}</button>
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>`;
    } else if (state.adminTab === 'courses') {
      tabContent = `
        <div style="display:flex;justify-content:flex-end;margin-top:18px;">
          <button type="button" class="btn btn-primary btn-xs" id="adm-add-course">+ Add Video Course</button>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Course</th><th>Category</th><th>Duration</th><th>Price (MRP)</th><th>Enrolled</th><th style="text-align:right;">Actions</th></tr></thead>
            <tbody>
              ${state.courses.map((c) => `
                <tr>
                  <td><strong>${esc(c.title)}</strong><div style="font-size:11px;color:var(--ink-muted);">${esc(c.instructor)}</div></td>
                  <td>${esc(c.category)}</td>
                  <td class="font-mono">${esc(c.duration)}</td>
                  <td class="font-mono tabular-nums">${formatINR(c.price)} <span style="color:var(--ink-muted);text-decoration:line-through;">${formatINR(c.originalPrice)}</span></td>
                  <td class="font-mono tabular-nums">${Number(c.studentsCount).toLocaleString('en-IN')}</td>
                  <td style="text-align:right;"><button type="button" class="btn btn-outline btn-xs" data-adm-del-course="${esc(c.id)}">${state.adminPendingDelete === c.id ? 'Confirm?' : 'Delete'}</button></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>`;
    } else if (state.adminTab === 'services') {
      tabContent = `
        <div style="display:flex;justify-content:flex-end;margin-top:18px;">
          <button type="button" class="btn btn-primary btn-xs" id="adm-add-service">+ Add Online Service</button>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Service</th><th>Category</th><th>Turnaround</th><th>Fee</th><th>Slots</th><th style="text-align:right;">Actions</th></tr></thead>
            <tbody>
              ${state.services.map((s) => `
                <tr>
                  <td><strong>${esc(s.title)}</strong><div style="font-size:11px;color:var(--ink-muted);">${esc(s.sessionInfo)}</div></td>
                  <td>${esc(s.category)}</td>
                  <td>${esc(s.deliveryTime)}</td>
                  <td class="font-mono tabular-nums">${formatINR(s.price)}</td>
                  <td><button type="button" class="btn ${s.available ? 'btn-primary' : 'btn-outline'} btn-xs" data-adm-toggle-svc="${esc(s.id)}">${s.available ? 'Open' : 'Paused'}</button></td>
                  <td style="text-align:right;"><button type="button" class="btn btn-outline btn-xs" data-adm-del-svc="${esc(s.id)}">${state.adminPendingDelete === s.id ? 'Confirm?' : 'Delete'}</button></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>`;
    } else {
      tabContent = `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Payment / OTP</th><th>Total</th><th style="text-align:right;">Status</th></tr></thead>
            <tbody>
              ${
                state.orders.length === 0
                  ? `<tr><td colspan="6" style="padding:40px;text-align:center;color:var(--ink-secondary);">No orders placed yet. Verified checkout orders appear here immediately.</td></tr>`
                  : state.orders.map((o) => `
                      <tr>
                        <td class="font-mono"><strong>${esc(o.id)}</strong></td>
                        <td>${esc(o.customer.name)}<div style="font-size:11px;color:var(--ink-muted);">+91 ${esc(o.customer.phone)} · ${esc(o.customer.email)}</div></td>
                        <td>${o.items.map((it) => `<div>${esc(it.title)} × ${it.quantity} <span style="color:var(--ink-muted);">(${esc(it.label)})</span></div>`).join('')}</td>
                        <td>${esc(o.paymentStatus)}<div style="font-size:11px;color:var(--ink-muted);">OTP: ${esc(o.otpVerifiedVia)}</div></td>
                        <td class="font-mono tabular-nums"><strong>${formatINR(o.totalAmount)}</strong></td>
                        <td style="text-align:right;">
                          <select class="select" style="width:auto;padding:5px 8px;font-size:11px;" data-order-status="${esc(o.id)}">
                            ${ORDER_STATUSES.map((st) => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                          </select>
                        </td>
                      </tr>`).join('')
              }
            </tbody>
          </table>
        </div>`;
    }

    root.innerHTML = `
      <div class="container admin-wrap">
        <div class="admin-header">
          <div>
            <button type="button" id="admin-exit-btn" style="font-size:12px;color:var(--ink-secondary);">← Back to Storefront</button>
            <h1 class="font-serif" style="margin:6px 0 4px;font-size:34px;">Store Admin &amp; Stock Manager</h1>
            <p style="margin:0;font-size:13px;color:var(--ink-secondary);">Manage physical book stock, video courses, online services, and customer orders.</p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="admin-signout-btn">Sign Out</button>
        </div>

        <div class="kpi-strip">
          <div class="kpi-cell"><p class="kpi-label">Catalog Titles</p><p class="kpi-val tabular-nums">${state.books.length}</p></div>
          <div class="kpi-cell"><p class="kpi-label">Physical Stock Units</p><p class="kpi-val tabular-nums">${totalStock}</p></div>
          <div class="kpi-cell"><p class="kpi-label">Low / Out of Stock</p><p class="kpi-val tabular-nums">${lowOrOut}</p></div>
          <div class="kpi-cell"><p class="kpi-label">Orders &amp; Revenue</p><p class="kpi-val tabular-nums">${formatINR(revenue)} <span style="font-size:12px;font-family:var(--font-sans);color:var(--ink-muted);">(${state.orders.length})</span></p></div>
        </div>

        <div style="margin-top:24px;display:flex;flex-wrap:wrap;gap:6px;background:var(--surface-muted);padding:4px;border-radius:4px;width:fit-content;">
          ${[['books', `Books (${state.books.length})`], ['courses', `Video Courses (${state.courses.length})`], ['services', `Online Services (${state.services.length})`], ['orders', `Orders (${state.orders.length})`]].map(([id, label]) => `
            <button type="button" class="seg-btn ${state.adminTab === id ? 'active' : ''}" data-adm-tab="${id}">${label}</button>`).join('')}
        </div>

        ${state.adminMessage ? `<div class="card-box accent" style="margin-top:14px;font-size:12px;padding:10px 14px;">${esc(state.adminMessage)}</div>` : ''}
        ${tabContent}
      </div>`;

    document.getElementById('admin-exit-btn').addEventListener('click', closeAdminView);
    document.getElementById('admin-signout-btn').addEventListener('click', () => { state.adminUnlocked = false; renderAdminView(); });
    root.querySelectorAll('[data-adm-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.adminTab = btn.getAttribute('data-adm-tab');
        state.adminPendingDelete = null;
        renderAdminView();
      });
    });

    const admSearch = document.getElementById('adm-search');
    if (admSearch) admSearch.addEventListener('input', () => { state.adminSearch = admSearch.value; renderAdminView(); });
    const admCat = document.getElementById('adm-cat');
    if (admCat) admCat.addEventListener('change', () => { state.adminCategory = admCat.value; renderAdminView(); });

    root.querySelectorAll('[data-stk-dec]').forEach((btn) => btn.addEventListener('click', () => {
      const b = state.books.find((x) => x.id === btn.getAttribute('data-stk-dec'));
      if (b) { b.stock = Math.max(0, b.stock - 1); persistAll(); renderAdminView(); }
    }));
    root.querySelectorAll('[data-stk-inc]').forEach((btn) => btn.addEventListener('click', () => {
      const b = state.books.find((x) => x.id === btn.getAttribute('data-stk-inc'));
      if (b) { b.stock = Math.min(10000, b.stock + 1); persistAll(); renderAdminView(); }
    }));
    root.querySelectorAll('[data-stk-save]').forEach((btn) => btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-stk-save');
      const inp = root.querySelector(`[data-stk-val="${id}"]`);
      const b = state.books.find((x) => x.id === id);
      if (b && inp) {
        b.stock = Math.max(0, Math.min(10000, Math.round(Number(inp.value) || 0)));
        persistAll();
        showToast(`Stock saved for "${b.title}" (${b.stock} units).`);
        renderAdminView();
      }
    }));
    root.querySelectorAll('[data-adm-del-book]').forEach((btn) => btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-adm-del-book');
      if (state.adminPendingDelete !== id) { state.adminPendingDelete = id; renderAdminView(); return; }
      state.books = state.books.filter((b) => b.id !== id);
      state.adminPendingDelete = null; persistAll(); renderAdminView();
    }));
    root.querySelectorAll('[data-adm-del-course]').forEach((btn) => btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-adm-del-course');
      if (state.adminPendingDelete !== id) { state.adminPendingDelete = id; renderAdminView(); return; }
      state.courses = state.courses.filter((c) => c.id !== id);
      state.adminPendingDelete = null; persistAll(); renderAdminView();
    }));
    root.querySelectorAll('[data-adm-toggle-svc]').forEach((btn) => btn.addEventListener('click', () => {
      const s = state.services.find((x) => x.id === btn.getAttribute('data-adm-toggle-svc'));
      if (s) { s.available = !s.available; persistAll(); renderAdminView(); }
    }));
    root.querySelectorAll('[data-adm-del-svc]').forEach((btn) => btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-adm-del-svc');
      if (state.adminPendingDelete !== id) { state.adminPendingDelete = id; renderAdminView(); return; }
      state.services = state.services.filter((s) => s.id !== id);
      state.adminPendingDelete = null; persistAll(); renderAdminView();
    }));
    root.querySelectorAll('[data-order-status]').forEach((sel) => sel.addEventListener('change', () => {
      const o = state.orders.find((x) => x.id === sel.getAttribute('data-order-status'));
      if (o) { o.status = sel.value; persistAll(); showToast(`Order ${o.id} marked as ${o.status}.`); }
    }));

    const addBookBtn = document.getElementById('adm-add-book');
    if (addBookBtn) addBookBtn.addEventListener('click', openAddBookModal);
    const addCourseBtn = document.getElementById('adm-add-course');
    if (addCourseBtn) addCourseBtn.addEventListener('click', openAddCourseModal);
    const addServiceBtn = document.getElementById('adm-add-service');
    if (addServiceBtn) addServiceBtn.addEventListener('click', openAddServiceModal);
  }

  function openAddBookModal() {
    const root = document.getElementById('modal-root');
    root.innerHTML = `
      <div class="backdrop" data-modal-backdrop role="dialog" aria-modal="true">
        <div class="modal-card narrow">
          <button type="button" class="modal-close" data-close-modal aria-label="Close">${closeIconSvg()}</button>
          <h3 class="font-serif" style="margin:0 0 16px;font-size:28px;">Add New Book</h3>
          <form id="adm-book-form" style="display:flex;flex-direction:column;gap:12px;">
            <label class="field-label"><span>Title</span><input required id="nb-title" class="input" /></label>
            <div class="grid-2">
              <label class="field-label"><span>Author</span><input required id="nb-author" class="input" /></label>
              <label class="field-label"><span>ISBN</span><input id="nb-isbn" class="input font-mono" placeholder="9780735211292" /></label>
            </div>
            <label class="field-label"><span>Category</span><select id="nb-cat" class="select">${BOOK_CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select></label>
            <div class="grid-4">
              <label class="field-label"><span>Print (₹)</span><input required type="number" min="1" id="nb-phys" class="input font-mono" value="399" /></label>
              <label class="field-label"><span>PDF (₹)</span><input required type="number" min="1" id="nb-pdf" class="input font-mono" value="149" /></label>
              <label class="field-label"><span>Combo (₹)</span><input required type="number" min="1" id="nb-combo" class="input font-mono" value="479" /></label>
              <label class="field-label"><span>Stock</span><input required type="number" min="0" id="nb-stock" class="input font-mono" value="15" /></label>
            </div>
            <label class="field-label"><span>Summary</span><textarea required rows="2" id="nb-sum" class="textarea"></textarea></label>
            <label class="field-label"><span>Who Should Read This</span><textarea required rows="2" id="nb-who" class="textarea"></textarea></label>
            <button type="submit" class="btn btn-primary btn-block">Save Book</button>
          </form>
        </div>
      </div>`;
    root.querySelector('[data-close-modal]').addEventListener('click', closeModal);
    root.querySelector('[data-modal-backdrop]').addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-modal-backdrop')) closeModal();
    });
    document.getElementById('adm-book-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const isbn = document.getElementById('nb-isbn').value.replace(/[^0-9Xx]/g, '') || '9780000000000';
      const title = document.getElementById('nb-title').value.trim();
      state.books.unshift({
        id: `book-${Date.now()}`, isbn, title, subtitle: 'Curated Edition',
        author: document.getElementById('nb-author').value.trim(),
        category: document.getElementById('nb-cat').value,
        language: 'English', pages: 260, publisher: 'Online Book Store', year: 2026,
        coverUrl: isbn !== '9780000000000' ? olCover(isbn) : '',
        coverColor: '#233142', coverAccent: '#D9B36C', coverTextColor: '#FAF7F0',
        summary: document.getElementById('nb-sum').value.trim(),
        whoShouldRead: document.getElementById('nb-who').value.trim(),
        keyTakeaways: ['Available in Physical, PDF, and Combo editions'],
        physicalPrice: Number(document.getElementById('nb-phys').value),
        pdfPrice: Number(document.getElementById('nb-pdf').value),
        comboPrice: Number(document.getElementById('nb-combo').value),
        stock: Number(document.getElementById('nb-stock').value),
        binding: 'Paperback',
      });
      persistAll(); closeModal(); renderAdminView(); showToast(`Added "${title}".`);
    });
  }

  function openAddCourseModal() {
    const root = document.getElementById('modal-root');
    root.innerHTML = `
      <div class="backdrop" data-modal-backdrop role="dialog" aria-modal="true">
        <div class="modal-card narrow">
          <button type="button" class="modal-close" data-close-modal aria-label="Close">${closeIconSvg()}</button>
          <h3 class="font-serif" style="margin:0 0 16px;font-size:28px;">Add Video Course</h3>
          <form id="adm-course-form" style="display:flex;flex-direction:column;gap:12px;">
            <label class="field-label"><span>Course Title</span><input required id="nc-title" class="input" /></label>
            <div class="grid-2">
              <label class="field-label"><span>Instructor</span><input required id="nc-inst" class="input" /></label>
              <label class="field-label"><span>Category</span><select id="nc-cat" class="select">${COURSE_CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select></label>
            </div>
            <div class="grid-3">
              <label class="field-label"><span>Price (₹)</span><input required type="number" min="1" id="nc-price" class="input font-mono" value="499" /></label>
              <label class="field-label"><span>MRP (₹)</span><input required type="number" min="1" id="nc-mrp" class="input font-mono" value="1499" /></label>
              <label class="field-label"><span>Duration</span><input id="nc-dur" class="input" value="8.0 hrs" /></label>
            </div>
            <label class="field-label"><span>Summary</span><textarea required rows="2" id="nc-sum" class="textarea"></textarea></label>
            <label class="field-label"><span>Who Should Take This</span><textarea required rows="2" id="nc-who" class="textarea"></textarea></label>
            <button type="submit" class="btn btn-primary btn-block">Save Course</button>
          </form>
        </div>
      </div>`;
    root.querySelector('[data-close-modal]').addEventListener('click', closeModal);
    root.querySelector('[data-modal-backdrop]').addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-modal-backdrop')) closeModal();
    });
    document.getElementById('adm-course-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('nc-title').value.trim();
      state.courses.unshift({
        id: `course-${Date.now()}`, title,
        instructor: document.getElementById('nc-inst').value.trim(),
        category: document.getElementById('nc-cat').value,
        level: 'All Levels', language: 'Hindi + English',
        duration: document.getElementById('nc-dur').value.trim() || '8.0 hrs',
        lessonCount: 24, rating: 4.8, studentsCount: 1,
        price: Number(document.getElementById('nc-price').value),
        originalPrice: Number(document.getElementById('nc-mrp').value),
        thumbnailUrl: '', coverColor: '#1E2D28', coverAccent: '#D9B36C',
        summary: document.getElementById('nc-sum').value.trim(),
        whoShouldTake: document.getElementById('nc-who').value.trim(),
        whatYouLearn: ['Structured self-paced video training with lifetime access'],
        curriculum: [{ title: '01. Course Introduction', lessons: [{ title: 'Roadmap preview', duration: '09:00', preview: true, notes: 'Overview of the modules and outcomes.' }] }],
      });
      persistAll(); closeModal(); renderAdminView(); showToast(`Added course "${title}".`);
    });
  }

  function openAddServiceModal() {
    const root = document.getElementById('modal-root');
    root.innerHTML = `
      <div class="backdrop" data-modal-backdrop role="dialog" aria-modal="true">
        <div class="modal-card narrow">
          <button type="button" class="modal-close" data-close-modal aria-label="Close">${closeIconSvg()}</button>
          <h3 class="font-serif" style="margin:0 0 16px;font-size:28px;">Add Online Service</h3>
          <form id="adm-svc-form" style="display:flex;flex-direction:column;gap:12px;">
            <label class="field-label"><span>Service Title</span><input required id="ns-title" class="input" /></label>
            <div class="grid-2">
              <label class="field-label"><span>Category</span><select id="ns-cat" class="select">${SERVICE_CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select></label>
              <label class="field-label"><span>Service Fee (₹)</span><input required type="number" min="1" id="ns-price" class="input font-mono" value="499" /></label>
            </div>
            <label class="field-label"><span>Summary</span><textarea required rows="2" id="ns-sum" class="textarea"></textarea></label>
            <label class="field-label"><span>Who Is It For</span><textarea required rows="2" id="ns-who" class="textarea"></textarea></label>
            <button type="submit" class="btn btn-primary btn-block">Save Service</button>
          </form>
        </div>
      </div>`;
    root.querySelector('[data-close-modal]').addEventListener('click', closeModal);
    root.querySelector('[data-modal-backdrop]').addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-modal-backdrop')) closeModal();
    });
    document.getElementById('adm-svc-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('ns-title').value.trim();
      state.services.unshift({
        id: `svc-${Date.now()}`, title,
        category: document.getElementById('ns-cat').value,
        provider: 'Online Book Store Team', deliveryTime: '2–3 business days',
        sessionInfo: 'Online consultation', price: Number(document.getElementById('ns-price').value),
        thumbnailUrl: '', summary: document.getElementById('ns-sum').value.trim(),
        whoIsItFor: document.getElementById('ns-who').value.trim(),
        deliverables: ['Confirmed after OTP & UPI verification', 'Written summary via email'],
        available: true,
      });
      persistAll(); closeModal(); renderAdminView(); showToast(`Added service "${title}".`);
    });
  }

  /* ---------------- Global Boot & Events ---------------- */
  function renderAllStoreSections() {
    renderBookCategoryTabs();
    renderBooksCatalog();
    renderCourseTabs();
    renderCoursesGrid();
    renderServicesGrid();
    updateBagCounter();
  }

  function closeMobileMenu() {
    document.getElementById('mobile-nav').classList.add('hidden');
    document.getElementById('mobile-menu-icon-open').classList.remove('hidden');
    document.getElementById('mobile-menu-icon-close').classList.add('hidden');
    document.getElementById('mobile-menu-btn').setAttribute('aria-expanded', 'false');
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderAllStoreSections();

    const searchInput = document.getElementById('book-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.bookSearch = searchInput.value;
        renderBooksCatalog();
      });
    }

    document.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-jump');
        closeMobileMenu();
        if (state.view === 'admin') closeAdminView();
        setTimeout(() => {
          const target = document.getElementById(id);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    });

    document.querySelectorAll('[data-action="go-home"]').forEach((el) => {
      el.addEventListener('click', () => {
        closeMobileMenu();
        if (state.view === 'admin') closeAdminView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    document.querySelectorAll('[data-action="open-bag"]').forEach((el) => {
      el.addEventListener('click', () => { closeMobileMenu(); openDrawer('bag'); });
    });

    document.querySelectorAll('[data-action="open-orders"]').forEach((el) => {
      el.addEventListener('click', () => { closeMobileMenu(); openOrdersModal(); });
    });

    document.querySelectorAll('[data-action="open-admin"]').forEach((el) => {
      el.addEventListener('click', () => { closeMobileMenu(); openAdminView(); });
    });

    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(STORE_EMAIL);
          copyEmailBtn.textContent = 'Copied';
          setTimeout(() => { copyEmailBtn.textContent = 'Copy Email'; }, 1800);
        } catch {
          showToast(STORE_EMAIL);
        }
      });
    }

    const menuBtn = document.getElementById('mobile-menu-btn');
    if (menuBtn) {
      menuBtn.addEventListener('click', () => {
        const nav = document.getElementById('mobile-nav');
        const isOpen = !nav.classList.contains('hidden');
        if (isOpen) {
          closeMobileMenu();
        } else {
          nav.classList.remove('hidden');
          document.getElementById('mobile-menu-icon-open').classList.add('hidden');
          document.getElementById('mobile-menu-icon-close').classList.remove('hidden');
          menuBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        closeDrawer();
      }
    });
  });
})();
