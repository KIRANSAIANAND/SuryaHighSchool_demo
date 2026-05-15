export const MOCK_STUDENTS = [
  { id: 'ST001', name: 'Aarav Sharma', class: '10th A', attendance: 92, overallMarks: 85 },
  { id: 'ST002', name: 'Isha Patel', class: '10th A', attendance: 96, overallMarks: 91 },
  { id: 'ST003', name: 'Rohan Gupta', class: '9th B', attendance: 88, overallMarks: 78 },
];

export const MOCK_NOTICES = [
  { id: 'N1', title: 'Annual Sports Meet', date: '2026-06-15', description: 'Annual sports meet will be held on the school grounds.' },
  { id: 'N2', title: 'Science Exhibition', date: '2026-07-20', description: 'Participate in the inter-school science exhibition.' },
];

export const MOCK_TASKS = [
  { id: 'T1', subject: 'Mathematics', title: 'Complete Algebra Assignment', dueDate: '2026-05-18' },
  { id: 'T2', subject: 'English', title: 'Speaking Practice - My Favorite Book', dueDate: '2026-05-20' },
];

export const MOCK_SPEAKING_TOPICS = [
  { id: 'ST1', title: 'My Favorite Book and Why I Love It' },
  { id: 'ST2', title: 'The Importance of Discipline in a Student\'s Life' },
  { id: 'ST3', title: 'Science vs Arts: Which is Better?' },
  { id: 'ST4', title: 'How Technology is Changing Education' },
  { id: 'ST5', title: 'My Role Model in Life' },
];

export const MOCK_AI_REPORTS = [
  {
    id: 'R1',
    topic: 'My Favorite Book',
    date: '2026-05-10',
    scores: {
      confidence: 85,
      fluency: 78,
      clarity: 82,
      vocabulary: 75,
    },
    feedback: [
      'Good confidence while speaking.',
      'Try reducing hesitation pauses.',
      'Sentence structure is good.',
    ]
  }
];

export const PROGRESS_DATA = [
  { week: 'Week 1', confidence: 60, fluency: 55, clarity: 65 },
  { week: 'Week 2', confidence: 65, fluency: 60, clarity: 70 },
  { week: 'Week 3', confidence: 75, fluency: 68, clarity: 78 },
  { week: 'Week 4', confidence: 82, fluency: 75, clarity: 85 },
];
