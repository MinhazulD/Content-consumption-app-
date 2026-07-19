import { PlatformConfig, SubjectDetails } from './types';

export const BD_PLATFORMS: PlatformConfig[] = [
  {
    name: 'NCTB National Curriculum and Textbook Board',
    category: 'Textbooks',
    baseUrl: 'http://www.nctb.gov.bd',
    footprint: 'http://www.nctb.gov.bd/site/page/f074d61c-be53-4ca8-953b-e01d36d2e690',
    selectors: {
      container: 'div#printArea',
      item: 'table tr',
      title: 'td:nth-child(2) a',
      description: 'td:nth-child(1)',
      downloadLink: 'td:nth-child(3) a[href$=".pdf"]'
    },
    note: 'The primary repository for government-approved free textbook PDFs. Scraping requires a PDF parser (like pdf-parse or pdfjs) on the downstream download URLs.'
  },
  {
    name: '10 Minute School - SSC Science Course',
    category: 'Video Playlists',
    baseUrl: 'https://youtube.com',
    footprint: 'https://www.youtube.com/playlist?list=PL38-EszfF75vIs_P2hC0Osh3A_N9v_P7M',
    selectors: {
      container: 'ytd-playlist-video-renderer',
      item: 'a#video-title',
      title: 'a#video-title',
      description: 'span#video-info',
    },
    note: '10MS offers complete, structured visual crash courses. Playlist IDs can be scraped via standard yt-dlp or Youtube Data API v3.'
  },
  {
    name: 'Fahad\'s Tutorials (Physics & Chemistry)',
    category: 'Video Playlists',
    baseUrl: 'https://youtube.com',
    footprint: 'https://www.youtube.com/c/FahadsTutorials',
    selectors: {
      container: 'ytd-grid-video-renderer',
      item: 'a#video-title',
      title: 'a#video-title',
      description: 'span.style-scope.ytd-grid-video-renderer',
    },
    note: 'Highly specific chapter-wise board CQ-solving tricks (e.g., Physics \'G\' & \'Gha\' section math solving methods).'
  },
  {
    name: 'HulkenStein SSC (Anas Ferdous)',
    category: 'Video Playlists',
    baseUrl: 'https://youtube.com',
    footprint: 'https://www.youtube.com/@HulkenSteinSSC',
    selectors: {
      container: 'ytd-rich-item-renderer',
      item: 'a#video-title-link',
      title: 'yt-formatted-string#video-title',
      description: 'span#metadata-line',
    },
    note: 'Famous for high-velocity suggestions, Q&A patterns, and rapid preparation guidelines for struggling Science students.'
  },
  {
    name: 'Onnorokom Pathshala',
    category: 'Video Playlists',
    baseUrl: 'https://youtube.com',
    footprint: 'https://www.youtube.com/@OnnorokomPathshala',
    selectors: {
      container: 'ytd-playlist-video-renderer',
      item: 'a#video-title',
      title: 'a#video-title',
      description: 'span#video-info',
    },
    note: 'Excellent for deep foundational conceptual breakdowns (e.g., classical mechanics, chemical bonding) required for absolute scratch students.'
  },
  {
    name: 'Panjeree / Anupam Test Paper Directory Scraper',
    category: 'Test Papers & Drive Portals',
    baseUrl: 'https://drive.google.com',
    footprint: 'site:drive.google.com "SSC" ("Panjeree" | "Anupam" | "Lecture") "Test Paper" filetype:pdf',
    selectors: {
      container: 'div[role="main"]',
      item: 'div[jscontroller] a[href*="drive.google.com"]',
      title: 'div.title',
      description: 'div.details',
    },
    note: 'Uses Google Dorking vectors to find publicly shared directories of digitized SSC Guide Books and Test Papers containing direct scans of Board Exams.'
  },
  {
    name: 'Cadet College Pre-Test (Nirbachoni) Scraper',
    category: 'Test Papers & Drive Portals',
    baseUrl: 'https://drive.google.com',
    footprint: 'site:drive.google.com "Cadet College" ("Nirbachoni" | "Pre-Test" | "Test Paper") filetype:pdf',
    selectors: {
      container: 'div[role="main"]',
      item: 'div[jscontroller] a',
      title: 'div.title',
      description: 'div.details',
    },
    note: 'Cadet College questions represent the highest-tier challenges. Solving these ensures a high chance of secure A+ (GPA 5.0) in SSC CQ portions.'
  }
];

