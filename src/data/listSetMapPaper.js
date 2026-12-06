import { collectionsPaper } from './collectionsPaper.js';
import { listExamQuestions, listScenarioQuestions, mapExamQuestions, setExamQuestions } from './collectionsExamQuestions.js';

export const featuredPaperId = 'list-set-map';

// Existing featured IDs keep their draft and score history.
const sections = [
  ['List',  [...listExamQuestions, ...listScenarioQuestions], [1001, 1002, 1005, 1027, 1029]],
  ['Map', mapExamQuestions, [1013, 1014, 1015, 1018, 1031]],
  ['Set', setExamQuestions, [1008, 1006, 1007, 1010, 1011]]
];

const formats = {
  1001: ['Read N, N integers, then minVal.', 'Print the filtered result in Java list format, for example [12, 8, 20].'],
  1002: ['Read N and N integers, then M and M integers, then k.', 'Print the sorted result in Java list format.'],
  1005: ['Read Q and then Q commands. Each VISIT command includes one URL with no spaces.', 'Print the current URL for each CURRENT command, one URL per line.'],
  1027: ['Read N, followed by the N list elements.', 'Print the modified list in Java list format.'],
  1029: ['Read N, followed by N records in roll name marks format. Names are single tokens.', 'Print each sorted record as roll name marks on its own line.'],
  1013: ['Read N, followed by N lowercase words.', 'Print Unique: count and Top: word frequency on separate lines.'],
  1014: ['Read N, followed by N array elements, then the target.', 'Print the zero-based indices i j, or -1 if no pair exists.'],
  1015: ['Read N, followed by N lowercase words.', 'Print one group per line in Java list format.'],
  1018: ['Read C and Q, followed by Q commands in PUT key value or GET key format.', 'Print one line per GET, then a final Keys: line in order from least to most recently used.'],
  1031: ['Read N, followed by N pairs of department and skill. Both values are single tokens.', 'Print one line per department in department -> [skill1, skill2, ...] format.'],
  1008: ['Read N, M, and the M recorded roll numbers.', 'Print the missing numbers in ascending order separated by spaces, or All Present.'],
  1006: ['Read N and N integers, then M and M integers.', 'Print Common: and OnlyA: on separate lines. Use space-separated sorted values or None for an empty group.'],
  1007: ['Read N and N integers, then M and M integers.', 'Print the sorted symmetric difference separated by spaces, or None.'],
  1010: ['Read N, followed by N words separated by spaces.', 'Print the retained words on one line separated by spaces.'],
  1011: ['Read N and the N scores, then T, L and R.', 'Print three lines starting with Floor:, Ceiling: and Range:. Use None for missing results.']
};

const extraCases = {
  1027: { input: '4\n-4 -3 -2 -1', expectedOutput: '[]', explanation: 'Removing every element leaves an empty list.' },
  1029: { input: '1\n8 Lee 0', expectedOutput: '8 Lee 0', explanation: 'A single record keeps its position.' },
  1014: { input: '4\n2 2 5 3\n5', expectedOutput: '0 3', explanation: 'When two earlier values match, return the earliest index.' },
  1015: { input: '4\ntea tea eat bat', expectedOutput: '[bat]\n[eat, tea, tea]', explanation: 'Each input occurrence belongs in its group.' },
  1018: { input: '1 5\nPUT 4 10\nPUT 4 20\nPUT 5 30\nGET 4\nGET 5', expectedOutput: '-1\n30\nKeys: 5', explanation: 'Updating an entry keeps its slot until a new key evicts it.' },
  1031: { input: '4\nOps Java\nDev Java\nOps SQL\nDev Java', expectedOutput: 'Dev -> [Java]\nOps -> [Java, SQL]', explanation: 'The same skill can belong to multiple departments.' }
};

function existingExercise(id) {
  const question = collectionsPaper.questions.find(q => q.id === id);
  const extra = extraCases[id];
  const [inputFormat, outputFormat] = formats[id];
  return {
    ...question, id: 2000 + id, inputFormat, outputFormat,
    statement: id === 1015
      ? 'Group the input words by anagram. Keep repeated words. Sort each group alphabetically, then sort the groups by their first word. Print each group as a Java list on its own line.'
      : question.statement,
    testcases: extra
      ? [...question.testcases, { ...extra, id: question.testcases.length + 1, isHidden: false }]
      : question.testcases
  };
}

const difficultyRank = { Easy: 0, Medium: 1, Hard: 2 };
const exercises = sections.flatMap(([category, newQuestions, existingIds]) =>
  [...newQuestions, ...existingIds.map(existingExercise)]
    .sort((a, b) => a.marks - b.marks || difficultyRank[a.difficulty] - difficultyRank[b.difficulty])
    .map(q => ({
      ...q, category, paperId: featuredPaperId,
      tagline: q.concept,
      sampleExplanation: q.sampleExplanation ?? q.testcases[0].explanation
    }))
);
const totalMarks = exercises.reduce((sum, q) => sum + q.marks, 0);

export const listSetMapPaper = {
  id: featuredPaperId,
  day: 'Featured',
  title: 'List, Map & Set',
  subtitle: 'Java collections practice in exam order. Each section starts with 5-mark exercises and builds to 10-mark scenarios.',
  examDate: 'Self-paced',
  totalMarks,
  passingMarks: Math.ceil(totalMarks * 0.4),
  instructions: [
    'Complete the editable Java code in each exercise.',
    'Use Run to try the test cases and Submit to save your score.'
  ],
  questions: exercises.map((q, i) => ({ ...q, number: `Q${i + 1}` }))
};
