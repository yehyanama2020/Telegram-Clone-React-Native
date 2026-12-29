// استدعاء الصور المحلية الموجودة داخل مجلد assets
// وضع الصور داخل مصفوفة لتسهيل الوصول إليها

const images = [

  require('../../assets/media/photo1.jpg'),
  require('../../assets/media/photo2.jpg'),
  require('../../assets/media/photo3.jpg'),
  require('../../assets/media/photo4.jpg'),
  require('../../assets/media/photo5.jpg'),
  require('../../assets/media/photo6.jpg'),
  require('../../assets/media/photo7.jpg'),
  require('../../assets/media/photo8.jpg'),
  require('../../assets/media/photo9.jpg'),

];


// ========================================
// القسم الأول: بيانات الصور المشتركة
// ========================================

const media = [

  // الصور الخاصة بمحادثة Ahmad Ali
  {
    id: 'm1',
    chatId: '1',
    image: images[0],
    sender: 'Ahmad Ali',
    date: 'Dec 10, 2026',
    caption: 'A beautiful day',
  },

  {
    id: 'm2',
    chatId: '1',
    image: images[1],
    sender: 'You',
    date: 'Dec 11, 2026',
    caption: 'My favorite place',
  },

  {
    id: 'm3',
    chatId: '1',
    image: images[2],
    sender: 'Ahmad Ali',
    date: 'Dec 12, 2026',
    caption: 'Nice memories',
  },

  {
    id: 'm4',
    chatId: '1',
    image: images[3],
    sender: 'You',
    date: 'Dec 13, 2026',
    caption: 'Weekend photo',
  },

  {
    id: 'm5',
    chatId: '1',
    image: images[4],
    sender: 'Ahmad Ali',
    date: 'Dec 14, 2026',
    caption: 'Beautiful view',
  },

  {
    id: 'm6',
    chatId: '1',
    image: images[5],
    sender: 'You',
    date: 'Dec 15, 2026',
    caption: 'Another great day',
  },


  // الصور الخاصة بمجموعة React Native Students
  {
    id: 'm7',
    chatId: '2',
    image: images[6],
    sender: 'Omar',
    date: 'Dec 16, 2026',
    caption: 'Our first group photo',
  },

  {
    id: 'm8',
    chatId: '2',
    image: images[7],
    sender: 'Mohammed',
    date: 'Dec 17, 2026',
    caption: 'Project inspiration',
  },

  {
    id: 'm9',
    chatId: '2',
    image: images[8],
    sender: 'Ahmad',
    date: 'Dec 18, 2026',
    caption: 'Shared with the team',
  },


  // الصور الخاصة بمحادثة Mohammed Saleh
  {
    id: 'm10',
    chatId: '3',
    image: images[6],
    sender: 'Mohammed Saleh',
    date: 'Dec 19, 2026',
    caption: 'Hello from Mohammed',
  },

  {
    id: 'm11',
    chatId: '3',
    image: images[7],
    sender: 'You',
    date: 'Dec 20, 2026',
    caption: 'My new photo',
  },

  {
    id: 'm12',
    chatId: '3',
    image: images[8],
    sender: 'Mohammed Saleh',
    date: 'Dec 21, 2026',
    caption: 'Good morning',
  },


  // الصور الخاصة بمحادثة Omar Hassan
  {
    id: 'm13',
    chatId: '5',
    image: images[3],
    sender: 'Omar Hassan',
    date: 'Dec 22, 2026',
    caption: 'A special moment',
  },

];


// ========================================
// القسم الثاني: بيانات الملفات المشتركة
// ========================================

const files = [

  // الملفات الخاصة بمحادثة Ahmad Ali
  {
    id: 'f1',
    chatId: '1',
    name: 'React Native Chapter 1.pdf',
    size: '2.5 MB',
    date: 'Dec 10, 2026',
    type: 'pdf',
  },

  {
    id: 'f2',
    chatId: '1',
    name: 'Final Project.docx',
    size: '850 KB',
    date: 'Dec 12, 2026',
    type: 'docx',
  },

  {
    id: 'f3',
    chatId: '1',
    name: 'Telegram Design.zip',
    size: '5.2 MB',
    date: 'Dec 15, 2026',
    type: 'zip',
  },

  {
    id: 'f4',
    chatId: '1',
    name: 'Presentation.pptx',
    size: '3.7 MB',
    date: 'Dec 18, 2026',
    type: 'pptx',
  },

  {
    id: 'f5',
    chatId: '1',
    name: 'Students List.xlsx',
    size: '120 KB',
    date: 'Dec 20, 2026',
    type: 'xlsx',
  },


  // الملفات الخاصة بمجموعة React Native Students
  {
    id: 'f6',
    chatId: '2',
    name: 'React Native Notes.pdf',
    size: '4.1 MB',
    date: 'Dec 16, 2026',
    type: 'pdf',
  },

  {
    id: 'f7',
    chatId: '2',
    name: 'Assignment.docx',
    size: '340 KB',
    date: 'Dec 17, 2026',
    type: 'docx',
  },


  // الملفات الخاصة بمحادثة Mohammed Saleh
  {
    id: 'f8',
    chatId: '3',
    name: 'Software Engineering.pdf',
    size: '6.4 MB',
    date: 'Dec 19, 2026',
    type: 'pdf',
  },

];


// ========================================
// القسم الثالث: بيانات الروابط المشتركة
// ========================================

const links = [

  // الروابط الخاصة بمحادثة Ahmad Ali
  {
    id: 'l1',
    chatId: '1',
    title: 'React Native',
    description: 'Learn how to build mobile applications.',
    url: 'https://reactnative.dev',
    date: 'Dec 10, 2026',
    color: '#00ACC1',
  },

  {
    id: 'l2',
    chatId: '1',
    title: 'Expo',
    description: 'Build and run React Native applications.',
    url: 'https://expo.dev',
    date: 'Dec 12, 2026',
    color: '#222222',
  },

  {
    id: 'l3',
    chatId: '1',
    title: 'GitHub',
    description: 'Manage and share your programming projects.',
    url: 'https://github.com',
    date: 'Dec 15, 2026',
    color: '#546E7A',
  },

  {
    id: 'l4',
    chatId: '1',
    title: 'Telegram',
    description: 'Official Telegram website.',
    url: 'https://telegram.org',
    date: 'Dec 18, 2026',
    color: '#2AABEE',
  },


  // الروابط الخاصة بمجموعة React Native Students
  {
    id: 'l5',
    chatId: '2',
    title: 'React Navigation',
    description: 'Navigation library for React Native.',
    url: 'https://reactnavigation.org',
    date: 'Dec 20, 2026',
    color: '#673AB7',
  },


  // الروابط الخاصة بمحادثة Mohammed Saleh
  {
    id: 'l6',
    chatId: '3',
    title: 'Visual Studio Code',
    description: 'A code editor for developers.',
    url: 'https://code.visualstudio.com',
    date: 'Dec 21, 2026',
    color: '#1976D2',
  },

];


// تصدير المصفوفات الثلاث لاستخدامها في الشاشات الأخرى
export { media, files, links };