



// // src/pages/ProgrammingSection.jsx
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import prism from "prismjs";
// import "prismjs/themes/prism-tomorrow.css";
// import Editor from "react-simple-code-editor";
// import Markdown from "react-markdown";
// import rehypeHighlight from "rehype-highlight";
// import "highlight.js/styles/github-dark.css";
// import "./ProgrammingSection.css"; // optional agar css alag file me karna chahe to

// export default function ProgrammingSection() {
//   const [code, setCode] = useState(`
// function sum() {
//   return 1 + 1;
// }
// `);
//   const [review, setReview] = useState("");

//   useEffect(() => {
//     prism.highlightAll();
//   }, []);

//   async function reviewCode() {
//     try {
//       const response = await axios.post("http://localhost:5000/ai/get-review", { code });
//       setReview(response.data);
//     } catch (err) {
//       console.error("Error reviewing code:", err);
//     }
//   }

//   return (
//     <main className="programming-section">
//       <div className="left">
//         <div className="code">
//          <Editor
//   value={code}
//   onValueChange={(newCode) => setCode(newCode)}
//   highlight={(code) => prism.highlight(code, prism.languages.javascript, "javascript")}
//   padding={10}
//   style={{
//     fontFamily: '"Fira code","Fira Mono", monospace',
//     fontSize: 16,
//     border: "1px solid #ddd",
//     borderRadius: "5px",
//     height: "100%",
//     width: "100%",
//   }}
// />

//         </div>
//         <div onClick={reviewCode} className="review">
//           Review
//         </div>
//       </div>

//       <div className="right">
//         <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
//       </div>
//     </main>
//   );

// }


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import prism from "prismjs";
// import "prismjs/themes/prism-tomorrow.css";
// import Editor from "react-simple-code-editor";
// import Markdown from "react-markdown";
// import rehypeHighlight from "rehype-highlight";
// import "highlight.js/styles/github-dark.css";
// import "./ProgrammingSection.css";

// export default function ProgrammingSection() {
//   const [questions, setQuestions] = useState([]);
//   const [selectedQuestion, setSelectedQuestion] = useState(null);
//   const [language, setLanguage] = useState("javascript");
//   const [code, setCode] = useState("// 💡 Select a question to begin coding...");
//   const [review, setReview] = useState("");
//   const [loading, setLoading] = useState(false);

//   // 🧩 Fetch Programming Questions
//   useEffect(() => {
//     async function fetchQuestions() {
//       try {
//         const res = await axios.get("http://localhost:5000/api/questions/programming");
//         setQuestions(res.data);
//       } catch (err) {
//         console.error("❌ Error fetching questions:", err);
//       }
//     }
//     fetchQuestions();
//   }, []);

//   // 🧠 Auto-load starter code if available
//   useEffect(() => {
//     if (selectedQuestion?.starters) {
//       setCode(
//         selectedQuestion.starters[language] ||
//           "// No starter code for this language yet."
//       );
//     }
//   }, [selectedQuestion, language]);

//   // 🤖 Review with AI
//   async function reviewCode() {
//     if (!selectedQuestion) {
//       alert("Please select a question first!");
//       return;
//     }
//     setLoading(true);
//     try {
//       const payload = {
//         code,
//         question: selectedQuestion.title,
//         language,
//       };
//       const res = await axios.post("http://localhost:5000/ai/get-review", payload);
//       setReview(res.data);
//     } catch (err) {
//       console.error("❌ Error reviewing code:", err);
//       setReview("⚠️ Could not connect to AI review service.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <main
//       className="min-h-screen bg-[#0f1117] text-white flex flex-col md:flex-row p-6 gap-6"
//     >
//       {/* 🔹 Left Side - Question, Lang, Code */}
//       <div className="flex-1 bg-[#1a1c24] p-5 rounded-2xl shadow-lg">
//         <h2 className="text-xl font-bold text-purple-400 mb-4">💻 Programming Practice</h2>

//         {/* Controls */}
//         <div className="flex flex-col md:flex-row gap-4 mb-4">
//           <div className="flex-1">
//             <label className="block mb-1 text-sm text-gray-300">
//               🧩 Select Question:
//             </label>
//             <select
//               onChange={(e) =>
//                 setSelectedQuestion(
//                   questions.find((q) => q._id === e.target.value)
//                 )
//               }
//               className="w-full p-2 rounded-lg bg-[#252830] border border-gray-600 focus:ring-2 focus:ring-purple-500"
//             >
//               <option value="">-- Choose a Question --</option>
//               {questions.map((q) => (
//                 <option key={q._id} value={q._id}>
//                   {q.title}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="w-full md:w-1/3">
//             <label className="block mb-1 text-sm text-gray-300">
//               🌐 Select Language:
//             </label>
//             <select
//               value={language}
//               onChange={(e) => setLanguage(e.target.value)}
//               className="w-full p-2 rounded-lg bg-[#252830] border border-gray-600 focus:ring-2 focus:ring-purple-500"
//             >
//               <option value="javascript">JavaScript</option>
//               <option value="python">Python</option>
//               <option value="cpp">C++</option>
//               <option value="java">Java</option>
//             </select>
//           </div>
//         </div>

//         {/* Code Editor */}
//         <div className="border border-gray-700 rounded-lg overflow-hidden">
//           <Editor
//             value={code}
//             onValueChange={(newCode) => setCode(newCode)}
//             highlight={(code) =>
//               prism.highlight(
//                 code,
//                 prism.languages[language] || prism.languages.javascript,
//                 language
//               )
//             }
//             padding={12}
//             style={{
//               fontFamily: '"Fira Code", monospace',
//               fontSize: 15,
//               minHeight: "300px",
//               backgroundColor: "#1e1e1e",
//               color: "#ffffff",
//             }}
//           />
//         </div>

