const base = import.meta.env.BASE_URL;
export const asset = (p) => `${base}${p}`;
export const photo = (n) => asset(`photos/${n}.jpg`);

export const links = {
  github: 'https://github.com/11256033-art',
  ig: 'https://www.instagram.com/sharing_somelove/',
  emailPrivate: 'ten961028@gmail.com',
  emailSchool: '11256033@ntub.edu.tw',
};

const repo = (name) => `https://github.com/11256033-art/${name}`;

// Certificates: image and/or pdf (files live in public/certs)
export const certFiles = [
  { zh: 'iPAS AI 應用規劃師能力鑑定（初級）', en: 'iPAS AI Application Planner (Junior)', org: 'iPAS', img: 'certs/ipas-ai.jpg' },
  { zh: '乙級電腦軟體應用', en: 'Class B Computer Software Application', org: { zh: '技術士技能檢定', en: 'Technician Skills Certification' } },
  { zh: 'ITS Python', en: 'ITS Python', org: 'Certiport' },
  { zh: 'Google AI Essentials', en: 'Google AI Essentials', org: 'Google', pdf: 'google-ai-essentials.pdf' },
  { zh: 'Google 認證教育工作者 第 1 級', en: 'Google Certified Educator Level 1', org: 'Google', pdf: 'google-educator.pdf' },
  { zh: 'Gemini Certified University Student', en: 'Gemini Certified University Student', org: 'Google', pdf: 'gemini.pdf' },
  { zh: 'Claude Code 101', en: 'Claude Code 101', org: 'Anthropic', img: 'certs/claude-code-101.jpg' },
  { zh: 'AI Engineer Agentic Track：Agent & MCP 完整課程', en: 'AI Engineer Agentic Track: Agent & MCP', org: { zh: '線上課程結業', en: 'Online course' }, pdf: 'agentic-mcp.pdf' },
];

export const trainings = [
  ['tr-aws', 'AWS 雲運算服務', 'AWS Cloud Services'],
  ['tr-docker', 'Docker', 'Docker'],
  ['tr-github', 'GitHub 版本控制', 'GitHub Version Control'],
  ['tr-java', 'Java 研習', 'Java Workshop'],
  ['tr-pm', '專案管理', 'Project Management'],
  ['tr-robot', '機器人程式設計', 'Robot Programming'],
  ['tr-iot', '物聯網入門開發', 'IoT Development'],
  ['tr-genai', '生成式 AI 基礎訓練（API）', 'Generative AI (API)'],
  ['tr-deploy', '自動化部署', 'Automated Deployment'],
  ['tr-doc', '專題文件製作', 'Project Documentation'],
];

