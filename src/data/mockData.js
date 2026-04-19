export const TEACHER = {
  name: 'Dr. John Smith',
  system: 'GD Evaluation System',
  session: 'Communication Skills',
  avatar: null,
};

export const DEGREES = [
  { id: '1', code: 'BCA', name: 'Bachelor of Computer Applications', icon: 'laptop' },
  { id: '2', code: 'B.Sc', name: 'Bachelor of Science', icon: 'science' },
  { id: '3', code: 'B.Tech', name: 'Bachelor of Technology', icon: 'settings' },
  { id: '4', code: 'BBA', name: 'Bachelor of Business Administration', icon: 'work' },
];

export const YEARS = [
  { id: '1', label: '1st Year', ordinal: '1st', number: 1 },
  { id: '2', label: '2nd Year', ordinal: '2nd', number: 2 },
  { id: '3', label: '3rd Year', ordinal: '3rd', number: 3 },
  { id: '4', label: '4th Year', ordinal: '4th', number: 4 },
];

export const SESSIONS = [
  {
    id: '1',
    topic: 'Communication Skills',
    date: '10 Feb 2026',
    time: '10:00 AM',
    icon: 'chat',
  },
  {
    id: '2',
    topic: 'Leadership',
    date: '11 Feb 2026',
    time: '10:00 AM',
    icon: 'emoji-events',
  },
];

export const STUDENT_GROUPS = [
  {
    id: 'A',
    label: 'Group A',
    studentCount: 5,
    students: [
      { id: 's1', name: 'Amit Patel', email: 'amit.patel@email.com', phone: '+91 98765 43210', rollNo: 'SUC-12341', avatar: null },
      { id: 's2', name: 'Aisha Akhtar', email: 'aisha.akhtar@email.com', phone: '+91 98765 43211', rollNo: 'SUC-12342', avatar: null },
      { id: 's3', name: 'Rahul Mehta', email: 'rahul.mehta@email.com', phone: '+91 98765 43212', rollNo: 'SUC-12343', avatar: null },
      { id: 's4', name: 'Priya Singh', email: 'priya.singh@email.com', phone: '+91 98765 43213', rollNo: 'SUC-12344', avatar: null },
      { id: 's5', name: 'Kiran Desai', email: 'kiran.desai@email.com', phone: '+91 98765 43214', rollNo: 'SUC-12345', avatar: null },
    ],
  },
  {
    id: 'B',
    label: 'Group B',
    studentCount: 6,
    students: [
      { id: 's6', name: 'Neha Sharma', email: 'neha.sharma@email.com', phone: '+91 98765 43220', rollNo: 'SUC-12346', avatar: null },
      { id: 's7', name: 'Karan Reddy', email: 'karan.reddy@email.com', phone: '+91 98765 43221', rollNo: 'SUC-12347', avatar: null },
      { id: 's8', name: 'Priya Joshi', email: 'priya.joshi@email.com', phone: '+91 98765 43222', rollNo: 'SUC-12348', avatar: null },
      { id: 's9', name: 'Arjun Nair', email: 'arjun.nair@email.com', phone: '+91 98765 43223', rollNo: 'SUC-12349', avatar: null },
      { id: 's10', name: 'Divya Kapoor', email: 'divya.kapoor@email.com', phone: '+91 98765 43224', rollNo: 'SUC-12350', avatar: null },
      { id: 's11', name: 'Rohit Verma', email: 'rohit.verma@email.com', phone: '+91 98765 43225', rollNo: 'SUC-12351', avatar: null },
    ],
  },
  {
    id: 'C',
    label: 'Group C',
    studentCount: 4,
    students: [
      { id: 's12', name: 'Rakesh Kumar', email: 'rakesh.kumar@email.com', phone: '+91 98765 43230', rollNo: 'SUC-12352', avatar: null },
      { id: 's13', name: 'Sneha Verma', email: 'sneha.verma@email.com', phone: '+91 98765 43231', rollNo: 'SUC-12353', avatar: null },
      { id: 's14', name: 'Ananya Iyer', email: 'ananya.iyer@email.com', phone: '+91 98765 43232', rollNo: 'SUC-12354', avatar: null },
      { id: 's15', name: 'Vikram Bajaj', email: 'vikram.bajaj@email.com', phone: '+91 98765 43233', rollNo: 'SUC-12355', avatar: null },
    ],
  },
];

export const SCANNED_STUDENT = {
  id: 's1',
  name: 'Amit Patel',
  email: 'amit.patel@email.com',
  phone: '+91 98765 43210',
  rollNo: 'SUC-12345',
  avatar: null,
};

export const RAHUL_KUMAR = {
  id: 'r1',
  name: 'Rahul Kumar',
  email: 'rahul.kumar@email.com',
  phone: '+91 9876543210',
  rollNo: 'SUC-12345',
  avatar: null,
};

export const EVAL_CRITERIA = [
  {
    id: 'participation',
    label: 'Participation',
    bold: true,
    defaultRating: 4,
  },
  {
    id: 'communication',
    label: 'Communication',
    bold: true,
    defaultRating: 4,
    subCriteria: [
      { id: 'ideas', label: 'Expressed ideas clearly', defaultRating: 4 },
    ],
  },
  {
    id: 'criticalThinking',
    label: 'Critical Thinking',
    bold: true,
    defaultRating: 5,
  },
];

export const PERFORMANCE_SCORES = [
  {
    id: 'communication',
    label: 'Communication',
    score: 92,
    maxScore: 100,
    rating: 5,
    grade: 'Excellent',
    icon: 'chat',
    color: '#22D3EE',
  },
  {
    id: 'teamwork',
    label: 'Teamwork',
    score: 87,
    maxScore: 100,
    rating: 5,
    grade: 'Excellent',
    icon: 'group',
    color: '#818CF8',
  },
  {
    id: 'problemSolving',
    label: 'Problem Solving',
    score: 81,
    maxScore: 100,
    rating: 5,
    grade: 'Excellent',
    icon: 'lightbulb',
    color: '#F472B6',
  },
];

export const REMARKS = [
  'Excellent communication skills demonstrated.',
  'Shows great teamwork abilities and collaborates effectively with peers.',
  'Capable of solving problems creatively, though should aim for quicker solutions.',
];

export const INSTRUCTIONS = [
  'Mark attendance before evaluation',
  'Evaluate students fairly',
  'Submit after entering details',
];
