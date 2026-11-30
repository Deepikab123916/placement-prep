import React, { useState } from "react";
import { api } from "../api";
import Editor from "@monaco-editor/react";

function CodeEditor() {
    const [language, setLanguage] = useState("cpp");
  const [code, setCode] = useState(`#include <iostream>
using namespace std;

int main() {
    cout << "Hello, Placement Prep!";
    return 0;
}`);

  const [output, setOutput] = useState("Your output will appear here.");
const [stdin, setStdin] = useState("");
 const handleRun = async () => {
  setOutput("Running your code...");

  try {
    const result = await api("/execute/run", {
      method: "POST",
   body: {
  sourceCode: code,
  stdin: stdin,
  language: language,
},
    });

    const finalOutput =
      result.stdout ||
      result.stderr ||
      result.compileOutput ||
      result.message ||
      "Program executed successfully with no output.";

    setOutput(finalOutput);
  } catch (error) {
    setOutput(`Error: ${error.message}`);
  }
};

  return (
    <div style={{ padding: "25px" }}>
      <h1>DSA Code Editor</h1>
      <p>Practice your C++ coding skills here.</p>

      <div style={{ marginTop: "20px" }}>
        <div style={{ marginBottom: "15px" }}>
  <label>Select Language: </label>

  <select
    value={language}
    onChange={(e) => setLanguage(e.target.value)}
    style={{
      padding: "8px",
      marginLeft: "10px",
      borderRadius: "5px",
    }}
  >
    <option value="cpp">C++</option>
    <option value="python">Python</option>
    <option value="java">Java</option>
  </select>
</div>
        <Editor
          height="400px"
          language={
  language === "cpp"
    ? "cpp"
    : language === "python"
    ? "python"
    : "java"
}
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || "")}
          options={{
            fontSize: 15,
            minimap: { enabled: false },
            automaticLayout: true,
          }}
        />
        <div style={{ marginTop: "20px" }}>
  <h3>Custom Input (stdin)</h3>
  <textarea
    value={stdin}
    onChange={(e) => setStdin(e.target.value)}
    placeholder="Enter your input here..."
    rows={4}
    style={{
      width: "100%",
      padding: "12px",
      background: "#1e1e1e",
      color: "white",
      border: "1px solid #555",
      borderRadius: "6px",
      fontSize: "14px",
    }}
  />
</div>
      </div>

      <button
        onClick={handleRun}
        style={{
          marginTop: "15px",
          padding: "12px 25px",
          background: "#6c63ff",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Run Code
      </button>

      <div style={{ marginTop: "20px" }}>
        <h3>Output</h3>
        <pre
          style={{
            background: "#1e1e1e",
            color: "#00ff90",
            padding: "15px",
            borderRadius: "6px",
            minHeight: "60px",
            whiteSpace: "pre-wrap",
          }}
        >
          {output}
        </pre>
      </div>
    </div>
  );
}

export default CodeEditor;