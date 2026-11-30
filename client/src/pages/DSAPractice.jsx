import React, { useState, useEffect } from "react";
import { api } from "../api";

function DSAPractice() {
  const [topic, setTopic] = useState("Arrays");
  const [searchTerm, setSearchTerm] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");

  const [solvedQuestions, setSolvedQuestions] = useState(() => {
    const saved = localStorage.getItem("solvedQuestions");
    return saved ? JSON.parse(saved) : [];
  });
const [explanations, setExplanations] = useState({});
const [explanationLoading, setExplanationLoading] = useState({});
const [explanationErrors, setExplanationErrors] = useState({});
  // AI Hint states
  const [hints, setHints] = useState({});
  const [hintLoading, setHintLoading] = useState({});
  const [hintErrors, setHintErrors] = useState({});
useEffect(() => {
  localStorage.setItem(
    "solvedQuestions",
    JSON.stringify(solvedQuestions)
  );
}, [solvedQuestions]);
const questions = [
  {
    id: 1,
    title: "Two Sum",
    topic: "Arrays",
    difficulty: "Easy",
    description: "Given an array of integers and a target, return the indices of two numbers that add up to the target.",
    example: "Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]",
  },
  {
    id: 2,
    title: "Maximum Element in Array",
    topic: "Arrays",
    difficulty: "Easy",
    description: "Find the largest element in a given array.",
    example: "Input: [3, 8, 2, 10, 5]\nOutput: 10",
  },
  {
    id: 3,
    title: "Reverse an Array",
    topic: "Arrays",
    difficulty: "Easy",
    description: "Reverse the elements of an array.",
    example: "Input: [1, 2, 3, 4]\nOutput: [4, 3, 2, 1]",
  },
  {
    id: 4,
    title: "Remove Duplicates",
    topic: "Arrays",
    difficulty: "Easy",
    description: "Remove duplicate elements from an array.",
    example: "Input: [1, 2, 2, 3, 3]\nOutput: [1, 2, 3]",
  },
  {
    id: 5,
    title: "Valid Palindrome",
    topic: "Strings",
    difficulty: "Easy",
    description: "Check whether a given string is a palindrome.",
    example: "Input: 'madam'\nOutput: true",
  },
  {
    id: 6,
    title: "Reverse a String",
    topic: "Strings",
    difficulty: "Easy",
    description: "Reverse the characters of a given string.",
    example: "Input: 'hello'\nOutput: 'olleh'",
  },
  {
    id: 7,
    title: "Count Vowels",
    topic: "Strings",
    difficulty: "Easy",
    description: "Count the number of vowels in a given string.",
    example: "Input: 'placement'\nOutput: 3",
  },
  {
    id: 8,
    title: "Find String Length",
    topic: "Strings",
    difficulty: "Easy",
    description: "Find the length of a string without using a built-in length function.",
    example: "Input: 'hello'\nOutput: 5",
  },
  {
    id: 9,
    title: "Reverse a Linked List",
    topic: "Linked Lists",
    difficulty: "Medium",
    description: "Reverse a singly linked list.",
    example: "Input: 1 -> 2 -> 3 -> NULL\nOutput: 3 -> 2 -> 1 -> NULL",
  },
  {
    id: 10,
    title: "Detect Cycle in Linked List",
    topic: "Linked Lists",
    difficulty: "Medium",
    description: "Determine whether a linked list contains a cycle.",
    example: "Input: 1 -> 2 -> 3 -> 2 (cycle)\nOutput: true",
  },
    {
    id: 11,
    title: "Find Missing Number",
    topic: "Arrays",
    difficulty: "Easy",
    description: "Given an array containing numbers from 1 to n with one number missing, find the missing number.",
    example: "Input: [1, 2, 4, 5]\nOutput: 3",
  },
  {
    id: 12,
    title: "Best Time to Buy and Sell Stock",
    topic: "Arrays",
    difficulty: "Medium",
    description: "Find the maximum profit possible by buying and selling a stock once.",
    example: "Input: [7, 1, 5, 3, 6, 4]\nOutput: 5",
  },
  {
    id: 13,
    title: "Anagram Check",
    topic: "Strings",
    difficulty: "Easy",
    description: "Check whether two strings contain the same characters in a different order.",
    example: "Input: 'listen', 'silent'\nOutput: true",
  },
  {
    id: 14,
    title: "First Non-Repeating Character",
    topic: "Strings",
    difficulty: "Medium",
    description: "Find the first character in a string that appears only once.",
    example: "Input: 'leetcode'\nOutput: 'l'",
  },
  {
    id: 15,
    title: "Find Middle of Linked List",
    topic: "Linked Lists",
    difficulty: "Easy",
    description: "Find the middle node of a singly linked list.",
    example: "Input: 1 -> 2 -> 3 -> 4 -> 5\nOutput: 3",
  },
  {
    id: 16,
    title: "Valid Parentheses",
    topic: "Stacks",
    difficulty: "Easy",
    description: "Check whether brackets in a given string are balanced.",
    example: "Input: '()[]{}'\nOutput: true",
  },
  {
    id: 17,
    title: "Implement Stack",
    topic: "Stacks",
    difficulty: "Easy",
    description: "Implement a stack using an array with push, pop, and peek operations.",
    example: "Push: 10, 20, 30\nPop: 30",
  },
  {
    id: 18,
    title: "Implement Queue",
    topic: "Queues",
    difficulty: "Easy",
    description: "Implement a queue using an array with enqueue and dequeue operations.",
    example: "Enqueue: 10, 20, 30\nDequeue: 10",
  },
  {
    id: 19,
    title: "Binary Tree Inorder Traversal",
    topic: "Trees",
    difficulty: "Easy",
    description: "Perform inorder traversal of a binary tree.",
    example: "Output: [1, 2, 3]",
  },
  {
    id: 20,
    title: "Maximum Depth of Binary Tree",
    topic: "Trees",
    difficulty: "Easy",
    description: "Find the maximum depth or height of a binary tree.",
    example: "Input: [3, 9, 20, null, null, 15, 7]\nOutput: 3",
  },
  {
    id: 21,
    title: "Graph BFS Traversal",
    topic: "Graphs",
    difficulty: "Medium",
    description: "Traverse all reachable vertices of a graph using Breadth First Search.",
    example: "Output: BFS traversal of the graph",
  },
  {
    id: 22,
    title: "Graph DFS Traversal",
    topic: "Graphs",
    difficulty: "Medium",
    description: "Traverse a graph using Depth First Search.",
    example: "Output: DFS traversal of the graph",
  },
  {
    id: 23,
    title: "Fibonacci Number",
    topic: "Dynamic Programming",
    difficulty: "Easy",
    description: "Find the nth Fibonacci number using dynamic programming.",
    example: "Input: n = 5\nOutput: 5",
  },
  {
    id: 24,
    title: "Bubble Sort",
    topic: "Sorting",
    difficulty: "Easy",
    description: "Sort an array in ascending order using bubble sort.",
    example: "Input: [5, 2, 8, 1]\nOutput: [1, 2, 5, 8]",
  },
  {
    id: 25,
    title: "Binary Search",
    topic: "Searching",
    difficulty: "Easy",
    description: "Find the position of a target element in a sorted array using binary search.",
    example: "Input: [1, 3, 5, 7, 9], target = 5\nOutput: 2",
  },
];
  const topics = [
    "Arrays",
    "Strings",
    "Linked Lists",
    "Stacks",
    "Queues",
    "Trees",
    "Graphs",
    "Dynamic Programming",
    "Sorting",
    "Searching",
  ];
  const filteredQuestions = questions.filter(
  (item) =>
    item.topic === topic &&
    item.difficulty === difficulty &&
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
);
  


  const progressPercentage = Math.round(
  (solvedQuestions.length / questions.length) * 100
);
const topicProgress = topics.map((item) => {
  const topicQuestions = questions.filter(
    (q) => q.topic === item
  );

  const solved = topicQuestions.filter(
    (q) => solvedQuestions.includes(q.id)
  );

  return {
    topic: item,
    total: topicQuestions.length,
    solved: solved.length,
  };
});
 
const toggleSolved = async (id) => {
  const isAlreadySolved = solvedQuestions.includes(id);

  setSolvedQuestions((prev) =>
    prev.includes(id)
      ? prev.filter((item) => item !== id)
      : [...prev, id]
  );

  // Update streak only when marking a question as solved
  if (!isAlreadySolved) {
    try {
      await api("/streak/update", {
        method: "POST",
      });
    } catch (error) {
      console.error("Could not update coding streak:", error);
    }
  }
};
const getAIExplanation = async (question) => {
  setExplanationLoading((prev) => ({
    ...prev,
    [question.id]: true,
  }));

  setExplanationErrors((prev) => ({
    ...prev,
    [question.id]: "",
  }));

  try {
    const data = await api("/dsa/explain", {
      method: "POST",
      body: {
        title: question.title,
        description: question.description,
        example: question.example,
      },
    });

    setExplanations((prev) => ({
      ...prev,
      [question.id]: data.explanation,
    }));
  } catch (error) {
    setExplanationErrors((prev) => ({
      ...prev,
      [question.id]: error.message,
    }));
  } finally {
    setExplanationLoading((prev) => ({
      ...prev,
      [question.id]: false,
    }));
  }
};
const generateHint = async (question) => {
  setHintLoading((prev) => ({
    ...prev,
    [question.id]: true,
  }));

  setHintErrors((prev) => ({
    ...prev,
    [question.id]: "",
  }));

  try {
    const data = await api("/dsa/hint", {
      method: "POST",
      body: {
        title: question.title,
        description: question.description,
        example: question.example,
      },
    });

    setHints((prev) => ({
      ...prev,
      [question.id]: data.hint,
    }));
  } catch (err) {
    setHintErrors((prev) => ({
      ...prev,
      [question.id]: err.message || "Could not generate hint.",
    }));
  } finally {
    setHintLoading((prev) => ({
      ...prev,
      [question.id]: false,
    }));
  }
};
 return (
  <div className="dsa-page">

    <section className="dsa-hero">
      <div>
        <span className="section-eyebrow">YOUR CODING JOURNEY</span>
        <h1>DSA Practice</h1>
        <p>
          Strengthen your problem-solving skills and prepare
          for technical interviews.
        </p>
      </div>
      <div className="dsa-hero-icon">⌘</div>
    </section>

    <section className="dsa-overview">
      <div className="dsa-overview-card">
        <span>📚</span>
        <h3>{questions.length}</h3>
        <p>Total Questions</p>
      </div>

      <div className="dsa-overview-card">
        <span>✅</span>
        <h3>{solvedQuestions.length}</h3>
        <p>Questions Solved</p>
      </div>

      <div className="dsa-overview-card">
        <span>🎯</span>
        <h3>{progressPercentage}%</h3>
        <p>Overall Progress</p>
      </div>
    </section>

    <section className="dsa-panel">
      <div className="dsa-section-heading">
        <div>
          <h2>Find Your Next Challenge</h2>
          <p>Search and filter problems based on your preparation needs.</p>
        </div>
      </div>

      <div className="dsa-filters">
        <label>
          Search Questions
          <input
            type="text"
            placeholder="Search coding problems..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </label>

        <label>
          Select Topic
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            {topics.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label>
          Difficulty
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </label>
      </div>
    </section>

    <section className="dsa-panel">
      <div className="dsa-section-heading">
        <div>
          <h2>Your Learning Progress</h2>
          <p>Track your achievements across different topics.</p>
        </div>
      </div>

      <div className="dsa-progress-grid">
        {topicProgress
          .filter((item) => item.total > 0)
          .map((item) => (
            <div className="dsa-topic-progress" key={item.topic}>
              <div>
                <strong>{item.topic}</strong>
                <span>{item.solved}/{item.total}</span>
              </div>

              <div className="dsa-progress-track">
                <div
                  className="dsa-progress-fill"
                  style={{
                    width: `${(item.solved / item.total) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
      </div>
    </section>

    <section className="dsa-questions-section">
      <div className="dsa-section-heading">
        <div>
          <h2>{topic} Challenges</h2>
          <p>
            {filteredQuestions.length} questions found · {difficulty} level
          </p>
        </div>
      </div>

      {filteredQuestions.length > 0 ? (
        filteredQuestions.map((question) => (
          <article className="dsa-question-card" key={question.id}>

            <div className="dsa-question-header">
              <span className="dsa-question-number">
                QUESTION {String(question.id).padStart(2, "0")}
              </span>

              <span className={`dsa-difficulty ${question.difficulty.toLowerCase()}`}>
                {question.difficulty}
              </span>
            </div>

            <h3>{question.title}</h3>
            <p className="dsa-description">{question.description}</p>

            <div className="dsa-example">
              <strong>Example</strong>
              <pre>{question.example}</pre>
            </div>

            <div className="dsa-actions">
              <button
                className="dsa-solve-btn"
                onClick={() => toggleSolved(question.id)}
              >
                {solvedQuestions.includes(question.id)
                  ? "✓ Mark as Unsolved"
                  : "✓ Mark as Solved"}
              </button>

              <button
                className="dsa-ai-btn"
                onClick={() => generateHint(question)}
                disabled={hintLoading[question.id]}
              >
                {hintLoading[question.id]
                  ? "Generating..."
                  : hints[question.id]
                    ? "Regenerate Hint"
                    : "✦ Get AI Hint"}
              </button>

              <button
                className="dsa-ai-btn"
                onClick={() => getAIExplanation(question)}
                disabled={explanationLoading[question.id]}
              >
                {explanationLoading[question.id]
                  ? "Generating..."
                  : "✦ Explain Solution"}
              </button>
            </div>

            {hintErrors[question.id] && (
              <p className="dsa-error">{hintErrors[question.id]}</p>
            )}

            {explanationErrors[question.id] && (
              <p className="dsa-error">
                {explanationErrors[question.id]}
              </p>
            )}

            {hints[question.id] && (
              <div className="dsa-ai-result">
                <h4>✦ AI Hint</h4>
                <p>{hints[question.id]}</p>
              </div>
            )}

            {explanations[question.id] && (
              <div className="dsa-ai-result">
                <h4>AI Solution Explanation</h4>
                <pre>{explanations[question.id]}</pre>
              </div>
            )}

            {solvedQuestions.includes(question.id) && (
              <div className="dsa-completed">
                ✓ Successfully completed
              </div>
            )}

          </article>
        ))
      ) : (
        <div className="dsa-empty">
          <span>🔍</span>
          <h3>No questions found</h3>
          <p>Try changing your search or difficulty filters.</p>
        </div>
      )}
    </section>

  </div>
);
}

export default DSAPractice;