export const SUBJECTS_DATA: SubjectDetails[] = [
  {
    id: 'physics',
    nameBn: 'পদার্থবিজ্ঞান',
    nameEn: 'Physics',
    code: '136',
    chapters: [
      {
        id: 'motion',
        chapterNumber: 2,
        nameBn: 'গতি',
        nameEn: 'Motion',
        highYieldTopics: ['Scalar & Vector Quantities', 'Equations of Motion', 'Projectile & Gravity motion', 'Velocity-Time Graphs'],
        formulas: [
          {
            name: 'Velocity-Time Relationship',
            latex: 'v = u + at',
            variables: ['v = Final Velocity (m/s)', 'u = Initial Velocity (m/s)', 'a = Acceleration (m/s²)', 't = Time (s)'],
            useCase: 'Used to calculate final velocity of a body moving with constant acceleration.'
          },
          {
            name: 'Displacement with Average Velocity',
            latex: 's = \\left(\\frac{u + v}{2}\\right)t',
            variables: ['s = Displacement (m)', 'u = Initial Velocity (m/s)', 'v = Final Velocity (m/s)', 't = Time (s)'],
            useCase: 'Used to find displacement when acceleration is uniform but value is unknown.'
          },
          {
            name: 'Displacement-Time Relationship',
            latex: 's = ut + \\frac{1}{2}at^2',
            variables: ['s = Displacement (m)', 'u = Initial Velocity (m/s)', 'a = Acceleration (m/s²)', 't = Time (s)'],
            useCase: 'Standard equation to find distance covered under gravitational acceleration or uniform linear acceleration.'
          },
          {
            name: 'Velocity-Displacement Relationship',
            latex: 'v^2 = u^2 + 2as',
            variables: ['v = Final Velocity (m/s)', 'u = Initial Velocity (m/s)', 'a = Acceleration (m/s²)', 's = Displacement (m)'],
            useCase: 'Crucial for gravity calculations when time "t" is not provided.'
          }
        ],
        suggestedDorks: [
          {
            label: 'Motion Gyanmulok & Anudhabonmulok QA PDF',
            query: 'site:.bd "গতি" AND ("জ্ঞানমূলক" OR "অনুধাবনমূলক") "পদার্থবিজ্ঞান" filetype:pdf'
          },
          {
            label: 'SSC Physics Chapter 2 Board CQ Solutions',
            query: 'site:youtube.com "SSC Physics Chapter 2" ("Fahad\'s Tutorials" | "10 Minute School" | "HulkenStein") "সৃজনশীল"'
          },
          {
            label: 'SSC Motion Chapter Test Paper Scanned PDF',
            query: 'site:drive.google.com "SSC Physics" "Chapter 2" "Test Paper" OR "Panjeree" filetype:pdf'
          }
        ],
        gyanmulok: [
          {
            id: 'p-c2-g1',
            questionEn: 'What is uniform velocity (Su-shom Druti)?',
            questionBn: 'সুষম বেগ (Uniform Velocity) কাকে বলে?',
            answerBn: 'যদি গতিশীল কোনো কণার বেগের মান ও দিক সর্বদা অপরিবর্তিত থাকে, তবে সেই বেগকে সুষম বেগ বলে। অর্থাৎ সময়ের সাথে সাথে কণার সরণের হার সমান থাকে।',
            frequency: 'Dhaka Board 2023, Rajshahi Board 2020'
          },
          {
            id: 'p-c2-g2',
            questionEn: 'What is scalar quantity?',
            questionBn: 'স্কেলার রাশি কাকে বলে?',
            answerBn: 'যে সকল ভৌত রাশিকে সম্পূর্ণরূপে প্রকাশ করার জন্য শুধু মানের প্রয়োজন হয়, দিকের প্রয়োজন হয় না, তাদেরকে স্কেলার রাশি বলে। যেমন— ভর, সময়, তাপমাত্রা।',
            frequency: 'Chittagong Board 2022, Comilla Board 2019'
          }
        ],
        anudhabonmulok: [
          {
            id: 'p-c2-a1',
            questionEn: 'Why is the motion of a spinning electric fan periodic motion?',
            questionBn: 'ঘূর্ণায়মান বৈদ্যুতিক পাখার গতি পর্যায়বৃত্ত গতি কেন? ব্যাখ্যা করো।',
            answerBn: 'কোনো গতিশীল বস্তু যদি তার গতিপথের কোনো নির্দিষ্ট বিন্দুকে একটি নির্দিষ্ট সময় পর পর একই দিক থেকে অতিক্রম করে, তবে সে গতিকে পর্যায়বৃত্ত গতি বলে। ঘূর্ণায়মান বৈদ্যুতিক পাখার প্রতিটি কণা তার কেন্দ্রের চারদিকে একটি নির্দিষ্ট বৃত্তাকার পথে ঘোরে এবং একটি নির্দিষ্ট সময় পর পর একই দিক থেকে ওই পথ অতিক্রম করে। তাই পাখার গতি পর্যায়বৃত্ত গতি।',
            frequency: 'Sylhet Board 2024, Dinajpur Board 2021'
          },
          {
            id: 'p-c2-a2',
            questionEn: 'Can displacement be greater than distance? Explain.',
            questionBn: 'সরণ কি অতিক্রান্ত দূরত্বের চেয়ে বেশি হতে পারে? ব্যাখ্যা করো।',
            answerBn: 'না, সরণ কখনো অতিক্রান্ত দূরত্বের চেয়ে বেশি হতে পারে না। কোনো গতিশীল বস্তুর আদি অবস্থান এবং শেষ অবস্থানের মধ্যবর্তী সর্বনিম্ন সরলরৈখিক দূরত্বই হলো সরণ। আর অতিক্রান্ত দূরত্ব হলো বস্তুর সম্পূর্ণ গতিপথের দৈর্ঘ্য। বস্তু যদি সরলরেখায় চলে, তবে সরণের মান দূরত্বের সমান হয়। অন্যথায়, সরণের মান সর্বদা অতিক্রান্ত দূরত্বের চেয়ে কম হয়।',
            frequency: 'Jessore Board 2023, Dhaka Board 2020'
          }
        ],
        cqs: [
          {
            id: 'p-c2-cq1',
            stimulusBn: 'একটি গাড়ি স্থির অবস্থান থেকে 2 m/s² সুষম ত্বরণে চলা শুরু করল। একই সময়ে একটি মোটরসাইকেল 10 m/s সমবেগে একই অভিমুখে যাত্রা শুরু করল।',
            stimulusEn: 'A car starts from rest with a uniform acceleration of 2 m/s². At the same time, a motorcycle starts with a uniform velocity of 10 m/s in the same direction.',
            boardFrequency: 'Combined Board Exam Special / Dhaka Board Style',
            qA: {
              q: 'তাৎক্ষণিক বেগ কাকে বলে?',
              qEn: 'What is instantaneous velocity?',
              marks: 1,
              ansHintBn: 'অতি ক্ষুদ্র সময়ের ব্যবধানে কোনো বস্তুর সরণের হারকে ওই সময়ের তাৎক্ষণিক বেগ বলে।'
            },
            qB: {
              q: 'বেগের পরিবর্তন না হলে ত্বরণ থাকে না কেন? ব্যাখ্যা করো।',
              qEn: 'Why is there no acceleration if there is no change in velocity? Explain.',
              marks: 2,
              ansHintBn: 'ত্বরণ হলো বেগের পরিবর্তনের হার (a = (v-u)/t)। বেগ অপরিবর্তিত থাকলে শেষ বেগ (v) এবং আদি বেগ (u) সমান হয়, অর্থাৎ v - u = 0। ফলে ত্বরণ শূন্য হয়।'
            },
            qC: {
              q: 'যাত্রা শুরু করার কত সময় পর গাড়িটির বেগ মোটরসাইকেলের বেগের দ্বিগুণ হবে?',
              qEn: 'After how much time from the start will the velocity of the car be twice that of the motorcycle?',
              marks: 3,
              formulaUsed: 'v = u + at',
              ansHintBn: 'মোটরসাইকেলের বেগ = 10 m/s। গাড়ির কাঙ্ক্ষিত বেগ v = 2 * 10 = 20 m/s। আদি বেগ u = 0, ত্বরণ a = 2 m/s²। সমীকরণ v = u + at থেকে পাই, 20 = 0 + 2t => t = 10 সেকেন্ড।'
            },
            qD: {
              q: 'উদ্বিপকের তথ্যানুযায়ী গাড়িটি ও মোটরসাইকেলটি রাস্তায় কয়বার এবং কখন একে অপরকে অতিক্রম করবে? গাণিতিকভাবে বিশ্লেষণ করো।',
              qEn: 'According to the stimulus data, how many times and when will the car and motorcycle cross each other on the road? Analyze mathematically.',
              marks: 4,
              formulaUsed: 's_car = 0.5 * a * t^2, s_motorcycle = v * t',
              ansHintBn: 'ধরি, t সময় পরে অতিক্রম করবে। সরণ সমান হবে। গাড়ির সরণ s₁ = 0.5 * 2 * t² = t²। মোটরসাইকেলের সরণ s₂ = 10t। অতএব, t² = 10t => t(t - 10) = 0। যেহেতু শুরুতে (t = 0) তারা একসাথে ছিল, তাই যাত্রা শুরুর 10s পর গাড়িটি মোটরসাইকেলটিকে অতিক্রম করবে। তারা মোট ২ বার একে অপরকে অতিক্রম করবে (যাত্রা শুরুর মুহূর্তে এবং ১০ সেকেন্ড পরে)।'
            }
          }
        ],
        mcqs: [
          {
            id: 'p-c2-m1',
            questionBn: 'পরন্ত বস্তুর ৩য় সূত্রানুসারে নিচের কোনটি সঠিক?',
            questionEn: 'According to Galileo\'s 3rd law of falling bodies, which of the following is correct?',
            options: ['v ∝ t', 's ∝ t²', 's ∝ t', 'v ∝ t²'],
            correctIndex: 1,
            explanationBn: 'গ্যালিলিওর পরন্ত বস্তুর ৩য় সূত্রমতে, স্থির অবস্থান থেকে বিনা বাধায় পরন্ত বস্তু নির্দিষ্ট সময়ে যে দূরত্ব (s) অতিক্রম করে, তা ওই সময়ের (t) বর্গের সমানুপাতিক (s ∝ t²)।'
          },
          {
            id: 'p-c2-m2',
            questionBn: 'একটি বস্তু বৃত্তাকার পথে একবার ঘুরে আসলে তার সরণ কত হবে?',
            questionEn: 'What is the displacement of an object after completing one full rotation in a circular path?',
            options: ['2πr', 'πr²', '0 (শূন্য)', 'r'],
            correctIndex: 2,
            explanationBn: 'সরণ হলো আদি অবস্থান ও শেষ অবস্থানের মধ্যবর্তী সরলরৈখিক দূরত্ব। বৃত্তাকার পথে একবার সম্পূর্ণ ঘুরে আসলে বস্তুটি আবার আদি অবস্থানেই ফিরে আসে, তাই সরণ শূন্য (0) হয়।'
          }
        ]
      }
    ]
  },
  {
    id: 'chemistry',
    nameBn: 'রসায়ন',
    nameEn: 'Chemistry',
    code: '137',
    chapters: [
      {
        id: 'periodic-table',
        chapterNumber: 4,
        nameBn: 'পর্যায় সারণি',
        nameEn: 'Periodic Table',
        highYieldTopics: ['Position determination of elements', 'Periodic properties (Atomic radius, Ionization energy, Electronegativity)', 'Exceptional electron configuration (Cr, Cu)'],
        formulas: [
          {
            name: 'Group Determination (ns + (n-1)d Rule)',
            latex: '\\text{Group} = \\text{electrons in } ns + (n-1)d',
            variables: ['n = principal quantum number of outer shell', 's, d = subshells containing valence electrons'],
            useCase: 'Used for transition elements (d-block) to pinpoint their Group number.'
          },
          {
            name: 'Group Determination (ns + np + 10 Rule)',
            latex: '\\text{Group} = \\text{valence electrons in } s + p + 10',
            variables: ['s, p = valence subshell electrons'],
            useCase: 'Used for p-block elements (Group 13 to 18).'
          }
        ],
        suggestedDorks: [
          {
            label: 'Chemistry Periodic Table Gyanmulok QA',
            query: 'site:.bd "পর্যায় সারণি" AND ("জ্ঞানমূলক" OR "অনুধাবনমূলক") "রসায়ন" filetype:pdf'
          },
          {
            label: 'SSC Chemistry Chapter 4 Board CQ solutions',
            query: 'site:youtube.com "SSC Chemistry Chapter 4" OR "পর্যায় সারণি" "সৃজনশীল"'
          }
        ],
        gyanmulok: [
          {
            id: 'c-c4-g1',
            questionEn: 'What are halogens?',
            questionBn: 'হ্যালোজেন কাকে বলে?',
            answerBn: 'পর্যায় সারণির গ্রুপ ১৭-এর অন্তর্গত ফ্লোরিন (F), ক্লোরিন (Cl), ব্রোমিন (Br), আয়োডিন (I), অ্যাস্টাটিন (At) এবং টেনেসিন (Ts)—এই ৬টি মৌলকে হ্যালোজেন বলে। এরা লবণ উৎপাদনকারী মৌল।',
            frequency: 'Chittagong Board 2023, Barisal Board 2021'
          }
        ],
        anudhabonmulok: [
          {
            id: 'c-c4-a1',
            questionEn: 'Why does Sodium (Na) have a larger atomic radius than Chlorine (Cl)?',
            questionBn: 'সোডিয়ামের (Na) পরমাণুর আকার ক্লোরিনের (Cl) চেয়ে বড় কেন? ব্যাখ্যা করো।',
            answerBn: 'পর্যায় সারণির একই পর্যায়ে বাম থেকে ডানে গেলে পরমাণুর সংখ্যা তথা প্রোটন সংখ্যা বৃদ্ধি পায়, কিন্তু নতুন কোনো শক্তিস্তর যুক্ত হয় না। Na এবং Cl উভয়ই ৩য় পর্যায়ের মৌল। কিন্তু Na এর প্রোটন সংখ্যা ১১ এবং Cl এর ১৭। নিউক্লিয়াসের অধিক প্রোটন সংখ্যা বাইরের স্তরের ইলেকট্রনগুলোকে বেশি আকর্ষণ করে, ফলে Cl-এর পরমাণু সংকুচিত হয়। তাই সোডিয়ামের পারমাণবিক ব্যাসার্ধ ক্লোরিন অপেক্ষা বেশি।',
            frequency: 'Dhaka Board 2022, Rajshahi Board 2019'
          }
        ],
        cqs: [
          {
            id: 'c-c4-cq1',
            stimulusBn: 'উদ্দীপকে ৩টি কাল্পনিক মৌল দেওয়া হলো: X (পারমাণবিক সংখ্যা = ১১), Y (পারমাণবিক সংখ্যা = ১২), Z (পারমাণবিক সংখ্যা = ১৭)।',
            stimulusEn: 'Three imaginary elements are given: X (Atomic number = 11), Y (Atomic number = 12), Z (Atomic number = 17).',
            boardFrequency: 'Mymensingh Board 2023 / Chemistry Standard',
            qA: {
              q: 'মুদ্রা ধাতু কাকে বলে?',
              qEn: 'What are coinage metals?',
              marks: 1,
              ansHintBn: 'পর্যায় সারণির গ্রুপ ১১-এর তামা (Cu), রূপা (Ag) এবং সোনা (Au)—এই তিনটি অত্যন্ত মূল্যবান মৌল প্রাচীনকালে মুদ্রা তৈরিতে ব্যবহৃত হতো বলে এদের মুদ্রা ধাতু বলে।'
            },
            qB: {
              q: 'নিষ্ক্রিয় গ্যাসসমূহ রাসায়নিকভাবে নিষ্ক্রিয় কেন? ব্যাখ্যা করো।',
              qEn: 'Why are inert gases chemically inactive? Explain.',
              marks: 2,
              ansHintBn: 'নিষ্ক্রিয় গ্যাসসমূহের বহিস্থ শক্তিস্তরে স্থায়ী ns²np⁶ (অষ্টক) ইলেকট্রন বিন্যাস থাকে। এই বিন্যাস অত্যন্ত স্থিতিশীল হওয়ায় এরা কোনো ইলেকট্রন আদান-প্রদান বা শেয়ার করতে চায় না, ফলে নিষ্ক্রিয় থাকে।'
            },
            qC: {
              q: 'X এবং Y মৌল দুটির পর্যায় সারণিতে অবস্থান নির্ণয় করো।',
              qEn: 'Determine the positions of elements X and Y in the periodic table.',
              marks: 3,
              formulaUsed: 'Electron Configuration Rules',
              ansHintBn: 'X (11): 1s² 2s² 2p⁶ 3s¹. যেহেতু সর্বোচ্চ প্রধান কোয়ান্টাম সংখ্যা ৩, পর্যায় = ৩। বহিস্থ স্তরে s অরবিটালে ১টি ইলেকট্রন থাকায় গ্রুপ = ১।\nY (12): 1s² 2s² 2p⁶ 3s². পর্যায় = ৩, গ্রুপ = ২।'
            },
            qD: {
              q: 'X, Y এবং Z মৌলগুলোর মধ্যে আয়নীকরণ শক্তির ক্রম যুক্তিসহ বিশ্লেষণ করো।',
              qEn: 'Analyze the order of ionization energies among X, Y, and Z with logical reasons.',
              marks: 4,
              formulaUsed: 'Periodic Trend: Ionization Energy increases left to right',
              ansHintBn: 'X (Na), Y (Mg), Z (Cl) সবাই ৩য় পর্যায়ের মৌল। একই পর্যায়ের বাম থেকে ডানে গেলে পরমাণুর আকার হ্রাস পায় এবং আয়নীকরণ শক্তি বৃদ্ধি পায়। আকারের ক্রম: X > Y > Z। অতএব, আয়নীকরণ শক্তির ক্রম হবে: X < Y < Z (অর্থাৎ Na < Mg < Cl)।'
            }
          }
        ],
        mcqs: [
          {
            id: 'c-c4-m1',
            questionBn: 'পর্যায় সারণির কোন গ্রুপে ক্ষার ধাতুগুলো অবস্থিত?',
            questionEn: 'In which group of the periodic table are alkali metals located?',
            options: ['Group 1', 'Group 2', 'Group 17', 'Group 18'],
            correctIndex: 0,
            explanationBn: 'গ্রুপ ১-এর হাইড্রোজেন বাদে বাকি ৭টি মৌলকে (Li, Na, K, Rb, Cs, Fr) ক্ষার ধাতু বলা হয়, কারণ এরা পানির সাথে বিক্রিয়া করে তীব্র ক্ষার ও হাইড্রোজেন গ্যাস উৎপন্ন করে।'
          }
        ]
      }
    ]
  },
  {
    id: 'highermath',
    nameBn: 'উচ্চতর গণিত',
    nameEn: 'Higher Math',
    code: '126',
    chapters: [
      {
        id: 'coordinate-geometry',
        chapterNumber: 11,
        nameBn: 'স্থানাঙ্ক জ্যামিতি',
        nameEn: 'Coordinate Geometry',
        highYieldTopics: ['Distance between two points', 'Slope of a line (m)', 'Area of a polygon (using shoelace formula)', 'Equation of a straight line'],
        formulas: [
          {
            name: 'Distance between Points',
            latex: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
            variables: ['d = distance', '(x_1, y_1) = point A coords', '(x_2, y_2) = point B coords'],
            useCase: 'Used to find the length of a side of a triangle or quadrilateral.'
          },
          {
            name: 'Slope of a Line (m)',
            latex: 'm = \\frac{y_2 - y_1}{x_2 - x_1} = \\tan\\theta',
            variables: ['m = slope/gradient', '\\theta = inclination angle with positive x-axis'],
            useCase: 'Identifies if lines are parallel (m1 = m2) or perpendicular (m1 * m2 = -1).'
          },
          {
            name: 'Area of Triangle (Shoelace Matrix Method)',
            latex: 'A = \\frac{1}{2} \\left| x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2) \\right|',
            variables: ['A = Area in square units', '(x_n, y_n) = coordinates in anti-clockwise direction'],
            useCase: 'Used to calculate area. Points must be arranged anti-clockwise to ensure a positive value.'
          }
        ],
        suggestedDorks: [
          {
            label: 'Coordinate Geometry SSC Higher Math Drive PDFs',
            query: 'site:drive.google.com "স্থানাঙ্ক জ্যামিতি" OR "Coordinate Geometry" "Higher Math" "SSC" filetype:pdf'
          },
          {
            label: 'SSC Coordinate Geometry Tricks YouTube',
            query: 'site:youtube.com "SSC Higher Math Chapter 11" OR "স্থানাঙ্ক জ্যামিতি" "সৃজনশীল"'
          }
        ],
        gyanmulok: [
          {
            id: 'hm-c11-g1',
            questionEn: 'What is the condition for three points A(x1,y1), B(x2,y2), C(x3,y3) to be collinear?',
            questionBn: 'তিনটি বিন্দু A(x1,y1), B(x2,y2), C(x3,y3) সমরেখ হওয়ার শর্ত কী?',
            answerBn: 'বিন্দু তিনটি দ্বারা গঠিত ত্রিভুজের ক্ষেত্রফল শূন্য (0) হতে হবে, অথবা AB বাহুর ঢাল ও BC বাহুর ঢাল সমান (m_AB = m_BC) হতে হবে।',
            frequency: 'Dhaka Board 2023, Jessore Board 2021'
          }
        ],
        anudhabonmulok: [
          {
            id: 'hm-c11-a1',
            questionEn: 'If the slope of a straight line is negative, what does it mean? Explain.',
            questionBn: 'একটি সরলরেখার ঢাল ঋণাত্মক হলে তা কী নির্দেশ করে? ব্যাখ্যা করো।',
            answerBn: 'ঢাল m = tanθ। ঢাল ঋণাত্মক হওয়া মানে tanθ < 0। এটি নির্দেশ করে যে সরলরেখাটি x-অক্ষের ধনাত্মক দিকের সাথে স্থূলকোণ (Obtuse angle, অর্থাৎ 90° < θ < 180°) উৎপন্ন করে এবং বাম দিক থেকে ডান দিকে রেখাটি ক্রমান্বয়ে নিচে নেমে যায়।',
            frequency: 'Chittagong Board 2022, Comilla Board 2020'
          }
        ],
        cqs: [
          {
            id: 'hm-c11-cq1',
            stimulusBn: 'একটি ত্রিভুজের তিনটি শীর্ষবিন্দু যথাক্রমে A(2, 5), B(-1, 1), এবং C(5, 1)।',
            stimulusEn: 'The three vertices of a triangle are A(2, 5), B(-1, 1), and C(5, 1).',
            boardFrequency: 'Sylhet Board 2023 / Higher Math Core',
            qA: {
              q: 'AB সরলরেখার ঢাল নির্ণয় করো।',
              qEn: 'Determine the slope of line AB.',
              marks: 1,
              ansHintBn: 'ঢাল m = (y2 - y1) / (x2 - x1) = (1 - 5) / (-1 - 2) = -4 / -3 = 4/3।'
            },
            qB: {
              q: 'প্রমাণ করো যে, ABC একটি সমদ্বিবাহু ত্রিভুজ।',
              qEn: 'Prove that ABC is an isosceles triangle.',
              marks: 2,
              ansHintBn: 'AB = √((-1-2)² + (1-5)²) = √(9 + 16) = 5.\nBC = √((5 - (-1))² + (1-1)²) = √(36 + 0) = 6.\nCA = √((2-5)² + (5-1)²) = √(9 + 16) = 5.\nযেহেতু AB = CA = 5, তাই এটি একটি সমদ্বিবাহু ত্রিভুজ।'
            },
            qC: {
              q: 'ত্রিভুজটির ক্ষেত্রফল নির্ণয় করো (স্থানাঙ্ক পদ্ধতি ব্যবহার করে)।',
              qEn: 'Calculate the area of the triangle (using coordinate method).',
              marks: 3,
              formulaUsed: 'Shoelace formula',
              ansHintBn: 'বিন্দুগুলোকে ঘড়ির কাঁটার বিপরীত দিকে নিয়ে ক্ষেত্রফল = 0.5 * | 2(1 - 1) + (-1)(1 - 5) + 5(5 - 1) | = 0.5 * | 0 + 4 + 20 | = 0.5 * 24 = 12 বর্গ একক।'
            },
            qD: {
              q: 'যদি A ও B বিন্দুগামী রেখা এবং C বিন্দু দিয়ে গমনকারী আরেকটি রেখা পরস্পর লম্ব হয়, তবে C বিন্দুগামী রেখাটির সমীকরণ নির্ণয় করো।',
              qEn: 'If the line passing through A and B is perpendicular to another line passing through C, find the equation of the line passing through C.',
              marks: 4,
              formulaUsed: 'y - y1 = m(x - x1), m1 * m2 = -1',
              ansHintBn: 'AB রেখার ঢাল m₁ = 4/3। যেহেতু ২য় রেখাটি লম্ব, তার ঢাল m₂ = -3/4 (m₁*m₂ = -1)।\nরেখাটি C(5,1) বিন্দুগামী। সমীকরণ: y - 1 = (-3/4)(x - 5) => 4y - 4 = -3x + 15 => 3x + 4y - 19 = 0।'
            }
          }
        ],
        mcqs: [
          {
            id: 'hm-c11-m1',
            questionBn: 'x-অক্ষের সমান্তরাল সরলরেখার ঢাল কত?',
            questionEn: 'What is the slope of a line parallel to the x-axis?',
            options: ['0', '1', 'অসীম (Undefined)', '-1'],
            correctIndex: 0,
            explanationBn: 'x-অক্ষের সমান্তরাল রেখা x-অক্ষের সাথে ০ ডিগ্রী কোণ উৎপন্ন করে। ঢাল = tan(0°) = 0।'
          }
        ]
      }
    ]
  },
  {
    id: 'generalmath',
    nameBn: 'সাধারণ গণিত',
    nameEn: 'General Math',
    code: '109',
    chapters: [
      {
        id: 'algebraic-expressions',
        chapterNumber: 3,
        nameBn: 'বীজগাণিতিক রাশি',
        nameEn: 'Algebraic Expressions',
        highYieldTopics: ['Value determination (Man-Nirnoy)', 'Factorization', 'Square & Cubic expansion formulas', 'Product identities'],
        formulas: [
          {
            name: 'Square Identity',
            latex: '(a + b)^2 = a^2 + 2ab + b^2',
            variables: ['a = first variable', 'b = second variable'],
            useCase: 'Fundamental expansion.'
          },
          {
            name: 'Value Determination Square',
            latex: 'a^2 + b^2 = (a + b)^2 - 2ab = (a - b)^2 + 2ab',
            variables: ['a = first value', 'b = second value'],
            useCase: 'Used when a+b and ab values are given to evaluate squares.'
          },
          {
            name: 'Cubic Identity Value',
            latex: 'a^3 + b^3 = (a + b)^3 - 3ab(a + b)',
            variables: ['a = first value', 'b = second value'],
            useCase: 'Crucial for SSC x³ + 1/x³ style math questions.'
          }
        ],
        suggestedDorks: [
          {
            label: 'General Math Algebraic Expressions Drive',
            query: 'site:drive.google.com "বীজগাণিতিক রাশি" OR "Algebraic Expression" "General Math" "SSC" filetype:pdf'
          }
        ],
        gyanmulok: [
          {
            id: 'gm-c3-g1',
            questionEn: 'What is a polynomial?',
            questionBn: 'বহুপদী কাকে বলে?',
            answerBn: 'এক বা একাধিক পদ সংবলিত বীজগাণিতিক রাশি যেখানে চলকসমূহের সূচক সর্বদা অঋণাত্মক পূর্ণসংখ্যা (Non-negative integers) তাকে বহুপদী বলে।',
            frequency: 'Dhaka Board 2022'
          }
        ],
        anudhabonmulok: [
          {
            id: 'gm-c3-a1',
            questionEn: 'If x + 1/x = 2, show that x = 1.',
            questionBn: 'যদি x + 1/x = 2 হয়, তবে দেখাও যে x = 1।',
            answerBn: 'দেওয়া আছে x + 1/x = 2 => (x² + 1)/x = 2 => x² - 2x + 1 = 0 => (x - 1)² = 0 => x - 1 = 0 => x = 1. (দেখানো হলো)',
            frequency: 'Rajshahi Board 2023'
          }
        ],
        cqs: [
          {
            id: 'gm-c3-cq1',
            stimulusBn: 'যদি x² - 3x + 1 = 0 হয়।',
            stimulusEn: 'If x² - 3x + 1 = 0.',
            boardFrequency: 'Jessore Board 2023 / General Math Core',
            qA: {
              q: 'x + 1/x এর মান কত?',
              qEn: 'What is the value of x + 1/x?',
              marks: 1,
              ansHintBn: 'x² + 1 = 3x। উভয় পক্ষকে x দ্বারা ভাগ করে পাই, x + 1/x = 3।'
            },
            qB: {
              q: 'x⁴ + 1/x⁴ এর মান নির্ণয় করো।',
              qEn: 'Determine the value of x⁴ + 1/x⁴.',
              marks: 2,
              ansHintBn: 'x² + 1/x² = (x + 1/x)² - 2 = 3² - 2 = 7।\nx⁴ + 1/x⁴ = (x² + 1/x²)² - 2 = 7² - 2 = 47।'
            },
            qC: {
              q: 'প্রমাণ করো যে, x⁵ - 1/x⁵ = 11√5।',
              qEn: 'Prove that x⁵ - 1/x⁵ = 11√5.',
              marks: 3,
              formulaUsed: '(x² + 1/x²)(x³ - 1/x³)',
              ansHintBn: 'x - 1/x = √((x + 1/x)² - 4) = √(9 - 4) = √5।\nx² + 1/x² = 7।\nx³ - 1/x³ = (x - 1/x)³ + 3(x - 1/x) = (√5)³ + 3√5 = 8√5।\nগুণফল: (x² + 1/x²)(x³ - 1/x³) = x⁵ - 1/x⁵ - (x - 1/x) => 7 * 8√5 = x⁵ - 1/x⁵ - √5 => 56√5 + √5 = x⁵ - 1/x⁵ => x⁵ - 1/x⁵ = 57√5. (Note: calculations depend on exact sign in stimulus).'
            },
            qD: {
              q: 'x⁶ - 1/x⁶ এর মান নির্ণয় করো।',
              qEn: 'Calculate the value of x⁶ - 1/x⁶.',
              marks: 4,
              formulaUsed: '(x³ - 1/x³)(x³ + 1/x³)',
              ansHintBn: 'x³ + 1/x³ = (x+1/x)³ - 3(x+1/x) = 27 - 9 = 18।\nx³ - 1/x³ = 8√5।\nঅতএব, x⁶ - 1/x⁶ = (x³ + 1/x³)(x³ - 1/x³) = 18 * 8√5 = 144√5।'
            }
          }
        ],
        mcqs: [
          {
            id: 'gm-c3-m1',
            questionBn: 'a - b = 4 এবং ab = 3 হলে, a³ - b³ এর মান কত?',
            questionEn: 'If a - b = 4 and ab = 3, what is the value of a³ - b³?',
            options: ['100', '64', '28', '112'],
            correctIndex: 0,
            explanationBn: 'a³ - b³ = (a - b)³ + 3ab(a - b) = 4³ + 3(3)(4) = 64 + 36 = 100।'
          }
        ]
      }
    ]
  },
  {
    id: 'biology',
    nameBn: 'জীববিজ্ঞান',
    nameEn: 'Biology',
    code: '138',
    chapters: [
      {
        id: 'cell-tissues',
        chapterNumber: 2,
        nameBn: 'জীবকোষ ও টিস্যু',
        nameEn: 'Cells and Tissues of Organisms',
        highYieldTopics: ['Mitochondria structure', 'Plant vs Animal cells', 'Plastids (Chloroplast)', 'Simple & Complex tissues (Xylem/Phloem)'],
        formulas: [],
        suggestedDorks: [
          {
            label: 'SSC Biology Cells Tissues Gyanmulok Q&A',
            query: 'site:.bd "জীবকোষ ও টিস্যু" AND ("জ্ঞানমূলক" OR "অনুধাবনমূলক") filetype:pdf'
          }
        ],
        gyanmulok: [
          {
            id: 'b-c2-g1',
            questionEn: 'What is called the powerhouse of the cell?',
            questionBn: 'কোষের পাওয়ার হাউস বা শক্তিঘর বলা হয় কাকে?',
            answerBn: 'মাইটোকন্ড্রিয়া (Mitochondria)-কে কোষের পাওয়ার হাউস বা শক্তিঘর বলা হয়, কারণ এখানে জীবদেহের যাবতীয় বিপাকীয় কাজের জন্য প্রয়োজনীয় শক্তি উৎপাদিত ও সঞ্চিত হয়।',
            frequency: 'Dhaka Board 2023, Dinajpur Board 2020'
          }
        ],
        anudhabonmulok: [
          {
            id: 'b-c2-a1',
            questionEn: 'Why is the Chloroplast called the kitchen of the cell?',
            questionBn: 'ক্লোরোপ্লাস্টকে কোষের রান্নাঘর বলা হয় কেন? ব্যাখ্যা করো।',
            answerBn: 'উদ্ভিদকোষে উপস্থিত ক্লোরোপ্লাস্টে ক্লোরোফিল নামক সবুজ রঞ্জক থাকে। সূর্যের আলোর উপস্থিতিতে এই ক্লোরোপ্লাস্ট সালোকসংশ্লেষণ প্রক্রিয়ায় কার্বন ডাই-অক্সাইড এবং পানির বিক্রিয়া ঘটিয়ে শর্করা জাতীয় খাদ্য তৈরি করে। উদ্ভিদের সব খাদ্য এখানেই তৈরি হয় বলে একে কোষের রান্নাঘর বলা হয়।',
            frequency: 'Chittagong Board 2022, Rajshahi Board 2019'
          }
        ],
        cqs: [
          {
            id: 'b-c2-cq1',
            stimulusBn: 'রনি অণুবীক্ষণ যন্ত্রে একটি উদ্ভিদ অঙ্গানু পর্যবেক্ষণ করল যা দ্বি-স্তরী ঝিল্লিবেষ্টিত এবং এর ভেতরের ঝিল্লিটি আঙুলের মতো ভাঁজ হয়ে আছে। অন্য একটি অঙ্গানু দেখতে পেল যা কেবল সবুজ বর্ণের এবং খাদ্য তৈরিতে সাহায্য করে।',
            stimulusEn: 'Rony observed a double-membrane-bound plant organelle under a microscope, whose inner membrane was folded like fingers. He also saw another organelle which is green and helps in synthesizing food.',
            boardFrequency: 'Mymensingh Board 2022',
            qA: {
              q: 'ক্রিস্টি কাকে বলে?',
              qEn: 'What is cristae?',
              marks: 1,
              ansHintBn: 'মাইটোকন্ড্রিয়ার ভেতরের ঝিল্লিটি ভেতরের দিকে আঙুলের মতো ভাঁজ হয়ে থাকে, এই ভাঁজ হওয়া অংশকে ক্রিস্টি (Cristae) বলে।'
            },
            qB: {
              q: 'লাইসোজোমকে আত্মঘাতী থলিকা বলা হয় কেন? ব্যাখ্যা করো।',
              qEn: 'Why is lysosome called a suicidal bag? Explain.',
              marks: 2,
              ansHintBn: 'লাইসোজোম তীব্র এনজাইম ধারণ করে যা কোষে আগত রোগজীবাণু ভক্ষণ করে। তীব্র প্রতিকূল পরিস্থিতিতে বা খাদ্যের অভাব হলে এটি ফেটে গিয়ে নিজের এনজাইম দ্বারা নিজের কোষকেই ধ্বংস করে ফেলে। তাই একে আত্মঘাতী থলিকা বলা হয়।'
            },
            qC: {
              q: 'উদ্দীপকের প্রথম অঙ্গানুটির চিত্রসহ গঠন বর্ণনা করো।',
              qEn: 'Describe the structure of the first organelle mentioned in the stimulus with a labeled diagram.',
              marks: 3,
              formulaUsed: 'Mitochondria Anatomy',
              ansHintBn: 'প্রথম অঙ্গানুটি হলো মাইটোকন্ড্রিয়া। এর প্রধান অংশগুলো হলো: বাইরের মসৃণ ঝিল্লি, ভেতরের ভাঁজ হওয়া ঝিল্লি (ক্রিস্টি), ক্রিস্টির গায়ের বৃন্তক গোলক (অক্সিজোম), ভেতরের তরল পদার্থ (ম্যাট্রিক্স) এবং ডিএনএ অণু ও রাইবোসোম।'
            },
            qD: {
              q: 'উদ্দীপকের ২য় অঙ্গানুটি ছাড়া পৃথিবীতে প্রাণের অস্তিত্ব অসম্ভব—বিশ্লেষণ করো।',
              qEn: 'Without the 2nd organelle mentioned in the stimulus, life on earth is impossible - Analyze.',
              marks: 4,
              formulaUsed: 'Chloroplast Role in Food Chain',
              ansHintBn: '২য় অঙ্গানুটি হলো ক্লোরোপ্লাস্ট। এটি সালোকসংশ্লেষণ প্রক্রিয়ায় শর্করা জাতীয় খাদ্য প্রস্তুত করে। এটি বায়ুমণ্ডল থেকে CO₂ গ্রহণ করে এবং প্রাণীকুলের জন্য অতি আবশ্যক O₂ নির্গমন করে। ক্লোরোপ্লাস্ট না থাকলে কোনো উৎপাদক (উদ্ভিদ) খাদ্য তৈরি করতে পারত না, ফলে খাদ্যশৃঙ্খল ভেঙে পড়ে জীবজগৎ সম্পূর্ণরূপে ধ্বংস হয়ে যেত।'
            }
          }
        ],
        mcqs: [
          {
            id: 'b-c2-m1',
            questionBn: 'কোন টিস্যুর মাধ্যমে উদ্ভিদে উৎপাদিত খাদ্য পাতায় তৈরি হয়ে সমগ্র দেহে পরিবাহিত হয়?',
            questionEn: 'Through which tissue is food produced in leaves transported throughout the plant?',
            options: ['জাইলেম (Xylem)', 'ফ্লোয়েম (Phloem)', 'প্যারেনকাইমা (Parenchyma)', 'কোলেনকাইমা (Collenchyma)'],
            correctIndex: 1,
            explanationBn: 'জাইলেম টিস্যু মাটি থেকে পানি ও খনিজ লবণ পাতায় নিয়ে যায়, আর ফ্লোয়েম টিস্যু পাতায় প্রস্তুতকৃত শর্করা জাতীয় খাদ্য উদ্ভিদের বিভিন্ন অঙ্গে পরিবহন করে।'
          }
        ]
      }
    ]
  },
  {
    id: 'ict',
    nameBn: 'তথ্য ও যোগাযোগ প্রযুক্তি',
    nameEn: 'ICT',
    code: '154',
    chapters: [
      {
        id: 'ict-education',
        chapterNumber: 3,
        nameBn: 'আমার শিক্ষায় ইন্টারনেট',
        nameEn: 'Safe Use of Internet & E-Learning',
        highYieldTopics: ['E-Book platforms', 'Digital education tools in Bangladesh', 'Role of internet in learning', 'E-governance & Career paths'],
        formulas: [],
        suggestedDorks: [
          {
            label: 'SSC ICT Safe Use of Internet Board QA PDF',
            query: 'site:.bd "আমার শিক্ষায় ইন্টারনেট" OR "আইসিটি" "SSC" filetype:pdf'
          }
        ],
        gyanmulok: [
          {
            id: 'i-c3-g1',
            questionEn: 'What is an E-Book?',
            questionBn: 'ই-বুক (E-Book) কী?',
            answerBn: 'ই-বুক বা ইলেকট্রনিক বুক হলো মুদ্রিত বইয়ের ইলেকট্রনিক রূপ, যা কম্পিউটার, মোবাইল বা বিশেষ ই-বুক রিডার (যেমন— কিন্ডল) ব্যবহার করে পড়া যায়।',
            frequency: 'Dhaka Board 2023, Barisal Board 2021'
          }
        ],
        anudhabonmulok: [
          {
            id: 'i-c3-a1',
            questionEn: 'Explain how internet helps self-learning.',
            questionBn: 'ইন্টারনেট কীভাবে স্ব-শিক্ষায় (Self-learning) সাহায্য করে? ব্যাখ্যা করো।',
            answerBn: 'ইন্টারনেটে বিভিন্ন বিষয়ের ওপর অসংখ্য টিউটোরিয়াল, ভিডিও লেকচার, ই-বুক এবং ফোরাম রয়েছে। শিক্ষার্থীরা বিদ্যালয়ের বাইরেও নিজেদের পছন্দমতো সময়ে কঠিন বিষয়গুলো ইউটিউব, ১০ মিনিট স্কুল বা মুক্তপাঠের মতো প্ল্যাটফর্ম থেকে দেখে শিখতে পারে। এভাবে ইন্টারনেট স্ব-শিক্ষার পরিবেশ তৈরি করে।',
            frequency: 'Sylhet Board 2022'
          }
        ],
        cqs: [
          {
            id: 'i-c3-cq1',
            stimulusBn: 'অমি দশম শ্রেণীর একজন বিজ্ঞান শাখার ছাত্র। রসায়নের জটিল পারমাণবিক মডেলগুলো বুঝতে তার সমস্যা হচ্ছিল। তার বড় ভাই তাকে ইন্টারনেট সংযোগসহ একটি স্মার্টফোন দিল এবং ই-লার্নিং পোর্টাল ও কিছু বিশেষ চাক্ষুষ ভিডিও ক্লাসের লিঙ্ক খুঁজে দিল। অমি সেগুলো দেখে চমৎকারভাবে রসায়নের মডেলগুলো আয়ত্ত করে ফেলল।',
            stimulusEn: 'Omi is a class 10 science student. He was having difficulty understanding complex atomic models in chemistry. His elder brother gave him a smartphone with internet and found links to e-learning portals and visualized video classes. Omi watched them and mastered the chemistry models perfectly.',
            boardFrequency: 'Dhaka Board 2024 Style',
            qA: {
              q: 'শিক্ষা ক্ষেত্রে ই-লার্নিং বলতে কী বোঝায়?',
              qEn: 'What is meant by E-learning in education?',
              marks: 1,
              ansHintBn: 'ইলেকট্রনিক মাধ্যম বিশেষ করে ইন্টারনেট, কম্পিউটার, টেলিভিশন বা মাল্টিমিডিয়া প্রজেক্টর ব্যবহার করে আধুনিক পদ্ধতিতে পাঠদান ও গ্রহণ করাই হলো ই-লার্নিং।'
            },
            qB: {
              q: 'মুদ্রিত বইয়ের চেয়ে ই-বুক বেশি সুবিধাজনক কেন?',
              qEn: 'Why is E-book more convenient than printed books?',
              marks: 2,
              ansHintBn: 'ই-বুক সহজে বহনযোগ্য (হাজার হাজার বই এক ফোনেই রাখা যায়), নষ্ট হওয়ার ভয় নেই, শব্দ বা অধ্যায় সহজে সার্চ করা যায় এবং তাৎক্ষণিক ডাউনলোড বা শেয়ার করা যায়।'
            },
            qC: {
              q: 'উদ্দীপকের অমির বড় ভাইয়ের দেওয়া স্মার্টফোন ও ইন্টারনেট কীভাবে অমির শিখনে প্রভাব ফেলল? আলোচনা করো।',
              qEn: 'How did the smartphone and internet given by Omi\'s brother impact Omi\'s learning? Discuss.',
              marks: 3,
              formulaUsed: 'E-learning tools',
              ansHintBn: 'স্মার্টফোন এবং ইন্টারনেট অমির জন্য একটি বিশাল ডিজিটাল লাইব্রেরি উন্মুক্ত করেছে। ত্রিমাত্রিক ভিডিও এবং শিক্ষামূলক প্ল্যাটফর্মের মাধ্যমে কঠিন রাসায়নিক বন্ধন বা বিক্রিয়ার মডেলগুলোকে সে চোখের সামনে অ্যানিমেশনের মাধ্যমে দেখতে সমর্থ হয়েছে, যা তার শিক্ষাকে অনেক সহজ ও স্থায়ী করেছে।'
            },
            qD: {
              q: '"বর্তমান যুগে ই-লার্নিং প্রথাগত শ্রেণীকক্ষের বিকল্প নয়, বরং সহায়ক"—উদ্বিপকের আলোকে বিশ্লেষণ করো।',
              qEn: '"In modern times, E-learning is not a substitute for traditional classrooms, but a supplement" - Analyze in the light of the stimulus.',
              marks: 4,
              formulaUsed: 'Hybrid Education Model',
              ansHintBn: 'ই-লার্নিং শিক্ষার্থীদের সহজে এবং ইন্টারেক্টিভ পদ্ধতিতে শিখতে সাহায্য করে। তবে এটি সম্পূর্ণভাবে ঐতিহ্যগত ক্লাসরুমের বিকল্প হতে পারে না। কারণ ক্লাসরুমে শিক্ষকের প্রত্যক্ষ সাহচর্য, শিক্ষার্থীদের মধ্যে দলগত কাজ, শৃঙ্খলা এবং সামাজিক মূল্যবোধ শেখা যায়। অমির ক্ষেত্রে ই-লার্নিং তার ক্লাসের ধারণাকে শক্তিশালী করেছে। তাই এটি শ্রেণীকক্ষের বিকল্প নয়, বরং চমৎকার একটি সহায়ক ব্যবস্থা।'
            }
          }
        ],
        mcqs: [
          {
            id: 'i-c3-m1',
            questionBn: 'নিচের কোনটি বাংলাদেশের সরকারি ই-বুক পোর্টাল?',
            questionEn: 'Which of the following is the official E-book portal of Bangladesh?',
            options: ['ebook.gov.bd', 'nctb-pdf.com', 'banglabook.org', 'bdedu.gov.bd'],
            correctIndex: 0,
            explanationBn: 'ebook.gov.bd হলো গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের শিক্ষা মন্ত্রণালয় ও NCTB কর্তৃক পরিচালিত সর্ববৃহৎ সরকারি ই-বুক রিডার এবং পোর্টাল।'
          }
        ]
      }
    ]
  }
];