export const content = {
  zh: {
    langBtn: 'EN',
    nav: { home: '首頁', about: '關於我', projects: '專案', exp: '經歷', certs: '證照', contact: '聯絡' },
    hero: {
      hello: '你好，很高興認識你！',
      name: '我是林冠益',
      nick: 'Ten',
      roles: ['資訊管理科學生', 'Python / Django / Flask 開發者', 'React 學習者', '志工服務實踐者'],
      desc: '國立臺北商業大學資訊管理科。喜歡把想法做成能實際運作的東西，也樂於把時間投入在服務他人上。',
      b1: '看我的專案',
      b2: '聯絡我',
      scroll: '往下看',
      stats: [['8', '張證照／認證'], ['10', '項技術研習'], ['2', '項程式競賽獎項'], ['2', '屆台新志工服務獎']],
      badges: ['Python', 'React', 'Django', 'n8n'],
    },
    quote: '「千里之行，始於足下。」— 老子',
    about: {
      title: '關於我',
      p: [
        '我是 Ten，就讀國立臺北商業大學資訊管理科。我對資訊科技的興趣，來自「用程式解決身邊真實問題」的成就感。',
        '我用過 Python、Django、Flask、React，也會用 n8n 做自動化流程；並持續學習 AI 工具與 Agent 應用，取得多張 AI 相關證書。目前的專案還在累積階段，正在開發更完整的作品。',
        '除了技術，我也投入志工服務，曾服務失智長者，並獲得第 22、23 屆台新青少年志工菁英獎服務獎，目前正籌備國際志工。我相信技術與同理心要一起成長。',
      ],
      facts: [
        ['學校', '國立臺北商業大學'],
        ['科系', '資訊管理科'],
        ['目標', '升學／面試'],
        ['興趣', '程式開發、文案創作、志工服務'],
      ],
    },
    skills: ['Python', 'Django', 'Flask', 'React', 'n8n 自動化', 'HTML / CSS / JS', 'Git / GitHub', 'AI 工具與 Agent'],
    skillTitle: '技能',
    projects: {
      title: '專案',
      note: '這些是課程與練習中的作品，我正在開發更完整的專案，歡迎之後回來看看。',
      view: '查看原始碼',
      items: [
        { name: 'django_11256033', tag: 'Python · Django', desc: '以 Django 製作的網站練習，學習後端路由、模型與模板。', url: repo('django_11256033') },
        { name: 'SA-Library-MS', tag: 'HTML · 系統分析', desc: '系統分析課程的圖書館管理系統作品。', url: repo('SA-Library-MS') },
        { name: 'opencode_first_try', tag: 'HTML · AI 工具', desc: '第一次嘗試用 AI 程式助理開發網頁的實驗。', url: repo('opencode_first_try') },
      ],
    },
    exp: {
      title: '經歷與獎項',
      items: [
        {
          date: '2025.05', title: '九校聯盟程式設計競賽（初級組）：佳作',
          desc: '代表國立臺北商業大學參加 2025 九校聯盟程式設計競賽初級組，共解 6 題，榮獲佳作。',
          imgs: ['certs/jiuxiao-award.jpg'],
        },
        {
          date: '2025.07', title: '十科聯盟程式設計競賽研習營：優選',
          desc: '參加資訊管理系「智造夏日：AIoT × 雲端 × 網路 實戰營」18 小時研習，並於競技挑戰賽共解 13 題，榮獲優選。',
          imgs: ['certs/contest-award.jpg'],
        },
        {
          date: '2026.05', title: '富邦人壽企業實習體驗營',
          desc: '於富邦人壽通訊處完成兩天金融相關課程並通過結業測驗，成績優異，取得實習結業證書。',
          imgs: ['certs/fubon.jpg'],
        },
        {
          date: '志工', title: '台新青少年志工菁英獎・服務獎（第 22、23 屆）',
          desc: '國中階段長期投入志工服務，連續兩屆獲得服務獎肯定。',
          imgs: ['certs/taishin22.jpg', 'certs/taishin23.jpg'],
        },
        {
          date: '2026.06', title: '失智長者關懷服務',
          desc: '帶領長者進行互動遊戲與陪伴活動，學習耐心、傾聽與同理。目前正在籌備國際志工。',
          imgs: ['volunteer/v4.jpg', 'volunteer/v12.jpg', 'volunteer/v13.jpg'],
        },
      ],
    },
    certs: {
      title: '證照與認證',
      open: '查看證書',
      trainTitle: '技術研習',
    },
    contact: {
      title: '聯絡我',
      lead: '如果你想進一步認識我，歡迎來信。',
      school: '學校信箱',
      priv: '私人信箱',
      ig: 'Instagram（文案創作）',
    },
    footer: '© 2026 林冠益 Ten',
  },
  en: {
    langBtn: '中文',
    nav: { home: 'Home', about: 'About', projects: 'Projects', exp: 'Experience', certs: 'Certificates', contact: 'Contact' },
    hero: {
      hello: 'HELLO THERE!',
      name: "I'm Guan-Yi Lin",
      nick: 'Ten',
      roles: ['Information Management student', 'Python / Django / Flask developer', 'React learner', 'Volunteer'],
      desc: 'Information Management student at National Taipei University of Business. I love turning ideas into working things, and spending time serving others.',
      b1: 'See my projects',
      b2: 'Contact me',
      scroll: 'Scroll',
      stats: [['8', 'Certificates'], ['10', 'Tech workshops'], ['2', 'Coding contest awards'], ['2', 'Taishin service awards']],
      badges: ['Python', 'React', 'Django', 'n8n'],
    },
    quote: '"A journey of a thousand miles begins with a single step." — Lao Tzu',
    about: {
      title: 'About Me',
      p: [
        "I'm Ten, studying Information Management at National Taipei University of Business. What draws me to technology is the satisfaction of solving real problems with code.",
        'I have worked with Python, Django, Flask and React, and build automations with n8n. I keep learning AI tools and agents and hold several AI certificates. My portfolio is still growing, and I am building more complete projects.',
        'Beyond tech, I volunteer: I served elders with dementia, received the 22nd and 23rd Taishin Youth Volunteer Elite Service Awards, and am preparing an international volunteer trip. I believe skills and empathy should grow together.',
      ],
      facts: [
        ['School', 'National Taipei University of Business'],
        ['Major', 'Information Management'],
        ['Goal', 'Further study / interviews'],
        ['Interests', 'Coding, copywriting, volunteering'],
      ],
    },
    skills: ['Python', 'Django', 'Flask', 'React', 'n8n automation', 'HTML / CSS / JS', 'Git / GitHub', 'AI tools & agents'],
    skillTitle: 'Skills',
    projects: {
      title: 'Projects',
      note: 'These are coursework and practice projects. I am building more complete ones, so please check back.',
      view: 'View source',
      items: [
        { name: 'django_11256033', tag: 'Python · Django', desc: 'A Django website exercise covering routing, models and templates.', url: repo('django_11256033') },
        { name: 'SA-Library-MS', tag: 'HTML · Systems Analysis', desc: 'Library management system from a systems analysis course.', url: repo('SA-Library-MS') },
        { name: 'opencode_first_try', tag: 'HTML · AI tools', desc: 'My first experiment building a web page with an AI coding assistant.', url: repo('opencode_first_try') },
      ],
    },
    exp: {
      title: 'Experience & Awards',
      items: [
        {
          date: '2025.05', title: '9-School Alliance Programming Contest (Junior): Merit Award',
          desc: 'Represented NTUB in the 2025 9-School Alliance Programming Contest, junior division, solved 6 problems and won a Merit Award.',
          imgs: ['certs/jiuxiao-award.jpg'],
        },
        {
          date: '2025.07', title: 'Ten-Department Programming Contest Camp: Honorable Selection',
          desc: 'Completed an 18-hour "AIoT × Cloud × Network" camp, then solved 13 problems in the challenge round and earned an Honorable Selection award.',
          imgs: ['certs/contest-award.jpg'],
        },
        {
          date: '2026.05', title: 'Fubon Life Corporate Internship Camp',
          desc: 'Completed a two-day finance course at Fubon Life, passed the final test and received a completion certificate.',
          imgs: ['certs/fubon.jpg'],
        },
        {
          date: 'Volunteer', title: 'Taishin Youth Volunteer Elite Award, Service Award (22nd & 23rd)',
          desc: 'Recognized for two consecutive years of volunteer service during junior high school.',
          imgs: ['certs/taishin22.jpg', 'certs/taishin23.jpg'],
        },
        {
          date: '2026.06', title: 'Dementia elder care volunteering',
          desc: 'Led games and companionship activities, learning patience, listening and empathy. Now preparing an international volunteer trip.',
          imgs: ['volunteer/v4.jpg', 'volunteer/v12.jpg', 'volunteer/v13.jpg'],
        },
      ],
    },
    certs: {
      title: 'Certificates',
      open: 'View certificate',
      trainTitle: 'Technical workshops',
    },
    contact: {
      title: 'Contact',
      lead: "If you'd like to know me better, drop me a line.",
      school: 'School email',
      priv: 'Personal email',
      ig: 'Instagram (copywriting)',
    },
    footer: '© 2026 Guan-Yi Lin (Ten)',
  },
};
