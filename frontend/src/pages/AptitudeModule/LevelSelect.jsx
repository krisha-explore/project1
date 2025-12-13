// import { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { LevelCard, ProgressBar } from '../../components/aptitude/CommonComponents';
// import axios from '../../api/api';

// const LevelSelect = () => {
//   const navigate = useNavigate();
//   const { category, difficulty } = useParams();
//   const [progress, setProgress] = useState({
//     unlockedLevels: [1],
//     scores: []
//   });
//   const [loading, setLoading] = useState(true);
//   const totalLevels = 10; // You can adjust this number

//   useEffect(() => {
//     const fetchProgress = async () => {
//       try {
//   // api baseURL already contains /api and question routes are mounted under /api/questions
//   const response = await axios.get(`/questions/progress/${category}/${difficulty}`);
//         // ensure we always have the expected shape (defensive)
//         const safeData = response.data || {};
//         setProgress({
//           unlockedLevels: Array.isArray(safeData.unlockedLevels) ? safeData.unlockedLevels : [1],
//           scores: Array.isArray(safeData.scores) ? safeData.scores : []
//         });
//       } catch (error) {
//         console.error('Error fetching progress:', error);
//         // keep defaults if request fails
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProgress();
//   }, [category, difficulty]);

//   // Derive safe values to avoid reading properties of undefined
//   const unlockedLevels = Array.isArray(progress.unlockedLevels) ? progress.unlockedLevels : [1];
//   const scores = Array.isArray(progress.scores) ? progress.scores : [];

//   const getBestScore = (level) => {
//     const levelScores = scores.filter(score => score.level === level);
//     if (levelScores.length === 0) return null;
//     return Math.max(...levelScores.map(score => score.score));
//   };

//   const handleLevelSelect = (level) => {
//     navigate(`/aptitude/quiz/${category}/${difficulty}/${level}`);
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
//         Select Level - {category.charAt(0).toUpperCase() + category.slice(1)}
//       </h1>
      
//       <div className="max-w-3xl mx-auto mb-8">
//         <ProgressBar 
//           current={Math.max(0, unlockedLevels.length - 1)} 
//           total={totalLevels - 1}
//         />
//       </div>

//       {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {[...Array(totalLevels)].map((_, index) => {
//           const level = index + 1;
//           const isUnlocked = unlockedLevels.includes(level);
//           const bestScore = getBestScore(level);

//           return (
//             <LevelCard
//               key={level}
//               level={level}
//               isUnlocked={isUnlocked}
//               bestScore={bestScore}
//               onClick={() => handleLevelSelect(level)}
//             />
//           );
//         })}
//       </div> */}
//       <div className="level-grid">
//   {[...Array(totalLevels)].map((_, i) => {
//     const level = i + 1;
//     const isUnlocked = unlockedLevels.includes(level);
//     return (
//       <div
//         key={level}
//         className={`level-card ${isUnlocked ? 'unlocked' : 'locked'}`}
//         onClick={() => isUnlocked && handleLevelSelect(level)}
//       >
//         <div className="text-2xl font-bold">Level {level}</div>
//         {isUnlocked ? <div className="stars">⭐</div> : <div>🔒</div>}
//       </div>
//     );
//   })}
// </div>

//     </div>
//   );
// };

// export default LevelSelect;

//2 nd bhi good hai but ui ke liye change kiya arna le sakte ho..
// import { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import axios from '../../api/api';
// import './LevelSelect.css';

// const LevelSelect = () => {
//   const navigate = useNavigate();
//   const { category, difficulty } = useParams();
//   const [progress, setProgress] = useState({
//     unlockedLevels: [1],
//     scores: []
//   });
//   const [loading, setLoading] = useState(true);
//   const totalLevels = 10;

//   useEffect(() => {
//     const fetchProgress = async () => {
//       try {
//         const response = await axios.get(`/questions/progress/${category}/${difficulty}`);
//         const safeData = response.data || {};
//         setProgress({
//           unlockedLevels: Array.isArray(safeData.unlockedLevels) ? safeData.unlockedLevels : [1],
//           scores: Array.isArray(safeData.scores) ? safeData.scores : []
//         });
//       } catch (error) {
//         console.error('Error fetching progress:', error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProgress();
//   }, [category, difficulty]);

//   const unlockedLevels = Array.isArray(progress.unlockedLevels) ? progress.unlockedLevels : [1];

