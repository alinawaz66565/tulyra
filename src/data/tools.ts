export interface Tool {
  slug: string;
  name: string;
  category: string;
  description: string;
  icon: string;
}

export const tools: Tool[] = [
  { slug: 'gpa-calculator', name: 'GPA Calculator', category: 'Education', description: 'Calculate your grade point average from courses and credits.', icon: '📚' },
  { slug: 'cgpa-calculator', name: 'CGPA Calculator', category: 'Education', description: 'Compute cumulative GPA across semesters.', icon: '🎓' },
  { slug: 'percentage-calculator', name: 'Percentage Calculator', category: 'Math', description: 'Find percentages, increase, decrease and differences.', icon: '％' },
  { slug: 'attendance-calculator', name: 'Attendance Calculator', category: 'Education', description: 'Check if you meet minimum attendance requirements.', icon: '✅' },
  { slug: 'word-counter', name: 'Word Counter', category: 'Writing', description: 'Count words, sentences and paragraphs.', icon: '📝' },
  { slug: 'character-counter', name: 'Character Counter', category: 'Writing', description: 'Count characters with and without spaces.', icon: '🔤' },
  { slug: 'age-calculator', name: 'Age Calculator', category: 'Utility', description: 'Calculate exact age from date of birth.', icon: '🎂' },
  { slug: 'average-calculator', name: 'Average Calculator', category: 'Math', description: 'Compute mean, median and mode of numbers.', icon: '📊' },
  { slug: 'grade-calculator', name: 'Grade Calculator', category: 'Education', description: 'Convert scores to letter grades.', icon: '🏆' },
  { slug: 'scientific-calculator', name: 'Scientific Calculator', category: 'Math', description: 'Advanced calculator with trig, log and powers.', icon: '🧮' },
];

export const categories = ['All', ...new Set(tools.map(t => t.category))];
