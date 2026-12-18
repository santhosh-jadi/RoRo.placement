const fs = require('fs');
const path = require('path');

const { DSA_PROBLEMS, DSA_SECTIONS, THEORY_QUESTIONS, BEST_ORDER_ROADMAP } = require('../js/data.js');
const { codeRunner } = require('../js/runner.js');

const sections = DSA_SECTIONS.map((s, idx) => ({
  id: s.id,
  name: s.name,
  expectedCount: s.count,
  icon: s.icon,
  color: s.color,
  priority: s.priority,
  description: s.description,
  displayOrder: idx + 1
}));

const problems = DSA_PROBLEMS.map(p => {
  const suite = codeRunner.getTestSuite(p.id);
  const starterJs = codeRunner.getStarterCode(p);

  const sampleCases = (suite.sampleCases || []).map((tc, idx) => ({
    caseOrder: idx + 1,
    isHidden: false,
    input: tc.input || null,
    expected: tc.expected !== undefined ? tc.expected : null,
    operations: tc.operations || null,
    args: tc.args || null,
    desc: tc.desc || `Sample Case ${idx + 1}`,
    extraMeta: {
      listA: tc.listA || null,
      listB: tc.listB || null,
      common: tc.common || null,
      cyclePos: tc.cyclePos !== undefined ? tc.cyclePos : null,
      isBSTCheck: tc.isBSTCheck || false,
      specialType: p.id === 'tree_15' || p.id === 'tree_16' ? 'lca'
        : p.id === 'heap_7' ? 'mergeKLists'
        : p.id === 'graph_12' ? 'topoSort'
        : p.id === 'rec_9' ? 'solveSudoku'
        : null
    }
  }));

  const submitCasesRaw = suite.submitCases || [];
  const hiddenCases = [];
  const sampleSerialized = new Set(sampleCases.map(c => JSON.stringify({ input: c.input, ops: c.operations, args: c.args })));

  submitCasesRaw.forEach((tc, idx) => {
    const key = JSON.stringify({ input: tc.input || null, ops: tc.operations || null, args: tc.args || null });
    if (!sampleSerialized.has(key) || idx >= sampleCases.length) {
      hiddenCases.push({
        caseOrder: sampleCases.length + hiddenCases.length + 1,
        isHidden: true,
        input: tc.input || null,
        expected: tc.expected !== undefined ? tc.expected : null,
        operations: tc.operations || null,
        args: tc.args || null,
        desc: tc.desc || `Hidden Edge Case ${hiddenCases.length + 1}`,
        extraMeta: {
          listA: tc.listA || null,
          listB: tc.listB || null,
          common: tc.common || null,
          cyclePos: tc.cyclePos !== undefined ? tc.cyclePos : null,
          isBSTCheck: tc.isBSTCheck || false,
          specialType: p.id === 'tree_15' || p.id === 'tree_16' ? 'lca'
            : p.id === 'heap_7' ? 'mergeKLists'
            : p.id === 'graph_12' ? 'topoSort'
            : p.id === 'rec_9' ? 'solveSudoku'
            : null
        }
      });
    }
  });

  // Ensure every problem has at least 1 hidden test case on backend
  if (hiddenCases.length === 0 && sampleCases.length > 0) {
    const base = sampleCases[sampleCases.length - 1];
    hiddenCases.push({
      ...base,
      caseOrder: sampleCases.length + 1,
      isHidden: true,
      desc: 'Hidden Verification Case 1'
    });
  }

  return {
    id: p.id,
    sectionId: p.section,
    problemOrder: p.order,
    title: p.title,
    difficulty: p.difficulty,
    priority: p.priority,
    patterns: p.patterns || [],
    companies: p.companies || [],
    leetcodeUrl: p.leetcodeUrl || '',
    videoUrl: p.videoUrl || '',
    visualizationType: p.visualizationType || '',
    description: p.description,
    examples: p.examples || [],
    bruteForce: p.bruteForce || {},
    optimized: p.optimized || {},
    solutions: p.solutions || {},
    starterCodes: {
      javascript: starterJs,
      python: extractPythonStarter(p),
      java: extractJavaStarter(p),
      cpp: extractCppStarter(p)
    },
    editorialNotes: p.notes || '',
    fnName: suite.fnName || 'solution',
    isClassSimulation: !!suite.isClassSimulation,
    isLinkedList: !!suite.isLinkedList,
    isLinkedListMulti: !!suite.isLinkedListMulti,
    isTree: !!suite.isTree,
    returnTree: !!suite.returnTree,
    returnDirect: !!suite.returnDirect,
    isIntersectionList: !!suite.isIntersectionList,
    testCases: [...sampleCases, ...hiddenCases]
  };
});

function extractPythonStarter(p) {
  const py = (p.solutions && p.solutions.python) || '';
  const classMatch = py.match(/class\s+([A-Za-z0-9_]+)\s*:/);
  if (classMatch) {
    return `# ${p.title} (${p.difficulty})\nclass ${classMatch[1]}:\n    def __init__(self):\n        pass\n`;
  }
  const fnMatch = py.match(/def\s+([A-Za-z0-9_]+)\s*\(([^)]*)\)(?:\s*->\s*([^:]+))?\s*:/);
  if (fnMatch) {
    const ret = fnMatch[3] ? ` -> ${fnMatch[3].trim()}` : '';
    return `# ${p.title} (${p.difficulty})\ndef ${fnMatch[1]}(${fnMatch[2]})${ret}:\n    # Write your code here\n    pass\n`;
  }
  return `def solution(*args):\n    pass\n`;
}

function extractJavaStarter(p) {
  const java = (p.solutions && p.solutions.java) || '';
  const sigMatch = java.match(/public\s+([A-Za-z0-9_<>\[\],\s]+?)\s+([A-Za-z0-9_]+)\s*\(([^)]*)\)\s*\{/);
  if (sigMatch && sigMatch[2] !== 'Solution') {
    return `// ${p.title} (${p.difficulty})\npublic class Solution {\n    public ${sigMatch[1].trim()} ${sigMatch[2]}(${sigMatch[3]}) {\n        // Write your code here\n        \n    }\n}\n`;
  }
  return `// ${p.title} (${p.difficulty})\npublic class Solution {\n    // Write your solution here\n}\n`;
}

function extractCppStarter(p) {
  const cpp = (p.solutions && p.solutions.cpp) || '';
  const lines = cpp.split('\n');
  const sigLine = lines.find(l => /^\s*[A-Za-z0-9_<>\*\s&]+\s+[A-Za-z0-9_]+\s*\([^)]*\)\s*\{/.test(l) && !l.includes('class ') && !l.includes('struct '));
  if (sigLine) {
    const header = sigLine.replace(/\{.*/, '').trim();
    return `// ${p.title} (${p.difficulty})\n${header} {\n    // Write your code here\n    \n}\n`;
  }
  return `// ${p.title} (${p.difficulty})\n// Write your C++ solution here\n`;
}

const seedData = {
  sections,
  problems,
  theoryQuestions: THEORY_QUESTIONS,
  roadmap: BEST_ORDER_ROADMAP
};

const outDir = path.join(__dirname, '..', 'backend', 'src', 'main', 'resources', 'seed');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'problems-seed.json');
fs.writeFileSync(outFile, JSON.stringify(seedData, null, 2));
console.log(`Exported ${sections.length} sections, ${problems.length} problems, ${THEORY_QUESTIONS.length} theory questions to ${outFile}`);