//   const handleLevelSelect = (level) => {
//     navigate(`/aptitude/quiz/${category}/${difficulty}/${level}`);
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="level-container">
//       <h1 className="level-title">
//         Select Level - {category.charAt(0).toUpperCase() + category.slice(1)}
//       </h1>

//       <div className="progress-container">
//         <div
//           className="progress-bar"
//           style={{ width: `${(unlockedLevels.length / totalLevels) * 100}%` }}
//         ></div>
//       </div>

      
//       <div className="level-map">
//   {[...Array(totalLevels)].map((_, i) => {
//     const level = i + 1;
//     const isUnlocked = unlockedLevels.includes(level);
//     const isNext = level === Math.max(...unlockedLevels) + 1; // next upcoming level
//     const isVisible = level <= Math.max(...unlockedLevels) + 1; // show only unlocked + next

//     if (!isVisible) {
//       return (
//         <div key={level} className="level-node hidden-level">
//           <div className="level-number">?</div>
//         </div>
//       );
//     }

//     return (
//       <div
//         key={level}
//         className={`level-node ${isUnlocked ? 'unlocked' : isNext ? 'next' : 'locked'}`}
//         onClick={() => isUnlocked && handleLevelSelect(level)}
//       >
//         <div className="level-number">L{level}</div>
//         <div className="status">{isUnlocked ? '⭐' : isNext ? '🔓' : '🔒'}</div>
//       </div>
//     );
//   })}
// </div>

//     </div>
//   );
// };

// export default LevelSelect;


import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from '../../api/api';
import './LevelSelect.css';

const totalLevels = 10;

const LevelSelect = () => {
  const navigate = useNavigate();
  const { category, difficulty } = useParams();
  const [currentLevel, setCurrentLevel] = useState(1);
  const [progress, setProgress] = useState({ unlockedLevels: [1] });
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  const fetchProgress = async () => {
    try {
      const response = await axios.get(`/questions/progress/${category}/${difficulty}`);
      const safeData = response.data || {};
      const unlocked = Array.isArray(safeData.unlockedLevels)
        ? safeData.unlockedLevels
        : [1];
      setProgress({ unlockedLevels: unlocked });
      setCurrentLevel(Math.max(...unlocked));
    } catch (error) {
      console.error('Error fetching progress:', error);
    } finally {
      setLoading(false);
    }
  };
  fetchProgress();

  // ✅ Re-fetch whenever user returns after quiz
  return () => setLoading(true);
}, [category, difficulty]);


  const handleStartLevel = () => {
    navigate(`/aptitude/quiz/${category}/${difficulty}/${currentLevel}`);
  };

  if (loading) {
    return (
      <div className="loader-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="level-container">
      <h1 className="level-title">
        Level {currentLevel} - {category.charAt(0).toUpperCase() + category.slice(1)}
      </h1>

      <div className="level-showcase">
        <div key={currentLevel} className="active-level-card">
          <div className="level-badge">L{currentLevel}</div>
          <div className="level-icon">🎯</div>
          <button onClick={handleStartLevel} className="start-btn">
            Start Level
          </button>
        </div>
      </div>
      {/* Unlocked Levels Section */}
{progress.unlockedLevels.length > 1 && (
  <div className="all-levels-container">
    <h2 className="all-levels-title">Your Unlocked Levels</h2>

    {/* <div className="levels-grid">
      {progress.unlockedLevels.map((lvl) => {
        const isCurrent = lvl === currentLevel;

        return (
          <div
            key={lvl}
            className={`level-box ${isCurrent ? "current" : "unlocked"}`}
            onClick={() =>
              isCurrent
                ? navigate(`/aptitude/quiz/${category}/${difficulty}/${lvl}`)
                : navigate(`/aptitude/quiz/${category}/${difficulty}/${lvl}`)
            }
          >
            L{lvl}
          </div>
        );
      })}
    </div> */}
    <div className="levels-grid">
  {[...progress.unlockedLevels]
    .sort((a, b) => a - b)  // 🔥 Sort ascending: 1,2,3,4,5...
    .map((lvl) => {
      const isCurrent = lvl === currentLevel;

      return (
        <div
          key={lvl}
          className={`level-box ${isCurrent ? "current" : "unlocked"}`}
          onClick={() =>
            navigate(`/aptitude/quiz/${category}/${difficulty}/${lvl}`)
          }
        >
          L{lvl}
        </div>
      );
    })}
</div>

  </div>
)}

    </div>
  );
};

export default LevelSelect;