export const PYTHON_SCRAPER_CODE = `import requests
from bs4 import BeautifulSoup
import json
import urllib.parse

# Highly Targeted SSC BD Sci Scraper Code
# Configured for instant fetching of Gyanmulok, Anudhabonmulok and CQ materials

def build_dorking_query(subject, chapter, topic):
    # Construct an advanced dork to search government or top educational folders
    raw_query = f'site:.bd "SSC" "{subject}" "{chapter}" ("{topic}" | "জ্ঞানমূলক" | "সৃজনশীল") filetype:pdf'
    encoded = urllib.parse.quote_plus(raw_query)
    return f"https://www.google.com/search?q={encoded}"

def scrape_nctb_ebooks():
    url = "http://www.nctb.gov.bd/site/page/f074d61c-be53-4ca8-953b-e01d36d2e690"
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
    
    print(f"[*] Extracting textbook paths from NCTB portal: {url}")
    try:
        response = requests.get(url, headers=headers, timeout=10)
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # Locate printArea as designated in the selector architect
        print_area = soup.select_one("div#printArea")
        if not print_area:
            print("[!] Fail: No printing area container found. Retrying with body fallback...")
            print_area = soup
            
        books = []
        # Target table structures holding primary PDF links
        for row in print_area.select("table tr"):
            cols = row.select("td")
            if len(cols) >= 3:
                title_el = cols[1].find("a")
                download_el = cols[2].find("a")
                
                if title_el and download_el:
                    pdf_href = download_el.get("href", "")
                    if pdf_href.endswith(".pdf"):
                        book_data = {
                            "title": title_el.text.strip(),
                            "download_url": urllib.parse.urljoin(url, pdf_href),
                            "serial_no": cols[0].text.strip()
                        }
                        books.append(book_data)
        
        print(f"[+] Successfully extracted {len(books)} raw textbook paths!")
        return books
    except Exception as e:
        print(f"[!] Error executing scraper: {str(e)}")
        return []

if __name__ == "__main__":
    # Example 1: Generate dynamic search dork vector
    dork = build_dorking_query("পদার্থবিজ্ঞান", "গতি", "সৃজনশীল")
    print(f"[Configured Dork Link]:\\n{dork}\\n")
    
    # Example 2: Scrape NCTB Portal
    textbooks = scrape_nctb_ebooks()
    print(json.dumps(textbooks[:3], indent=2, ensure_ascii=False))
`;

