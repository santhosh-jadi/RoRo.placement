# 🚀 DSA Placement Preparation Web App (76 Core Placement Questions)

An interactive, high-performance, developer-focused web application containing all **57 coding interview questions** from the **DSA Problem Practice Sheet** PDF plus **19 High-Yield Placement Mastery Questions** (total 76 questions), complete with an **Interactive Algorithm Visualizer Engine** and **Curated Video Walkthrough Embeds**.

---

## 📋 Features Overview

- **Complete 76-Question Placement Mastery Sheet**:
  - **Arrays & Strings** (15 problems: 12 PDF original + Trapping Rain Water, Product of Array Except Self, Longest Consecutive Sequence)
  - **Linked Lists** (10 problems: 7 PDF original + Reverse Linked List, Intersection of Two Linked Lists, LRU Cache)
  - **Stack & Queue** (12 problems: 9 PDF original + Next Greater Element I, Daily Temperatures, Largest Rectangle in Histogram)
  - **Trees & Graphs** (15 problems: 11 PDF original + Validate BST, Binary Tree Maximum Path Sum, Course Schedule, Clone Graph)
  - **DP & Backtracking** (14 problems: 10 PDF original + Longest Common Subsequence, 0/1 Knapsack, Longest Increasing Subsequence, Word Break)
  - **Heap & Bit Manipulation** (10 problems: 8 PDF original + Merge K Sorted Lists, Find Median from Data Stream)

- **🎬 Live Interactive Algorithm Visualizer**:
  - Live step-by-step state animations directly inside the web app.
  - Supports **Two-Pointer**, **Sliding Window**, **Monotonic Stack / Beaker**, **Fast & Slow Pointers**, **Kadane's Running Sum**, and **Tree BFS Level-Order**.
  - Interactive playback controls: **Play / Pause**, **Step Forward / Backward**, **Reset**, and **Speed Multipliers (0.5x, 1x, 2x)**.
  - Real-time variable inspection badges and algorithmic commentary for every step.

- **📺 Curated Video Walkthroughs**:
  - Embedded high-definition video walkthroughs directly inside each problem's modal from top engineering instructors (NeetCode, Striver, TakeUForward).
  - Responsive 16:9 player with automatic audio mute/pause when switching tabs or closing the dialog.

- **Guided Placement Methodology**:
  - Follows the PDF's recommended practice order: `Arrays` → `Linked Lists` → `Stack & Queue` → `Trees & Graphs` → `DP & Backtracking` → `Heap & Bit Manipulation`.
  - 7-tab deep dive for each problem:
    1. **Overview & Description** (Problem Statement, I/O Examples with explanations)
    2. **🎬 Live Visualizer** (Step-by-step animated algorithmic execution)
    3. **📺 Video Walkthrough** (Curated conceptual and coding video)
    4. **💡 Brute Force Approach** (Intuition, algorithm, step-by-step explanation, Time & Space Complexity)
    5. **🚀 Optimized Approach** (Intuition, optimal pattern, step-by-step explanation, Time & Space Complexity)
    6. **💻 Multi-Language Solutions** (Complete syntax-highlighted code in **C++**, **Java**, **Python**, and **JavaScript** with 1-click copy)
    7. **📝 Personal Note-Taking** (Auto-saves to browser `localStorage` as you type)

- **💻 In-Browser Sandboxed Code Playground & Console**:
  - Live in-browser code editor with dark monospace typography and draft auto-saving.
  - **Toolbar Controls**: `💡 Reference Solution`, `↺ Reset Template`, and `📋 Copy Code`.
  - **Full Problem Descriptions & Constraints**: Explicit parameter boundaries ($1 \le N \le 10^5$), input limits, and expected time/space complexities.
  - **▶ Run Code**: Tests user code against visible sample test cases with input, expected output, and actual output diffs.
  - **🚀 Submit**: Tests against comprehensive hidden edge case suites (empty collections, negatives, singletons, cycles, tree topologies).
  - **Auto-Mark Completed**: Solutions that achieve an **Accepted** verdict automatically mark the problem as solved, updating overall progress and badges.
  - **📜 Terminal Logs (stdout)**: Intercepts and captures `console.log()` statements per test case.
  - **📂 Submissions History**: Tracks past submissions with verdicts, runtimes, passed ratios, and a **Load Code** button to restore past attempts.

- **Interactive Placement Tools**:
  - **Live Progress Ring & Counters**: Tracks overall %, Easy/Medium/Hard solved count, and section-by-section completion.
  - **Instant Search & Multi-Filters**: Filter by category, difficulty (Easy/Medium/Hard), status (Solved/Unsolved/Starred), or search by question name, pattern, or company tags.
  - **Dual Views**: Switch seamlessly between **Card Grid View** and compact **Checklist Table View**.
  - **"Pick Random Question" Button**: Useful for mock interviews and timed practice sessions.
  - **Built-in Interview Cheat Sheet**: Key algorithmic templates (Two Pointers, Fast & Slow Pointers, Sliding Window, Monotonic Stack, BFS Level-Order, Backtracking Template, Top-K Heap, Bit Manipulation).
  - **Dark / Light Theme Toggle**: Modern glassmorphism developer UI with instant switching.
  - **Export Progress**: Download all your solved items, stars, drafts, submissions, and notes as a portable JSON file.

---

## ⚡ How to Run

### Option 1: Local Node.js Server (Recommended)
Run in terminal:
```bash
npm start
```
Then visit: `http://localhost:3000`

### Option 2: Direct in Browser (Zero Install)
Simply double-click `index.html` or open it with any web browser (Google Chrome, Microsoft Edge, Firefox, Brave).

---

## 📂 Project Structure

```
placement-preparation/
├── DSA_Problem_Practice_Sheet.pdf   # Original source PDF sheet
├── index.html                       # Semantic, accessible HTML5 dashboard & dialogs
├── css/
│   └── styles.css                   # Glassmorphism, visualizer canvas, 16:9 video embeds, dark/light theme
├── js/
│   ├── data-arrays.js               # Arrays & Strings (15 problems with code, visualSteps, videoUrl)
│   ├── data-linkedlists.js          # Linked Lists (10 problems with code, visualSteps, videoUrl)
│   ├── data-stacks.js               # Stack & Queue (12 problems with code, visualSteps, videoUrl)
│   ├── data-trees.js                # Trees & Graphs (15 problems with code, visualSteps, videoUrl)
│   ├── data-dp.js                   # DP & Backtracking (14 problems with code, visualSteps, videoUrl)
│   ├── data-heaps.js                # Heap & Bit Manipulation (10 problems with code, visualSteps, videoUrl)
│   ├── data.js                      # Aggregated dataset (76 problems & 6 sections)
│   ├── visualizer.js                # Interactive Algorithm Visualizer Engine
│   ├── cheatsheet.js                # Core patterns & placement golden rule
│   └── app.js                       # State engine, search, filters, modals, localStorage
├── server.js                        # Zero-dependency local development HTTP server
├── package.json                     # Project manifest & npm start script
└── README.md                        # Project documentation
```