//         {/* Review Button */}
//         <button
//           onClick={reviewCode}
//           disabled={loading}
//           className="mt-5 w-full py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-all font-semibold"
//         >
//           {loading ? "⏳ Reviewing..." : "🤖 Get AI Review"}
//         </button>
//       </div>

//       {/* 🔹 Right Side - AI Review */}
//       <div className="flex-1 bg-[#1a1c24] p-5 rounded-2xl shadow-lg overflow-y-auto">
//         <h2 className="text-xl font-bold text-purple-400 mb-4">🧠 AI Review</h2>
//         {review ? (
//           <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
//         ) : (
//           <p className="text-gray-400">
//             💬 Select a question, write your code, and click “Get AI Review” to
//             receive personalized feedback.
//           </p>
//         )}
//       </div>
//     </main>
//   );
// }

import React, { useState, useEffect } from "react";
import axios from "axios";
import prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import Editor from "react-simple-code-editor";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import "./ProgrammingSection.css";

export default function ProgrammingSection() {
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [difficultyFilter, setDifficultyFilter] = useState("easy");
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("// 💡 Select a question to begin coding...");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  // 🧩 Fetch Programming Questions
  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await axios.get("http://localhost:5000/api/questions/programming");
        setQuestions(res.data);
      } catch (err) {
        console.error("❌ Error fetching questions:", err);
      }
    }
    fetchQuestions();
  }, []);

  // 🧠 Filter by difficulty
  useEffect(() => {
    setFilteredQuestions(
      questions.filter((q) => q.difficulty === difficultyFilter)
    );
    setSelectedQuestion(null);
    setCode("// 💡 Select a question to begin coding...");
    setReview("");
  }, [difficultyFilter, questions]);

  // 🧠 Auto-load starter code if available
  useEffect(() => {
    if (selectedQuestion?.starters) {
      setCode(
        selectedQuestion.starters[language] ||
          "// No starter code for this language yet."
      );
    }
  }, [selectedQuestion, language]);

  // 🤖 Review with AI
  async function reviewCode() {
    if (!selectedQuestion) {
      alert("Please select a question first!");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        code,
        question: selectedQuestion.title,
        language,
      };
      const res = await axios.post("http://localhost:5000/ai/get-review", payload);
      setReview(res.data);
    } catch (err) {
      console.error("❌ Error reviewing code:", err);
      setReview("⚠️ Could not connect to AI review service.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0f1117] text-white flex flex-col md:flex-row p-6 gap-6">
      {/* 🔹 Left Side */}
      <div className="flex-1 bg-[#1a1c24] p-5 rounded-2xl shadow-lg">
        <h2 className="text-xl font-bold text-purple-400 mb-4">
          💻 Programming Practice
        </h2>

        {/* 🎯 Difficulty Tabs */}
       <div className="difficulty-tabs">
  {["easy", "medium", "hard"].map((level) => (
    <button
      key={level}
      className={difficultyFilter === level ? "active" : ""}
      onClick={() => setDifficultyFilter(level)}
    >
      {level === "easy" && "🟢 Easy"}
      {level === "medium" && "🟡 Medium"}
      {level === "hard" && "🔴 Hard"}
    </button>
  ))}
</div>


        {/* 🧩 Question Dropdown */}
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1">
            <label className="block mb-1 text-sm text-gray-300">
              🧩 Select Question:
            </label>
            <select
              onChange={(e) =>
                setSelectedQuestion(
                  filteredQuestions.find((q) => q._id === e.target.value)
                )
              }
              className="w-full p-2 rounded-lg bg-[#252830] border border-gray-600 focus:ring-2 focus:ring-purple-500"
            >
              <option value="">-- Choose a {difficultyFilter} question --</option>
              {filteredQuestions.map((q) => (
                <option key={q._id} value={q._id}>
                  {q.title}
                </option>
              ))}
            </select>
          </div>

          {/* 🌐 Language Selector */}
          <div className="w-full md:w-1/3">
            <label className="block mb-1 text-sm text-gray-300">
              🌐 Select Language:
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full p-2 rounded-lg bg-[#252830] border border-gray-600 focus:ring-2 focus:ring-purple-500"
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="cpp">C++</option>
              <option value="java">Java</option>
            </select>
          </div>
        </div>

        {/* ✍️ Code Editor */}
        <div className="border border-gray-700 rounded-lg overflow-hidden">
          <Editor
            value={code}
            onValueChange={(newCode) => setCode(newCode)}
            highlight={(code) =>
              prism.highlight(
                code,
                prism.languages[language] || prism.languages.javascript,
                language
              )
            }
            padding={12}
            style={{
              fontFamily: '"Fira Code", monospace',
              fontSize: 15,
              minHeight: "300px",
              backgroundColor: "#1e1e1e",
              color: "#ffffff",
            }}
          />
        </div>

        {/* 🤖 Review Button */}
        <button
          onClick={reviewCode}
          disabled={loading}
          className="mt-5 w-full py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-all font-semibold"
        >
          {loading ? "⏳ Reviewing..." : "🤖 Get AI Review"}
        </button>
      </div>

      {/* 🔹 Right Side - AI Review */}
      <div className="flex-1 bg-[#1a1c24] p-5 rounded-2xl shadow-lg overflow-y-auto">
        <h2 className="text-xl font-bold text-purple-400 mb-4">🧠 AI Review</h2>
        {review ? (
          <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
        ) : (
          <p className="text-gray-400">
            💬 Select a question, write your code, and click “Get AI Review” to
            receive personalized feedback.
          </p>
        )}
      </div>
    </main>
  );
}
