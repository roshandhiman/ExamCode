import { collectionsPaper } from './collectionsPaper.js';

export const featuredPaperId = 'list-set-map';

// Keep selections stable when the original bank is reordered. Give each
// exercise its own progress ID so this test can be taken independently.
const selections = [
  ['List', [1001, 1002, 1005, 1027, 1029]],
  ['Set', [1008, 1006, 1007, 1010, 1011]],
  ['Map', [1013, 1014, 1015, 1018, 1031]]
];

const extraCases = {
  1027: { input: '4\n-4 -3 -2 -1', expectedOutput: '[]', explanation: 'Removing every element leaves an empty list.' },
  1029: { input: '1\n8 Lee 0', expectedOutput: '8 Lee 0', explanation: 'A single record keeps its position.' },
  1014: { input: '4\n2 2 5 3\n5', expectedOutput: '0 3', explanation: 'When two earlier values match, return the earliest index.' },
  1015: { input: '4\ntea tea eat bat', expectedOutput: '[bat]\n[eat, tea, tea]', explanation: 'Each input occurrence belongs in its group.' },
  1018: { input: '1 5\nPUT 4 10\nPUT 4 20\nPUT 5 30\nGET 4\nGET 5', expectedOutput: '-1\n30\nKeys: 5', explanation: 'Updating an entry keeps its slot until a new key evicts it.' },
  1031: { input: '4\nOps Java\nDev Java\nOps SQL\nDev Java', expectedOutput: 'Dev -> [Java]\nOps -> [Java, SQL]', explanation: 'The same skill can belong to multiple departments.' }
};

const exercises = selections.flatMap(([category, ids]) =>
  ids.map(id => {
    const question = collectionsPaper.questions.find(q => q.id === id);
    const extra = extraCases[id];
    return {
      ...question, category, id: 2000 + id, paperId: featuredPaperId,
      statement: id === 1015
        ? 'Group the input words by anagram. Keep repeated words. Sort each group alphabetically, then sort the groups by their first word. Print each group as a Java list on its own line.'
        : question.statement,
      testcases: extra
        ? [...question.testcases, { ...extra, id: question.testcases.length + 1, isHidden: false }]
        : question.testcases
    };
  })
);
const totalMarks = exercises.reduce((sum, q) => sum + q.marks, 0);

export const listSetMapPaper = {
  id: featuredPaperId,
  day: 'Featured',
  title: 'List, Set & Map',
  subtitle: 'Five Java exercises per topic. Start with lists, then practice set operations, frequency maps and an LRU cache.',
  examDate: 'Self-paced',
  totalMarks,
  passingMarks: Math.ceil(totalMarks * 0.4),
  instructions: [
    'Complete the editable Java code in each exercise.',
    'Use Run to try the test cases and Submit to save your score.'
  ],
  questions: exercises.map((q, i) => ({ ...q, number: `Q${i + 1}` }))
};
