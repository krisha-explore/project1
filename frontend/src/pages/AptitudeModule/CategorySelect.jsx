// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { CategoryCard } from '../../components/aptitude/CommonComponents';
// import "./CategorySelect.css";
// import Particles from "react-tsparticles";

// const categories = [
//   { id: 'quantitative', title: 'Quantitative', icon: '📊' },
//   { id: 'logical', title: 'Logical', icon: '🧩' },
//   { id: 'verbal', title: 'Verbal', icon: '📚' },
//   { id: 'technical', title: 'Technical', icon: '💻' },
//   { id: 'programming', title: 'Programming', icon: '👨‍💻' }
// ];

// const CategorySelect = () => {
//   const navigate = useNavigate();
//   const [error, setError] = useState(null);

//   const handleCategorySelect = (categoryId) => {
//     try {
//       navigate(`/aptitude/difficulty/${categoryId}`);
//     } catch (err) {
//       setError('Failed to navigate to difficulty selection. Please try again.');
//       console.error('Navigation error:', err);
//     }
//   };

//   if (error) {
//     return (
      
//       <div className="container mx-auto px-4 py-8">
//         <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
//           <strong className="font-bold">Error! </strong>
//           <span className="block sm:inline">{error}</span>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="category-container relative">
//     <Particles
//       id="tsparticles"
//       options={{
//         background: { color: "transparent" },
//         particles: {
//           color: { value: "#00f5ff" },
//           links: { color: "#7f5af0", distance: 120, enable: true, opacity: 0.4 },
//           move: { enable: true, speed: 1 },
//           number: { value: 50 },
//           opacity: { value: 0.3 },
//           shape: { type: "circle" },
//           size: { value: 2 },
//         },
//       }}
//     />
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
//         Select a Category
//       </h1>
      
//       {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {categories.map((category) => (
//           <CategoryCard
//             key={category.id}
//             title={category.title}
//             icon={category.icon}
//             onClick={() => handleCategorySelect(category.id)}
//           />
//         ))}
//       </div> */}
//       <div className="category-grid">
//   {categories.map((c) => (
//     <div key={c.id} className="category-card" onClick={() => handleCategorySelect(c.id)}>
//       <span>{c.icon}</span>
//       <h2>{c.title}</h2>
//     </div>
//   ))}
// </div>

//     </div>
//     </div>
//   );
// };

// export default CategorySelect;


import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CategorySelect.css';
import Particles from 'react-tsparticles';

// const categories = [
//   { id: 'quantitative', title: 'Quantitative', icon: '📊' },
//   { id: 'logical', title: 'Logical', icon: '🧩' },
//   { id: 'verbal', title: 'Verbal', icon: '📚' },
//   { id: 'technical', title: 'Technical', icon: '💻' },
//   { id: 'programming', title: 'Programming', icon: '👨‍💻' },
// ];

const categories = [
  { id: 'quantitative', title: 'Quantitative', icon: '📊' },   
  { id: 'logical', title: 'Logical', icon: '🔮' },             // mind crystal / mystery
  { id: 'verbal', title: 'Verbal', icon: '💬' },              // chat bubble / language
  { id: 'technical', title: 'Technical', icon: '🛰️' },        // satellite / tech vibe
  { id: 'programming', title: 'Programming', icon: '🤖' }     // robot / AI coder
];

const CategorySelect = () => {
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const handleCategorySelect = (categoryId) => {
    try {
      navigate(`/aptitude/difficulty/${categoryId}`);
    } catch (err) {
      setError('Failed to navigate to difficulty selection. Please try again.');
      console.error('Navigation error:', err);
    }
  };

  if (error) {
    return (
      <div className="error-box">
        <div className="error-message">
          <strong>Error! </strong> {error}
        </div>
      </div>
    );
  }

  return (
    <div className="category-container">
      {/* ✨ Particle background */}
      <Particles
        id="tsparticles"
        options={{
          background: { color: 'transparent' },
          particles: {
            color: { value: '#00f5ff' },
            links: { color: '#7f5af0', distance: 120, enable: true, opacity: 0.4 },
            move: { enable: true, speed: 1 },
            number: { value: 50 },
            opacity: { value: 0.3 },
            shape: { type: 'circle' },
            size: { value: 2 },
          },
        }}
      />

      {/* 👇 Main Content */}
      <div className="category-content">
        <h1 className="category-title">Select a Category</h1>

        <div className="category-grid">
          {categories.map((c) => (
            <div key={c.id} className="category-card" onClick={() => handleCategorySelect(c.id)}>
              <span>{c.icon}</span>
              <h2>{c.title}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySelect;