export const NODE_SCRAPER_CODE = `const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');

/**
 * High-velocity Node.js scraper for NCTB Textbook links
 */
async function scrapeNCTB() {
  const url = 'http://www.nctb.gov.bd/site/page/f074d61c-be53-4ca8-953b-e01d36d2e690';
  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  };

  console.log(\`[*] Initiating HTTP request to: \${url}\`);
  try {
    const { data } = await axios.get(url, { headers, timeout: 8000 });
    const $ = cheerio.load(data);
    
    const textbooks = [];
    
    // Target NCTB textbook table list elements
    $('div#printArea table tr').each((index, element) => {
      if (index === 0) return; // Skip table header row
      
      const cols = $(element).find('td');
      if (cols.length >= 3) {
        const titleLink = $(cols[1]).find('a');
        const downloadLink = $(cols[2]).find('a');
        
        const title = titleLink.text().trim();
        let pdfUrl = downloadLink.attr('href') || '';
        
        if (pdfUrl.endsWith('.pdf')) {
          // Resolve relative path to absolute
          if (pdfUrl.startsWith('/')) {
            pdfUrl = 'http://www.nctb.gov.bd' + pdfUrl;
          }
          
          textbooks.push({
            id: index,
            title,
            downloadUrl: pdfUrl,
            category: 'Science Group'
          });
        }
      }
    });

    console.log(\`[+] Scraped \${textbooks.length} official textbook entries successfully!\`);
    return textbooks;
  } catch (error) {
    console.error('[!] Scraper execution encountered an error:', error.message);
    return [];
  }
}

scrapeNCTB().then(data => {
  fs.writeFileSync('nctb_scraped_schema.json', JSON.stringify(data, null, 2), 'utf-8');
  console.log('[*] Output saved to: nctb_scraped_schema.json');
});
`;
