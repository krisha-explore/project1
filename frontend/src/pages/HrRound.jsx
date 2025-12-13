// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import styles from './HrRound.module.css';

// const HrRound = () => {
//   const hrQuestions = [
//     // Personal Introduction (10 questions)
//     { id: 1, category: "Personal", question: "Tell me about yourself.", sampleAnswer: "I'm a passionate software developer with expertise in full-stack development. I have experience working with modern frameworks like React and Node.js. I'm a quick learner who enjoys solving complex problems and working in collaborative environments." },
//     { id: 2, category: "Personal", question: "What are your hobbies and interests?", sampleAnswer: "I enjoy coding personal projects, reading tech blogs, and contributing to open-source. I also like hiking and photography, which help me maintain work-life balance and fresh perspective." },
//     { id: 3, category: "Personal", question: "Describe yourself in three words.", sampleAnswer: "Adaptable, innovative, and collaborative. These qualities help me thrive in dynamic environments and work effectively with diverse teams." },
//     { id: 4, category: "Personal", question: "What makes you unique?", sampleAnswer: "My combination of technical expertise and strong communication skills sets me apart. I can translate complex technical concepts for non-technical stakeholders while delivering high-quality code." },
//     { id: 5, category: "Personal", question: "Tell me about your family background.", sampleAnswer: "I come from a supportive family that values education and hard work. They've encouraged my passion for technology and have been instrumental in my career journey." },
//     { id: 6, category: "Personal", question: "What is your greatest achievement?", sampleAnswer: "Leading a team to deliver a complex project ahead of schedule while maintaining high code quality. It taught me valuable lessons in leadership and project management." },
//     { id: 7, category: "Personal", question: "What are your short-term goals?", sampleAnswer: "To master new technologies, contribute to impactful projects, and build strong professional relationships within my team." },
//     { id: 8, category: "Personal", question: "What are your long-term goals?", sampleAnswer: "To become a technical architect or engineering manager, mentoring junior developers and driving innovation in software development." },
//     { id: 9, category: "Personal", question: "How do you handle stress?", sampleAnswer: "I prioritize tasks, break complex problems into manageable pieces, and maintain open communication with my team. Regular exercise and mindfulness also help me manage stress effectively." },
//     { id: 10, category: "Personal", question: "What do you do in your free time?", sampleAnswer: "I work on personal coding projects, read technical books, attend meetups, and enjoy outdoor activities to maintain a healthy work-life balance." },

//     // Company & Role (15 questions)
//     { id: 11, category: "Company", question: "Why do you want to join our company?", sampleAnswer: "I'm impressed by your company's innovation, culture, and growth trajectory. Your projects align with my skills and interests, and I see great potential for mutual growth." },
//     { id: 12, category: "Company", question: "What do you know about our company?", sampleAnswer: "Your company is a leader in [industry], known for innovative solutions and strong company culture. I've followed your recent projects and am excited about your direction." },
//     { id: 13, category: "Company", question: "Why should we hire you?", sampleAnswer: "I bring a unique combination of technical skills, problem-solving abilities, and teamwork experience. My track record shows consistent delivery of quality work and ability to learn quickly." },
//     { id: 14, category: "Company", question: "What can you contribute to our team?", sampleAnswer: "Strong technical skills, collaborative mindset, and fresh perspectives. I'm eager to learn from the team while sharing my knowledge and helping achieve our goals." },
//     { id: 15, category: "Company", question: "Where do you see yourself in 5 years?", sampleAnswer: "As a senior developer or tech lead, contributing to strategic decisions, mentoring juniors, and driving innovation in the company." },
//     { id: 16, category: "Company", question: "Why are you leaving your current job?", sampleAnswer: "I'm seeking new challenges and growth opportunities. While I've learned a lot in my current role, I'm ready to take on more responsibilities and work with new technologies." },
//     { id: 17, category: "Company", question: "What is your expected salary?", sampleAnswer: "I'm looking for a competitive package that reflects my skills and experience. I'm flexible and more interested in growth opportunities and company culture." },
//     { id: 18, category: "Company", question: "When can you start?", sampleAnswer: "I can start after completing my notice period, which is typically 2-4 weeks, or as per my current employer's requirements." },
//     { id: 19, category: "Company", question: "Are you willing to relocate?", sampleAnswer: "Yes, I'm open to relocation for the right opportunity. I believe it's important to be flexible for career growth." },
//     { id: 20, category: "Company", question: "Do you prefer working remotely or in office?", sampleAnswer: "I'm comfortable with both. I value the collaboration of in-office work but also appreciate the flexibility of remote work. I adapt well to either environment." },
//     { id: 21, category: "Company", question: "What attracted you to this position?", sampleAnswer: "The role perfectly aligns with my skills and career goals. I'm excited about the technologies used and the opportunity to work on impactful projects." },
//     { id: 22, category: "Company", question: "How did you hear about this position?", sampleAnswer: "I found this position through [job board/referral/company website], and after researching your company, I was immediately interested." },
//     { id: 23, category: "Company", question: "What questions do you have for us?", sampleAnswer: "I'd like to know about the team structure, development processes, opportunities for learning and growth, and the company's vision for the future." },
//     { id: 24, category: "Company", question: "Why are you interested in this role?", sampleAnswer: "This role offers the perfect blend of challenges and growth opportunities. I'm excited about the technologies and the impact I can make." },
//     { id: 25, category: "Company", question: "What do you expect from this job?", sampleAnswer: "Opportunities to learn, grow, and contribute meaningfully. I expect a collaborative environment where innovation is encouraged." },

//     // Strengths & Weaknesses (10 questions)
//     { id: 26, category: "Self-Assessment", question: "What are your strengths?", sampleAnswer: "Strong problem-solving, quick learning, effective communication, and adaptability. I excel at breaking down complex problems and working collaboratively." },
//     { id: 27, category: "Self-Assessment", question: "What are your weaknesses?", sampleAnswer: "Sometimes I focus too much on perfection, which I'm addressing by setting realistic deadlines and learning to balance quality with efficiency." },
//     { id: 28, category: "Self-Assessment", question: "How do you handle criticism?", sampleAnswer: "I view it as an opportunity to grow. I listen actively, reflect objectively, and implement constructive feedback to improve my work." },
//     { id: 29, category: "Self-Assessment", question: "What motivates you?", sampleAnswer: "Solving challenging problems, learning new technologies, and seeing my work make a real impact. I'm driven by continuous growth and achievement." },
//     { id: 30, category: "Self-Assessment", question: "How do you handle failure?", sampleAnswer: "I analyze what went wrong, learn from it, and apply those lessons moving forward. I believe failures are stepping stones to success." },
//     { id: 31, category: "Self-Assessment", question: "What is your biggest professional achievement?", sampleAnswer: "Successfully delivering a complex project that improved system performance by 40% while mentoring two junior developers." },
//     { id: 32, category: "Self-Assessment", question: "What is your biggest professional regret?", sampleAnswer: "Not speaking up earlier in a project when I spotted potential issues. I've since learned the importance of proactive communication." },
//     { id: 33, category: "Self-Assessment", question: "How do you stay updated with technology?", sampleAnswer: "I read tech blogs, take online courses, attend conferences, participate in coding communities, and work on personal projects." },
//     { id: 34, category: "Self-Assessment", question: "What's your learning style?", sampleAnswer: "I learn best through hands-on practice combined with theoretical understanding. I like to build projects while learning new concepts." },
//     { id: 35, category: "Self-Assessment", question: "How do you prioritize tasks?", sampleAnswer: "I assess urgency and importance, break down large tasks, and use tools like task lists and calendars to stay organized and focused." },

//     // Behavioral (20 questions)
//     { id: 36, category: "Behavioral", question: "Describe a challenge you faced and how you handled it.", sampleAnswer: "Faced a critical bug before release. I stayed calm, debugged systematically, collaborated with the team, and resolved it within hours." },
//     { id: 37, category: "Behavioral", question: "Tell me about a time you worked in a team.", sampleAnswer: "Led a team of 4 on a project. I facilitated communication, delegated tasks based on strengths, and we delivered successfully ahead of schedule." },
//     { id: 38, category: "Behavioral", question: "Describe a time you had a conflict with a colleague.", sampleAnswer: "Had a disagreement about technical approach. We discussed pros and cons objectively, tested both solutions, and chose the better one together." },
//     { id: 39, category: "Behavioral", question: "Tell me about a time you showed leadership.", sampleAnswer: "Stepped up when our team lead was unavailable. I coordinated the team, made key decisions, and ensured project stayed on track." },
//     { id: 40, category: "Behavioral", question: "Describe a time you met a tight deadline.", sampleAnswer: "Had 2 days for a week-long task. I prioritized features, focused on MVP, communicated transparently, and delivered successfully." },
//     { id: 41, category: "Behavioral", question: "Tell me about a time you failed.", sampleAnswer: "A feature I developed had bugs in production. I quickly fixed it, implemented better testing, and learned the importance of thorough QA." },
//     { id: 42, category: "Behavioral", question: "Describe a time you learned something new quickly.", sampleAnswer: "Needed to learn a new framework in 3 days. I used documentation, tutorials, and practice projects to get productive quickly." },
//     { id: 43, category: "Behavioral", question: "Tell me about a time you improved a process.", sampleAnswer: "Noticed repetitive manual tasks. I automated them with scripts, saving the team 5 hours weekly and reducing errors." },
//     { id: 44, category: "Behavioral", question: "Describe a time you dealt with ambiguity.", sampleAnswer: "Received vague requirements. I asked clarifying questions, created prototypes for feedback, and iterated until we had clear direction." },
//     { id: 45, category: "Behavioral", question: "Tell me about a time you helped a colleague.", sampleAnswer: "A teammate struggled with a concept. I patiently explained, shared resources, and pair-programmed until they understood." },
//     { id: 46, category: "Behavioral", question: "Describe a time you received negative feedback.", sampleAnswer: "My code review noted poor documentation. I accepted the feedback, improved my documentation practices, and now it's a strength." },
//     { id: 47, category: "Behavioral", question: "Tell me about a time you took initiative.", sampleAnswer: "Noticed a recurring bug pattern. Without being asked, I refactored the code, added tests, and prevented future issues." },
//     { id: 48, category: "Behavioral", question: "Describe a time you persuaded someone.", sampleAnswer: "Convinced team to adopt new tool. I demonstrated benefits, addressed concerns, ran pilot project, and gained buy-in." },
//     { id: 49, category: "Behavioral", question: "Tell me about a time you multitasked.", sampleAnswer: "Juggled three projects simultaneously. I prioritized tasks, communicated status clearly, and delivered all projects successfully." },
//     { id: 50, category: "Behavioral", question: "Describe a time you exceeded expectations.", sampleAnswer: "Completed assigned task early, then proactively added extra features and comprehensive documentation, delighting stakeholders." },
//     { id: 51, category: "Behavioral", question: "Tell me about a time you made a mistake.", sampleAnswer: "Deployed code without thorough testing. I immediately rolled back, fixed issues, and established better deployment procedures." },
//     { id: 52, category: "Behavioral", question: "Describe a time you handled pressure.", sampleAnswer: "Multiple urgent bugs during release. I stayed focused, prioritized issues, worked systematically, and resolved all critical items." },
//     { id: 53, category: "Behavioral", question: "Tell me about a time you disagreed with management.", sampleAnswer: "Disagreed on technical approach. I presented data-backed alternative, discussed trade-offs professionally, and we found a compromise." },
//     { id: 54, category: "Behavioral", question: "Describe a time you mentored someone.", sampleAnswer: "Mentored a junior developer for 6 months. I provided guidance, code reviews, and support, helping them grow significantly." },
//     { id: 55, category: "Behavioral", question: "Tell me about a time you adapted to change.", sampleAnswer: "Project requirements changed mid-way. I embraced flexibility, re-planned quickly, and adapted my work to new direction successfully." },

//     // Technical & Skills (15 questions)
//     { id: 56, category: "Technical", question: "What programming languages do you know?", sampleAnswer: "I'm proficient in JavaScript, Python, and Java. I also have experience with TypeScript, C++, and SQL." },
//     { id: 57, category: "Technical", question: "Describe your development process.", sampleAnswer: "I start with requirements analysis, create design documents, write clean code, test thoroughly, and iterate based on feedback." },
//     { id: 58, category: "Technical", question: "How do you ensure code quality?", sampleAnswer: "Through code reviews, automated testing, following best practices, writing documentation, and continuous refactoring." },
//     { id: 59, category: "Technical", question: "What is your experience with Agile?", sampleAnswer: "I've worked in Agile teams, participating in sprints, stand-ups, retrospectives, and iterative development." },
//     { id: 60, category: "Technical", question: "How do you debug issues?", sampleAnswer: "I reproduce the issue, check logs, use debugging tools, isolate the problem, test fixes, and document the solution." },
//     { id: 61, category: "Technical", question: "What's your experience with version control?", sampleAnswer: "Extensive experience with Git - branching, merging, pull requests, conflict resolution, and collaborative workflows." },
//     { id: 62, category: "Technical", question: "How do you optimize application performance?", sampleAnswer: "Profile code, identify bottlenecks, optimize algorithms, reduce database queries, implement caching, and monitor metrics." },
//     { id: 63, category: "Technical", question: "What databases have you worked with?", sampleAnswer: "I've used MySQL, PostgreSQL, MongoDB, and Redis. I understand both SQL and NoSQL paradigms." },
//     { id: 64, category: "Technical", question: "Describe your testing approach.", sampleAnswer: "I write unit tests, integration tests, and end-to-end tests. I believe in test-driven development when appropriate." },
//     { id: 65, category: "Technical", question: "What's your experience with cloud platforms?", sampleAnswer: "I've deployed applications on AWS and Azure, using services like EC2, S3, Lambda, and containerization." },
//     { id: 66, category: "Technical", question: "How do you handle legacy code?", sampleAnswer: "I understand it first, add tests, refactor incrementally, document changes, and improve gradually without breaking functionality." },
//     { id: 67, category: "Technical", question: "What design patterns do you use?", sampleAnswer: "Commonly use MVC, Singleton, Factory, Observer, and Strategy patterns depending on the problem at hand." },
//     { id: 68, category: "Technical", question: "How do you ensure security?", sampleAnswer: "Follow OWASP guidelines, sanitize inputs, use encryption, implement authentication/authorization, and regular security audits." },
//     { id: 69, category: "Technical", question: "What's your experience with APIs?", sampleAnswer: "I've designed and consumed RESTful and GraphQL APIs, understanding best practices for scalability and security." },
//     { id: 70, category: "Technical", question: "How do you stay current with technology?", sampleAnswer: "Read blogs, take courses, attend conferences, contribute to open-source, and experiment with new tools and frameworks." },

//     // Teamwork & Communication (15 questions)
//     { id: 71, category: "Teamwork", question: "How do you work in a team?", sampleAnswer: "I communicate openly, respect others' ideas, contribute actively, help teammates, and work towards common goals." },
//     { id: 72, category: "Teamwork", question: "Describe your ideal team environment.", sampleAnswer: "Collaborative, supportive, transparent communication, mutual respect, shared goals, and opportunities for growth." },
//     { id: 73, category: "Teamwork", question: "How do you handle disagreements?", sampleAnswer: "Listen to understand, discuss objectively with data, find common ground, and focus on what's best for the project." },
//     { id: 74, category: "Teamwork", question: "What role do you usually take in a team?", sampleAnswer: "I'm flexible - can lead when needed or support others. I focus on where I can add most value to team success." },
//     { id: 75, category: "Teamwork", question: "How do you communicate technical concepts to non-technical people?", sampleAnswer: "I use analogies, avoid jargon, focus on business impact, use visuals, and ensure understanding through questions." },
//     { id: 76, category: "Teamwork", question: "How do you give feedback?", sampleAnswer: "I'm specific, constructive, timely, and focus on behavior not person. I balance criticism with positive recognition." },
//     { id: 77, category: "Teamwork", question: "How do you receive feedback?", sampleAnswer: "I listen without defensiveness, ask clarifying questions, thank the person, and implement suggestions for improvement." },
//     { id: 78, category: "Teamwork", question: "How do you handle a difficult team member?", sampleAnswer: "I try to understand their perspective, communicate concerns privately and professionally, and escalate if needed." },
//     { id: 79, category: "Teamwork", question: "What's your communication style?", sampleAnswer: "Clear, concise, and respectful. I adapt my style to the audience and prefer open, transparent communication." },
//     { id: 80, category: "Teamwork", question: "How do you build relationships with colleagues?", sampleAnswer: "Through genuine interest, reliable work, helping others, participating in team activities, and maintaining professionalism." },
//     { id: 81, category: "Teamwork", question: "How do you handle remote work?", sampleAnswer: "I maintain regular communication, use collaboration tools effectively, set clear goals, and stay disciplined with schedule." },
//     { id: 82, category: "Teamwork", question: "Describe your collaboration style.", sampleAnswer: "I'm proactive, share knowledge freely, seek input from others, and work to ensure everyone's voice is heard." },
//     { id: 83, category: "Teamwork", question: "How do you resolve conflicts?", sampleAnswer: "Address issues early, listen to all sides, focus on facts, find win-win solutions, and maintain professional relationships." },
//     { id: 84, category: "Teamwork", question: "How do you motivate team members?", sampleAnswer: "Recognize their contributions, provide support, share vision, celebrate wins, and lead by example with enthusiasm." },
//     { id: 85, category: "Teamwork", question: "What makes a good team player?", sampleAnswer: "Reliability, good communication, willingness to help, respect for others, accountability, and commitment to team goals." },

//     // Problem-Solving & Innovation (10 questions)
//     { id: 86, category: "Problem-Solving", question: "How do you approach problem-solving?", sampleAnswer: "I define the problem clearly, gather information, brainstorm solutions, evaluate options, implement, and review results." },
//     { id: 87, category: "Problem-Solving", question: "Describe a creative solution you implemented.", sampleAnswer: "Automated a manual process using scripts and APIs, saving significant time and reducing errors dramatically." },
//     { id: 88, category: "Problem-Solving", question: "How do you handle uncertainty?", sampleAnswer: "I gather available information, make reasonable assumptions, create contingency plans, and adapt as more information emerges." },
//     { id: 89, category: "Problem-Solving", question: "What's your approach to innovation?", sampleAnswer: "I stay curious, experiment with new ideas, learn from failures, and continuously look for ways to improve processes." },
//     { id: 90, category: "Problem-Solving", question: "How do you make decisions?", sampleAnswer: "I gather data, analyze options, consider stakeholders, weigh risks and benefits, and make timely informed decisions." },
//     { id: 91, category: "Problem-Solving", question: "Describe a time you thought outside the box.", sampleAnswer: "Faced with performance issue, I used an unconventional caching strategy that improved response time by 60%." },
//     { id: 92, category: "Problem-Solving", question: "How do you handle complex problems?", sampleAnswer: "Break them into smaller parts, tackle each systematically, collaborate with experts, and iterate towards solution." },
//     { id: 93, category: "Problem-Solving", question: "What's your approach to learning new technologies?", sampleAnswer: "Start with documentation, build small projects, learn best practices, join communities, and apply in real projects." },
//     { id: 94, category: "Problem-Solving", question: "How do you balance speed and quality?", sampleAnswer: "I prioritize based on requirements, use MVP approach when needed, maintain code standards, and plan for technical debt." },
//     { id: 95, category: "Problem-Solving", question: "Describe your analytical skills.", sampleAnswer: "I can break down complex problems, identify patterns, use data to drive decisions, and think critically about solutions." },

//     // Closing Questions (5 questions)
//     { id: 96, category: "Closing", question: "Why should we select you over other candidates?", sampleAnswer: "My unique combination of skills, experience, passion, and cultural fit makes me the ideal candidate who can contribute immediately and grow with the company." },
//     { id: 97, category: "Closing", question: "What are your salary expectations?", sampleAnswer: "I'm looking for competitive compensation aligned with my experience and market rates. I'm flexible and value overall package including growth opportunities." },
//     { id: 98, category: "Closing", question: "Do you have any questions for us?", sampleAnswer: "Yes, I'd like to know about team dynamics, growth opportunities, tech stack evolution, and company's vision for the next few years." },
//     { id: 99, category: "Closing", question: "Are you interviewing with other companies?", sampleAnswer: "I'm exploring opportunities that align with my career goals, but I'm particularly interested in this role due to [specific reasons]." },
//     { id: 100, category: "Closing", question: "Is there anything else you'd like us to know?", sampleAnswer: "I'm genuinely excited about this opportunity and confident I can contribute significantly to your team. I'm eager to start and make an impact." }
//   ];

//   const [answers, setAnswers] = useState({});
//   const [showSample, setShowSample] = useState({});
//   const [answeredCount, setAnsweredCount] = useState(0);
//   const [showAccuracy, setShowAccuracy] = useState(false);
//   const [accuracyScore, setAccuracyScore] = useState(0);
//   const [filterCategory, setFilterCategory] = useState('All');
//   const [aiFeedback, setAiFeedback] = useState(null);
//   const [loadingAi, setLoadingAi] = useState(false);
//   const [errorAi, setErrorAi] = useState(null);
//   const [aiFeedbacks, setAiFeedbacks] = useState({});
//   const [loadingFeedbackId, setLoadingFeedbackId] = useState(null);

//   // Load saved answers from localStorage
//   useEffect(() => {
//     const savedAnswers = localStorage.getItem('hrAnswers');
//     if (savedAnswers) {
//       const parsed = JSON.parse(savedAnswers);
//       setAnswers(parsed);
//       setAnsweredCount(Object.keys(parsed).filter(key => parsed[key].trim()).length);
//     }
//   }, []);

//   // Save answers to localStorage whenever they change
//   useEffect(() => {
//     if (Object.keys(answers).length > 0) {
//       localStorage.setItem('hrAnswers', JSON.stringify(answers));
//       setAnsweredCount(Object.keys(answers).filter(key => answers[key].trim()).length);
//     }
//   }, [answers]);

//   const handleAnswerChange = (id, value) => {
//     setAnswers(prev => ({
//       ...prev,
//       [id]: value
//     }));
//   };

//   const getSingleAiFeedback = async (q) => {
//     const userAnswer = answers[q.id];
//     if (!userAnswer || userAnswer.trim().split(/\s+/).length < 20) {
//       alert('Please write at least 20 words before requesting AI feedback.');
//       return;
//     }

//     setLoadingFeedbackId(q.id);
//     try {
//       const res = await axios.post('/ai/hr-single-feedback', {
//         question: q.question,
//         userAnswer: userAnswer,
//         sampleAnswer: q.sampleAnswer,
//         category: q.category
//       });
//       setAiFeedbacks(prev => ({ ...prev, [q.id]: res.data }));
//     } catch (err) {
//       console.error('AI Single Feedback Error:', err);
//       setAiFeedbacks(prev => ({ ...prev, [q.id]: { error: err.message || 'Failed to get feedback' } }));
//     } finally {
//       setLoadingFeedbackId(null);
//     }
//   };

//   const toggleSample = (id) => {
//     setShowSample(prev => ({
//       ...prev,
//       [id]: !prev[id]
//     }));
//   };

//   const calculateAccuracy = () => {
//     let totalScore = 0;
//     let answeredQuestions = 0;

//     hrQuestions.forEach(q => {
//       const userAnswer = answers[q.id];
//       if (userAnswer && userAnswer.trim().length > 20) { // Minimum 20 characters
//         answeredQuestions++;
//         const sampleWords = q.sampleAnswer.toLowerCase().split(/\s+/);
//         const userWords = userAnswer.toLowerCase().split(/\s+/);
        
//         // Calculate keyword match percentage
//         const commonWords = sampleWords.filter(word => 
//           word.length > 3 && userWords.includes(word)
//         );
//         const matchPercentage = (commonWords.length / Math.max(sampleWords.length, 10)) * 100;
//         totalScore += Math.min(matchPercentage, 100);
//       }
//     });

//     const accuracy = answeredQuestions > 0 ? Math.round(totalScore / answeredQuestions) : 0;
//     setAccuracyScore(accuracy);
//     setShowAccuracy(true);
//   };

//   const clearAllAnswers = () => {
//     if (confirm('Are you sure you want to clear all answers?')) {
//       setAnswers({});
//       localStorage.removeItem('hrAnswers');
//       setAnsweredCount(0);
//       setShowAccuracy(false);
//     }
//   };

//   const categories = ['All', ...new Set(hrQuestions.map(q => q.category))];
//   const filteredQuestions = filterCategory === 'All' 
//     ? hrQuestions 
//     : hrQuestions.filter(q => q.category === filterCategory);

//   const getAccuracyFeedback = () => {
//     if (accuracyScore >= 70) return { emoji: '🏆', message: 'Excellent!', color: 'green' };
//     if (accuracyScore >= 50) return { emoji: '👍', message: 'Good effort!', color: 'blue' };
//     return { emoji: '💪', message: 'Keep practicing!', color: 'orange' };
//   };

//   const feedback = getAccuracyFeedback();

//   const requestAiFeedback = async () => {
//     try {
//       setLoadingAi(true);
//       setErrorAi(null);
      
//       const response = await axios.post('/ai/hr-feedback', {
//         answers,
//         questions: hrQuestions.map(q => ({
//           id: q.id,
//           question: q.question,
//           sampleAnswer: q.sampleAnswer,
//           category: q.category
//         }))
//       });

//       setAiFeedback(response.data);
//     } catch (error) {
//       console.error('AI Feedback Error:', error);
//       setErrorAi(error.message || 'Failed to get AI feedback');
//     } finally {
//       setLoadingAi(false);
//     }
//   };

//   return (
//     // <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 py-8">
//     //   <div className="container mx-auto px-4 max-w-7xl">
//      <div className="min-h-screen bg-gradient-to-b from-[#0F172A] via-[#1E1B4B] to-[#2A1759] text-white py-10 px-4">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         {/* <div className="text-center mb-8">
//           <div className="inline-block bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-4 rounded-2xl shadow-lg mb-4">
//             <h1 className="text-4xl font-bold flex items-center justify-center gap-3">
//               🗣️ HR Round Practice
//             </h1>
//           </div>
//           <p className="text-gray-700 text-lg">
//             Master your interview skills with 100 comprehensive HR questions
//           </p>
//         </div> */}
//          <div className="text-center mb-10">
//           <h1 className="text-4xl font-extrabold mb-3 bg-gradient-to-r from-purple-400 via-pink-400 to-violet-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(216,180,254,0.4)]">
//             🗣️ HR Round Practice
//           </h1>
//           <p className="text-gray-300 text-lg">
//             Master your interview skills with 100 comprehensive HR questions.
//           </p>
//         </div>

//         {/* Stats & Controls */}
//         {/* <div className="bg-white rounded-xl shadow-md p-6 mb-8">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
//             <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
//               <div className="text-3xl font-bold text-blue-600">{answeredCount}</div>
//               <div className="text-sm text-gray-600">Answered</div>
//             </div>
//             <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
//               <div className="text-3xl font-bold text-purple-600">{hrQuestions.length}</div>
//               <div className="text-sm text-gray-600">Total Questions</div>
//             </div>
//             <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
//               <div className="text-3xl font-bold text-green-600">{Math.round((answeredCount / hrQuestions.length) * 100)}%</div>
//               <div className="text-sm text-gray-600">Progress</div>
//             </div>
//             <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
//               <div className="text-3xl font-bold text-orange-600">{categories.length - 1}</div>
//               <div className="text-sm text-gray-600">Categories</div>
//             </div>
//           </div> */}
//            <div className="bg-[#1E1B4B]/60 backdrop-blur-lg border border-purple-600/40 rounded-2xl p-8 shadow-[0_0_30px_rgba(168,85,247,0.2)] mb-10">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
//             <div className="rounded-xl p-4 text-center bg-[#2A2759]/60 border border-blue-500/40">
//               <div className="text-3xl font-bold text-blue-300">{answeredCount}</div>
//               <div className="text-sm text-gray-300">Answered</div>
//             </div>
//             <div className="rounded-xl p-4 text-center bg-[#2A2759]/60 border border-purple-500/40">
//               <div className="text-3xl font-bold text-purple-300">{hrQuestions.length}</div>
//               <div className="text-sm text-gray-300">Total Questions</div>
//             </div>
//             <div className="rounded-xl p-4 text-center bg-[#2A2759]/60 border border-green-500/40">
//               <div className="text-3xl font-bold text-green-300">{Math.round((answeredCount / hrQuestions.length) * 100)}%</div>
//               <div className="text-sm text-gray-300">Progress</div>
//             </div>
//             <div className="rounded-xl p-4 text-center bg-[#2A2759]/60 border border-pink-500/40">
//               <div className="text-3xl font-bold text-pink-300">{categories.length - 1}</div>
//               <div className="text-sm text-gray-300">Categories</div>
//             </div>
//           </div>


//           {/* <div className="flex flex-wrap gap-3 items-center justify-between">
//             <div className="flex gap-2 flex-wrap">
//               {categories.map(cat => (
//                 <button
//                   key={cat}
//                   onClick={() => setFilterCategory(cat)}
//                   className={`px-4 py-2 rounded-lg font-semibold transition-all ${
//                     filterCategory === cat
//                       ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
//                       : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                   }`}
//                 >
//                   {cat}
//                 </button>
//               ))} */}

//                <div className="flex flex-wrap justify-between gap-3">
//             <div className="flex flex-wrap gap-2">
//               {categories.map(cat => (
//                 <button
//                   key={cat}
//                   onClick={() => setFilterCategory(cat)}
//                   className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
//                     filterCategory === cat
//                       ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-[0_0_15px_rgba(216,180,254,0.4)]'
//                       : 'bg-[#2A2759]/60 text-gray-300 hover:bg-[#3B326A]/80'
//                   }`}
//                 >
//                   {cat}
//                 </button>
//               ))}
//             </div>
//             {/* <div className="flex gap-2">
//               <button
//                 onClick={calculateAccuracy}
//                 disabled={answeredCount === 0}
//                 className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-green-600 hover:to-teal-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 📊 Check Accuracy
//               </button>
//               <button
//                 onClick={clearAllAnswers}
//                 className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-red-600 hover:to-pink-700 transition-all"
//               >
//                 🗑️ Clear All
//               </button>
//               <button
//                 onClick={requestAiFeedback}
//                 disabled={loadingAi || answeredCount === 0}
//                 className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 {loadingAi ? "🤖 Analyzing..." : "🤖 Get AI Feedback"}
//               </button>
//             </div>
//           </div>
//         </div>


//         {showAccuracy && (
//           <div className={`bg-white rounded-xl shadow-lg p-6 mb-8 ${styles.fadeIn}`}>
//             <div className={`bg-gradient-to-r ${
//               feedback.color === 'green' ? 'from-green-50 to-emerald-50 border-green-200' :
//               feedback.color === 'blue' ? 'from-blue-50 to-cyan-50 border-blue-200' :
//               'from-orange-50 to-yellow-50 border-orange-200'
//             } border rounded-lg p-6`}>
//               <div className="flex items-center gap-4">
//                 <span className="text-6xl">{feedback.emoji}</span>
//                 <div className="flex-1">
//                   <h3 className="text-2xl font-bold text-gray-800 mb-2">
//                     {feedback.message}
//                   </h3>
//                   <p className="text-lg text-gray-700 mb-2">
//                     Your Accuracy Score: <span className="font-bold text-2xl">{accuracyScore}%</span>
//                   </p>
//                   <p className="text-gray-600">
//                     You answered {answeredCount} out of {hrQuestions.length} questions.
//                     {accuracyScore >= 70 && " Outstanding preparation! You're ready for interviews!"}
//                     {accuracyScore >= 50 && accuracyScore < 70 && " Good progress! Practice more to improve."}
//                     {accuracyScore < 50 && " Keep practicing and reviewing sample answers."}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

    
//         {errorAi && (
//           <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-8 text-red-600">
//             {errorAi}
//           </div>
//         )}

//         {aiFeedback?.items && (
//           <div className="bg-white p-6 rounded-xl shadow-md mb-8">
//             <h3 className="text-2xl font-bold mb-3 text-gray-800 flex items-center gap-2">
//               <span>🤖 AI Feedback Summary</span>
//             </h3>
            
         
//             <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 mb-6">
//               <div className="text-xl font-semibold mb-2">
//                 Overall Score: {aiFeedback.summary.overallScore}%
//               </div>
//               <div className="text-gray-600">
//                 Areas for Improvement: {aiFeedback.summary.weakCategories.join(', ')}
//               </div>
//             </div>

   
//             <div className="space-y-6">
//               {aiFeedback.items.map(item => (
//                 <div key={item.id} className="border-t pt-4">
//                   <div className="flex items-center gap-2 mb-2">
//                     <span className="font-bold text-lg">Question {item.id}</span>
//                     <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm">
//                       Score: {item.score}%
//                     </span>
//                   </div>
//                   <div className="space-y-2 text-gray-700">
//                     <p><strong>Feedback:</strong> {item.feedback}</p>
//                     <p><strong>Improved Answer:</strong> {item.improvedAnswer}</p>
//                     <p className="text-sm text-gray-600"><strong>💡 Tip:</strong> {item.tip}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {aiFeedback?.raw && (
//           <div className="bg-gray-50 p-4 rounded-xl mb-8">
//             <pre className="whitespace-pre-wrap text-sm text-gray-700">
//               {aiFeedback.raw}
//             </pre>
//           </div>
//         )}

   
//         <div className="bg-white rounded-xl shadow-md p-6 mb-8 border-l-4 border-blue-500">
//           <h2 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
//             💡 How to Use
//           </h2>
//           <ul className="text-gray-600 space-y-2 list-disc list-inside">
//             <li>Write detailed answers (minimum 20 words) for better accuracy</li>
//             <li>Click "View Sample Answer 💡" for guidance and inspiration</li>
//             <li>Your answers are automatically saved - you can resume anytime</li>
//             <li>Use filters to practice specific categories</li>
//             <li>Click "Check Accuracy" to measure how well you're prepared</li>
//             <li>Click "🤖 Get AI Review" under any question to get instant, personalized feedback with score, tips, and improved answers from the AI interviewer  </li>
//             <li>Practice regularly to improve your interview skills</li>
//           </ul>
//         </div>

//         <div className="space-y-6">
//           {filteredQuestions.map((item, index) => (
//             <div
//               key={item.id}
//               className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
//             >
             
//               <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-4">
//                 <div className="flex items-center justify-between">
//                   <h3 className="text-lg font-semibold flex items-center gap-3">
//                     <span className="text-2xl">💬</span>
//                     <span>Question {item.id}</span>
//                   </h3>
//                   <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">
//                     {item.category}
//                   </span>
//                 </div>
//               </div>

           
//               <div className="p-6 space-y-4">
//                 <p className="text-lg text-gray-800 font-medium">
//                   {item.question}
//                 </p>

//                 <div>
//                   <div className="flex items-center justify-between mb-2">
//                     <label className="block text-sm font-semibold text-gray-700">
//                       Your Answer:
//                     </label>
//                     {answers[item.id] && (
//                       <span className="text-sm text-gray-500">
//                         {answers[item.id].split(/\s+/).length} words
//                       </span>
//                     )}
//                   </div>
//                   <textarea
//                     value={answers[item.id] || ''}
//                     onChange={(e) => handleAnswerChange(item.id, e.target.value)}
//                     placeholder="Type your answer here... (minimum 20 words recommended)"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[120px] text-gray-700"
//                   />
//                 </div>

//                 <button
//                   onClick={() => toggleSample(item.id)}
//                   className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors duration-200"
//                 >
//                   <span className="text-xl">💡</span>
//                   <span>
//                     {showSample[item.id] ? 'Hide Sample Answer' : 'View Sample Answer'}
//                   </span>
//                 </button>

            
//                 {showSample[item.id] && (
//                   <div className={`bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-4 ${styles.fadeIn}`}>
//                     <div className="flex items-start gap-2">
//                       <span className="text-2xl">✨</span>
//                       <div>
//                         <h4 className="font-semibold text-gray-800 mb-2">
//                           Sample Answer:
//                         </h4>
//                         <p className="text-gray-700 leading-relaxed">
//                           {item.sampleAnswer}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </div>

//                 <div className="p-6 border-t">
//                   <button
//                     onClick={() => getSingleAiFeedback(item)}
//                     disabled={loadingFeedbackId === item.id}
//                     className="mt-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 py-2 rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//                   >
//                     {loadingFeedbackId === item.id ? '🤖 Analyzing...' : '🤖 Get AI Review'}
//                   </button>

             
//                   {aiFeedbacks[item.id] && (
//                     <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4 mt-3">
//                       {aiFeedbacks[item.id].error ? (
//                         <div className="text-red-600">{aiFeedbacks[item.id].error}</div>
//                       ) : aiFeedbacks[item.id].raw ? (
//                         <pre className="whitespace-pre-wrap text-sm text-gray-700">{aiFeedbacks[item.id].raw}</pre>
//                       ) : (
//                         <>
//                           <h4 className="font-bold text-gray-800 mb-2">AI Feedback:</h4>
//                           <p><b>Score:</b> {aiFeedbacks[item.id].score}</p>
//                           <p><b>Feedback:</b> {aiFeedbacks[item.id].feedback}</p>
//                           <p><b>Improved Answer:</b> {aiFeedbacks[item.id].improvedAnswer}</p>
//                           <p className="text-sm text-gray-600"><b>Tip:</b> {aiFeedbacks[item.id].tip}</p>
//                         </>
//                       )}
//                     </div>
//                   )}
//                 </div>
//             </div>
//           ))}
//         </div> */}


//         {/* Controls Section */}
// <div className="flex gap-3 flex-wrap justify-center">
//   <button
//     onClick={calculateAccuracy}
//     disabled={answeredCount === 0}
//     className="px-6 py-2 rounded-lg font-semibold text-white 
//     bg-gradient-to-r from-green-400 to-emerald-500 
//     shadow-[0_0_15px_rgba(16,185,129,0.4)] 
//     hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] 
//     hover:scale-105 active:scale-95 transition-all 
//     disabled:opacity-50 disabled:cursor-not-allowed"
//   >
//     📊 Check Accuracy
//   </button>

//   <button
//     onClick={clearAllAnswers}
//     className="px-6 py-2 rounded-lg font-semibold text-white 
//     bg-gradient-to-r from-rose-500 to-pink-600 
//     shadow-[0_0_15px_rgba(236,72,153,0.4)] 
//     hover:shadow-[0_0_25px_rgba(236,72,153,0.6)] 
//     hover:scale-105 active:scale-95 transition-all"
//   >
//     🗑️ Clear All
//   </button>

//   <button
//     onClick={requestAiFeedback}
//     disabled={loadingAi || answeredCount === 0}
//     className="px-6 py-2 rounded-lg font-semibold text-white 
//     bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 
//     shadow-[0_0_20px_rgba(168,85,247,0.4)] 
//     hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] 
//     hover:scale-105 active:scale-95 transition-all 
//     disabled:opacity-50 disabled:cursor-not-allowed"
//   >
//     {loadingAi ? "🤖 Analyzing..." : "🤖 Get AI Feedback"}
//   </button>
// </div>

// {/* Accuracy Result */}
// {showAccuracy && (
//   <div className={`rounded-2xl border border-purple-600/30 
//   bg-[#1C1A34]/80 backdrop-blur-xl shadow-[0_0_25px_rgba(139,92,246,0.3)] 
//   p-6 mt-8 ${styles.fadeIn}`}>
//     <div className="flex items-center gap-4">
//       <span className="text-6xl">{feedback.emoji}</span>
//       <div className="flex-1">
//         <h3 className="text-2xl font-bold text-purple-300 mb-2">
//           {feedback.message}
//         </h3>
//         <p className="text-lg text-gray-300 mb-2">
//           Your Accuracy Score:{" "}
//           <span className="font-bold text-2xl text-pink-400">
//             {accuracyScore}%
//           </span>
//         </p>
//         <p className="text-gray-400">
//           You answered {answeredCount} out of {hrQuestions.length} questions.{" "}
//           {accuracyScore >= 70 && "🌟 Outstanding preparation! You're ready for interviews!"}
//           {accuracyScore >= 50 && accuracyScore < 70 && "💪 Good progress! Practice more to improve."}
//           {accuracyScore < 50 && "🧠 Keep practicing and reviewing sample answers."}
//         </p>
//       </div>
//     </div>
//   </div>
// )}

// {/* AI Feedback Section */}
// {errorAi && (
//   <div className="bg-rose-900/40 border border-rose-500/40 rounded-xl p-4 mb-8 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.3)]">
//     {errorAi}
//   </div>
// )}

// {aiFeedback?.items && (
//   <div className="bg-[#1E1B4B]/80 border border-purple-700/40 rounded-2xl shadow-[0_0_25px_rgba(168,85,247,0.3)] p-6 mb-10">
//     <h3 className="text-2xl font-bold mb-4 text-purple-300 flex items-center gap-2">
//       🤖 AI Feedback Summary
//     </h3>

//     {/* Overall Summary */}
//     <div className="bg-gradient-to-r from-[#2A1759]/80 to-[#3B1D71]/80 rounded-xl p-4 mb-6 border border-purple-600/30">
//       <div className="text-xl font-semibold mb-1 text-pink-300">
//         Overall Score: {aiFeedback.summary.overallScore}%
//       </div>
//       <div className="text-gray-300">
//         Areas for Improvement:{" "}
//         <span className="text-purple-300">
//           {aiFeedback.summary.weakCategories.join(", ")}
//         </span>
//       </div>
//     </div>

//     {/* Individual Feedback Items */}
//     <div className="space-y-6">
//       {aiFeedback.items.map(item => (
//         <div key={item.id} className="border-t border-purple-600/30 pt-4">
//           <div className="flex items-center gap-2 mb-2">
//             <span className="font-bold text-lg text-purple-300">
//               Question {item.id}
//             </span>
//             <span className="bg-gradient-to-r from-purple-700/60 to-pink-600/60 text-white px-2 py-1 rounded text-sm shadow-[0_0_10px_rgba(216,180,254,0.3)]">
//               Score: {item.score}%
//             </span>
//           </div>
//           <div className="space-y-2 text-gray-300">
//             <p><strong className="text-pink-400">Feedback:</strong> {item.feedback}</p>
//             <p><strong className="text-indigo-300">Improved Answer:</strong> {item.improvedAnswer}</p>
//             <p className="text-sm text-gray-400">
//               <strong>💡 Tip:</strong> {item.tip}
//             </p>
//           </div>
//         </div>
//       ))}
//     </div>
//   </div>
// )}

// {/* Instructions */}
// <div className="bg-[#1C1A34]/80 border-l-4 border-pink-500/60 rounded-2xl shadow-[0_0_25px_rgba(236,72,153,0.3)] p-6 mb-10">
//   <h2 className="text-xl font-semibold text-purple-300 mb-3 flex items-center gap-2">
//     💡 How to Use
//   </h2>
//   <ul className="text-gray-300 space-y-2 list-disc list-inside">
//     <li>Write detailed answers (minimum 20 words) for better accuracy</li>
//     <li>Click <b className="text-pink-400">"View Sample Answer 💡"</b> for guidance and inspiration</li>
//     <li>Your answers are automatically saved - you can resume anytime</li>
//     <li>Use filters to practice specific categories</li>
//     <li>Click <b className="text-green-400">"Check Accuracy"</b> to measure how well you're prepared</li>
//     <li>Click <b className="text-purple-400">"🤖 Get AI Review"</b> under any question for personalized feedback</li>
//     <li>Practice regularly to improve your interview skills</li>
//   </ul>
// </div>

// {/* Questions Section (Dark Glassy Look) */}
// <div className="space-y-6">
//   {filteredQuestions.map((item) => (
//     <div key={item.id} className="bg-[#1C1A34]/90 border border-purple-700/30 rounded-2xl shadow-[0_0_20px_rgba(127,90,240,0.3)] hover:shadow-[0_0_35px_rgba(168,85,247,0.4)] transition-all duration-300 overflow-hidden">
//       {/* Question Header */}
//       <div className="bg-gradient-to-r from-purple-600/60 to-pink-600/60 text-white px-6 py-4 flex justify-between items-center">
//         <h3 className="text-lg font-semibold flex items-center gap-3">
//           <span className="text-2xl">💬</span>
//           <span>Question {item.id}</span>
//         </h3>
//         <span className="bg-white/20 px-3 py-1 rounded-full text-sm">{item.category}</span>
//       </div>

//       {/* Question Content */}
//       <div className="p-6 space-y-4">
//         <p className="text-lg text-purple-100 font-medium">{item.question}</p>

//         <textarea
//           value={answers[item.id] || ""}
//           onChange={(e) => handleAnswerChange(item.id, e.target.value)}
//           placeholder="Type your answer here..."
//           className="w-full bg-[#2A2750]/70 border border-purple-700/40 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400 min-h-[120px]"
//         />

//         <button
//           onClick={() => toggleSample(item.id)}
//           className="flex items-center gap-2 text-pink-400 hover:text-purple-300 font-semibold transition-all"
//         >
//           <span className="text-xl">💡</span>
//           {showSample[item.id] ? "Hide Sample Answer" : "View Sample Answer"}
//         </button>

//         {showSample[item.id] && (
//           <div className={`mt-3 bg-[#2A2759]/60 border border-yellow-500/40 rounded-xl p-4 text-gray-200 shadow-[0_0_15px_rgba(250,204,21,0.2)] ${styles.fadeIn}`}>
//             <div className="flex items-start gap-2">
//               <span className="text-2xl">✨</span>
//               <div>
//                 <h4 className="font-semibold text-yellow-300 mb-2">Sample Answer:</h4>
//                 <p className="text-gray-200 leading-relaxed">{item.sampleAnswer}</p>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Per-question AI Review */}
//       <div className="p-6 border-t border-purple-800/40">
//         <button
//           onClick={() => getSingleAiFeedback(item)}
//           disabled={loadingFeedbackId === item.id}
//           className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 py-2 rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
//         >
//           {loadingFeedbackId === item.id ? "🤖 Analyzing..." : "🤖 Get AI Review"}
//         </button>

//         {aiFeedbacks[item.id] && (
//           <div className="bg-[#243146]/70 border border-green-500/40 rounded-lg p-4 mt-3 shadow-[0_0_20px_rgba(34,197,94,0.2)]">
//             {aiFeedbacks[item.id].error ? (
//               <div className="text-red-400">{aiFeedbacks[item.id].error}</div>
//             ) : (
//               <>
//                 <h4 className="font-bold text-green-300 mb-2">AI Feedback:</h4>
//                 <p><b>Score:</b> {aiFeedbacks[item.id].score}</p>
//                 <p><b>Feedback:</b> {aiFeedbacks[item.id].feedback}</p>
//                 <p><b>Improved Answer:</b> {aiFeedbacks[item.id].improvedAnswer}</p>
//                 <p className="text-sm text-gray-300"><b>💡 Tip:</b> {aiFeedbacks[item.id].tip}</p>
//               </>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   ))}
// </div>


      
//         <div className="mt-8 text-center bg-white rounded-xl shadow-md p-6">
//           <h3 className="text-xl font-semibold text-gray-800 mb-2">
//             🎯 You've Got This!
//           </h3>
//           <p className="text-gray-600">
//             {answeredCount === 0 && "Start practicing to ace your HR interviews!"}
//             {answeredCount > 0 && answeredCount < 50 && "Great start! Keep going to complete all questions."}
//             {answeredCount >= 50 && answeredCount < 100 && "Excellent progress! You're more than halfway there!"}
//             {answeredCount === 100 && "Amazing! You've completed all questions! 🎉"}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HrRound;




import { useState, useEffect } from "react";
import axios from "axios";
import styles from "./HrRound.module.css";
import toast from "react-hot-toast";

const HrRound = () => {
  // --- Questions Data (100 total) ---
  const hrQuestions = [
    // Personal Introduction (10 questions)
    { id: 1, category: "Personal", question: "Tell me about yourself.", sampleAnswer: "I'm a passionate software developer with expertise in full-stack development. I have experience working with modern frameworks like React and Node.js. I'm a quick learner who enjoys solving complex problems and working in collaborative environments." },
    { id: 2, category: "Personal", question: "What are your hobbies and interests?", sampleAnswer: "I enjoy coding personal projects, reading tech blogs, and contributing to open-source. I also like hiking and photography, which help me maintain work-life balance and fresh perspective." },
    { id: 3, category: "Personal", question: "Describe yourself in three words.", sampleAnswer: "Adaptable, innovative, and collaborative. These qualities help me thrive in dynamic environments and work effectively with diverse teams." },
    { id: 4, category: "Personal", question: "What makes you unique?", sampleAnswer: "My combination of technical expertise and strong communication skills sets me apart. I can translate complex technical concepts for non-technical stakeholders while delivering high-quality code." },
    { id: 5, category: "Personal", question: "Tell me about your family background.", sampleAnswer: "I come from a supportive family that values education and hard work. They've encouraged my passion for technology and have been instrumental in my career journey." },
    { id: 6, category: "Personal", question: "What is your greatest achievement?", sampleAnswer: "Leading a team to deliver a complex project ahead of schedule while maintaining high code quality. It taught me valuable lessons in leadership and project management." },
    { id: 7, category: "Personal", question: "What are your short-term goals?", sampleAnswer: "To master new technologies, contribute to impactful projects, and build strong professional relationships within my team." },
    { id: 8, category: "Personal", question: "What are your long-term goals?", sampleAnswer: "To become a technical architect or engineering manager, mentoring junior developers and driving innovation in software development." },
    { id: 9, category: "Personal", question: "How do you handle stress?", sampleAnswer: "I prioritize tasks, break complex problems into manageable pieces, and maintain open communication with my team. Regular exercise and mindfulness also help me manage stress effectively." },
    { id: 10, category: "Personal", question: "What do you do in your free time?", sampleAnswer: "I work on personal coding projects, read technical books, attend meetups, and enjoy outdoor activities to maintain a healthy work-life balance." },

    // Company & Role (15 questions)
    { id: 11, category: "Company", question: "Why do you want to join our company?", sampleAnswer: "I'm impressed by your company's innovation, culture, and growth trajectory. Your projects align with my skills and interests, and I see great potential for mutual growth." },
    { id: 12, category: "Company", question: "What do you know about our company?", sampleAnswer: "Your company is a leader in [industry], known for innovative solutions and strong company culture. I've followed your recent projects and am excited about your direction." },
    { id: 13, category: "Company", question: "Why should we hire you?", sampleAnswer: "I bring a unique combination of technical skills, problem-solving abilities, and teamwork experience. My track record shows consistent delivery of quality work and ability to learn quickly." },
    { id: 14, category: "Company", question: "What can you contribute to our team?", sampleAnswer: "Strong technical skills, collaborative mindset, and fresh perspectives. I'm eager to learn from the team while sharing my knowledge and helping achieve our goals." },
    { id: 15, category: "Company", question: "Where do you see yourself in 5 years?", sampleAnswer: "As a senior developer or tech lead, contributing to strategic decisions, mentoring juniors, and driving innovation in the company." },
    { id: 16, category: "Company", question: "Why are you leaving your current job?", sampleAnswer: "I'm seeking new challenges and growth opportunities. While I've learned a lot in my current role, I'm ready to take on more responsibilities and work with new technologies." },
    { id: 17, category: "Company", question: "What is your expected salary?", sampleAnswer: "I'm looking for a competitive package that reflects my skills and experience. I'm flexible and more interested in growth opportunities and company culture." },
    { id: 18, category: "Company", question: "When can you start?", sampleAnswer: "I can start after completing my notice period, which is typically 2-4 weeks, or as per my current employer's requirements." },
    { id: 19, category: "Company", question: "Are you willing to relocate?", sampleAnswer: "Yes, I'm open to relocation for the right opportunity. I believe it's important to be flexible for career growth." },
    { id: 20, category: "Company", question: "Do you prefer working remotely or in office?", sampleAnswer: "I'm comfortable with both. I value the collaboration of in-office work but also appreciate the flexibility of remote work. I adapt well to either environment." },
    { id: 21, category: "Company", question: "What attracted you to this position?", sampleAnswer: "The role perfectly aligns with my skills and career goals. I'm excited about the technologies used and the opportunity to work on impactful projects." },
    { id: 22, category: "Company", question: "How did you hear about this position?", sampleAnswer: "I found this position through [job board/referral/company website], and after researching your company, I was immediately interested." },
    { id: 23, category: "Company", question: "What questions do you have for us?", sampleAnswer: "I'd like to know about the team structure, development processes, opportunities for learning and growth, and the company's vision for the future." },
    { id: 24, category: "Company", question: "Why are you interested in this role?", sampleAnswer: "This role offers the perfect blend of challenges and growth opportunities. I'm excited about the technologies and the impact I can make." },
    { id: 25, category: "Company", question: "What do you expect from this job?", sampleAnswer: "Opportunities to learn, grow, and contribute meaningfully. I expect a collaborative environment where innovation is encouraged." },

    // Strengths & Weaknesses (10 questions)
    { id: 26, category: "Self-Assessment", question: "What are your strengths?", sampleAnswer: "Strong problem-solving, quick learning, effective communication, and adaptability. I excel at breaking down complex problems and working collaboratively." },
    { id: 27, category: "Self-Assessment", question: "What are your weaknesses?", sampleAnswer: "Sometimes I focus too much on perfection, which I'm addressing by setting realistic deadlines and learning to balance quality with efficiency." },
    { id: 28, category: "Self-Assessment", question: "How do you handle criticism?", sampleAnswer: "I view it as an opportunity to grow. I listen actively, reflect objectively, and implement constructive feedback to improve my work." },
    { id: 29, category: "Self-Assessment", question: "What motivates you?", sampleAnswer: "Solving challenging problems, learning new technologies, and seeing my work make a real impact. I'm driven by continuous growth and achievement." },
    { id: 30, category: "Self-Assessment", question: "How do you handle failure?", sampleAnswer: "I analyze what went wrong, learn from it, and apply those lessons moving forward. I believe failures are stepping stones to success." },
    { id: 31, category: "Self-Assessment", question: "What is your biggest professional achievement?", sampleAnswer: "Successfully delivering a complex project that improved system performance by 40% while mentoring two junior developers." },
    { id: 32, category: "Self-Assessment", question: "What is your biggest professional regret?", sampleAnswer: "Not speaking up earlier in a project when I spotted potential issues. I've since learned the importance of proactive communication." },
    { id: 33, category: "Self-Assessment", question: "How do you stay updated with technology?", sampleAnswer: "I read tech blogs, take online courses, attend conferences, participate in coding communities, and work on personal projects." },
    { id: 34, category: "Self-Assessment", question: "What's your learning style?", sampleAnswer: "I learn best through hands-on practice combined with theoretical understanding. I like to build projects while learning new concepts." },
    { id: 35, category: "Self-Assessment", question: "How do you prioritize tasks?", sampleAnswer: "I assess urgency and importance, break down large tasks, and use tools like task lists and calendars to stay organized and focused." },

    // Behavioral (20 questions)
    { id: 36, category: "Behavioral", question: "Describe a challenge you faced and how you handled it.", sampleAnswer: "Faced a critical bug before release. I stayed calm, debugged systematically, collaborated with the team, and resolved it within hours." },
    { id: 37, category: "Behavioral", question: "Tell me about a time you worked in a team.", sampleAnswer: "Led a team of 4 on a project. I facilitated communication, delegated tasks based on strengths, and we delivered successfully ahead of schedule." },
    { id: 38, category: "Behavioral", question: "Describe a time you had a conflict with a colleague.", sampleAnswer: "Had a disagreement about technical approach. We discussed pros and cons objectively, tested both solutions, and chose the better one together." },
    { id: 39, category: "Behavioral", question: "Tell me about a time you showed leadership.", sampleAnswer: "Stepped up when our team lead was unavailable. I coordinated the team, made key decisions, and ensured project stayed on track." },
    { id: 40, category: "Behavioral", question: "Describe a time you met a tight deadline.", sampleAnswer: "Had 2 days for a week-long task. I prioritized features, focused on MVP, communicated transparently, and delivered successfully." },
    { id: 41, category: "Behavioral", question: "Tell me about a time you failed.", sampleAnswer: "A feature I developed had bugs in production. I quickly fixed it, implemented better testing, and learned the importance of thorough QA." },
    { id: 42, category: "Behavioral", question: "Describe a time you learned something new quickly.", sampleAnswer: "Needed to learn a new framework in 3 days. I used documentation, tutorials, and practice projects to get productive quickly." },
    { id: 43, category: "Behavioral", question: "Tell me about a time you improved a process.", sampleAnswer: "Noticed repetitive manual tasks. I automated them with scripts, saving the team 5 hours weekly and reducing errors." },
    { id: 44, category: "Behavioral", question: "Describe a time you dealt with ambiguity.", sampleAnswer: "Received vague requirements. I asked clarifying questions, created prototypes for feedback, and iterated until we had clear direction." },
    { id: 45, category: "Behavioral", question: "Tell me about a time you helped a colleague.", sampleAnswer: "A teammate struggled with a concept. I patiently explained, shared resources, and pair-programmed until they understood." },
    { id: 46, category: "Behavioral", question: "Describe a time you received negative feedback.", sampleAnswer: "My code review noted poor documentation. I accepted the feedback, improved my documentation practices, and now it's a strength." },
    { id: 47, category: "Behavioral", question: "Tell me about a time you took initiative.", sampleAnswer: "Noticed a recurring bug pattern. Without being asked, I refactored the code, added tests, and prevented future issues." },
    { id: 48, category: "Behavioral", question: "Describe a time you persuaded someone.", sampleAnswer: "Convinced team to adopt new tool. I demonstrated benefits, addressed concerns, ran pilot project, and gained buy-in." },
    { id: 49, category: "Behavioral", question: "Tell me about a time you multitasked.", sampleAnswer: "Juggled three projects simultaneously. I prioritized tasks, communicated status clearly, and delivered all projects successfully." },
    { id: 50, category: "Behavioral", question: "Describe a time you exceeded expectations.", sampleAnswer: "Completed assigned task early, then proactively added extra features and comprehensive documentation, delighting stakeholders." },
    { id: 51, category: "Behavioral", question: "Tell me about a time you made a mistake.", sampleAnswer: "Deployed code without thorough testing. I immediately rolled back, fixed issues, and established better deployment procedures." },
    { id: 52, category: "Behavioral", question: "Describe a time you handled pressure.", sampleAnswer: "Multiple urgent bugs during release. I stayed focused, prioritized issues, worked systematically, and resolved all critical items." },
    { id: 53, category: "Behavioral", question: "Tell me about a time you disagreed with management.", sampleAnswer: "Disagreed on technical approach. I presented data-backed alternative, discussed trade-offs professionally, and we found a compromise." },
    { id: 54, category: "Behavioral", question: "Describe a time you mentored someone.", sampleAnswer: "Mentored a junior developer for 6 months. I provided guidance, code reviews, and support, helping them grow significantly." },
    { id: 55, category: "Behavioral", question: "Tell me about a time you adapted to change.", sampleAnswer: "Project requirements changed mid-way. I embraced flexibility, re-planned quickly, and adapted my work to new direction successfully." },

    // Technical & Skills (15 questions)
    { id: 56, category: "Technical", question: "What programming languages do you know?", sampleAnswer: "I'm proficient in JavaScript, Python, and Java. I also have experience with TypeScript, C++, and SQL." },
    { id: 57, category: "Technical", question: "Describe your development process.", sampleAnswer: "I start with requirements analysis, create design documents, write clean code, test thoroughly, and iterate based on feedback." },
    { id: 58, category: "Technical", question: "How do you ensure code quality?", sampleAnswer: "Through code reviews, automated testing, following best practices, writing documentation, and continuous refactoring." },
    { id: 59, category: "Technical", question: "What is your experience with Agile?", sampleAnswer: "I've worked in Agile teams, participating in sprints, stand-ups, retrospectives, and iterative development." },
    { id: 60, category: "Technical", question: "How do you debug issues?", sampleAnswer: "I reproduce the issue, check logs, use debugging tools, isolate the problem, test fixes, and document the solution." },
    { id: 61, category: "Technical", question: "What's your experience with version control?", sampleAnswer: "Extensive experience with Git - branching, merging, pull requests, conflict resolution, and collaborative workflows." },
    { id: 62, category: "Technical", question: "How do you optimize application performance?", sampleAnswer: "Profile code, identify bottlenecks, optimize algorithms, reduce database queries, implement caching, and monitor metrics." },
    { id: 63, category: "Technical", question: "What databases have you worked with?", sampleAnswer: "I've used MySQL, PostgreSQL, MongoDB, and Redis. I understand both SQL and NoSQL paradigms." },
    { id: 64, category: "Technical", question: "Describe your testing approach.", sampleAnswer: "I write unit tests, integration tests, and end-to-end tests. I believe in test-driven development when appropriate." },
    { id: 65, category: "Technical", question: "What's your experience with cloud platforms?", sampleAnswer: "I've deployed applications on AWS and Azure, using services like EC2, S3, Lambda, and containerization." },
    { id: 66, category: "Technical", question: "How do you handle legacy code?", sampleAnswer: "I understand it first, add tests, refactor incrementally, document changes, and improve gradually without breaking functionality." },
    { id: 67, category: "Technical", question: "What design patterns do you use?", sampleAnswer: "Commonly use MVC, Singleton, Factory, Observer, and Strategy patterns depending on the problem at hand." },
    { id: 68, category: "Technical", question: "How do you ensure security?", sampleAnswer: "Follow OWASP guidelines, sanitize inputs, use encryption, implement authentication/authorization, and regular security audits." },
    { id: 69, category: "Technical", question: "What's your experience with APIs?", sampleAnswer: "I've designed and consumed RESTful and GraphQL APIs, understanding best practices for scalability and security." },
    { id: 70, category: "Technical", question: "How do you stay current with technology?", sampleAnswer: "Read blogs, take courses, attend conferences, contribute to open-source, and experiment with new tools and frameworks." },

    // Teamwork & Communication (15 questions)
    { id: 71, category: "Teamwork", question: "How do you work in a team?", sampleAnswer: "I communicate openly, respect others' ideas, contribute actively, help teammates, and work towards common goals." },
    { id: 72, category: "Teamwork", question: "Describe your ideal team environment.", sampleAnswer: "Collaborative, supportive, transparent communication, mutual respect, shared goals, and opportunities for growth." },
    { id: 73, category: "Teamwork", question: "How do you handle disagreements?", sampleAnswer: "Listen to understand, discuss objectively with data, find common ground, and focus on what's best for the project." },
    { id: 74, category: "Teamwork", question: "What role do you usually take in a team?", sampleAnswer: "I'm flexible - can lead when needed or support others. I focus on where I can add most value to team success." },
    { id: 75, category: "Teamwork", question: "How do you communicate technical concepts to non-technical people?", sampleAnswer: "I use analogies, avoid jargon, focus on business impact, use visuals, and ensure understanding through questions." },
    { id: 76, category: "Teamwork", question: "How do you give feedback?", sampleAnswer: "I'm specific, constructive, timely, and focus on behavior not person. I balance criticism with positive recognition." },
    { id: 77, category: "Teamwork", question: "How do you receive feedback?", sampleAnswer: "I listen without defensiveness, ask clarifying questions, thank the person, and implement suggestions for improvement." },
    { id: 78, category: "Teamwork", question: "How do you handle a difficult team member?", sampleAnswer: "I try to understand their perspective, communicate concerns privately and professionally, and escalate if needed." },
    { id: 79, category: "Teamwork", question: "What's your communication style?", sampleAnswer: "Clear, concise, and respectful. I adapt my style to the audience and prefer open, transparent communication." },
    { id: 80, category: "Teamwork", question: "How do you build relationships with colleagues?", sampleAnswer: "Through genuine interest, reliable work, helping others, participating in team activities, and maintaining professionalism." },
    { id: 81, category: "Teamwork", question: "How do you handle remote work?", sampleAnswer: "I maintain regular communication, use collaboration tools effectively, set clear goals, and stay disciplined with schedule." },
    { id: 82, category: "Teamwork", question: "Describe your collaboration style.", sampleAnswer: "I'm proactive, share knowledge freely, seek input from others, and work to ensure everyone's voice is heard." },
    { id: 83, category: "Teamwork", question: "How do you resolve conflicts?", sampleAnswer: "Address issues early, listen to all sides, focus on facts, find win-win solutions, and maintain professional relationships." },
    { id: 84, category: "Teamwork", question: "How do you motivate team members?", sampleAnswer: "Recognize their contributions, provide support, share vision, celebrate wins, and lead by example with enthusiasm." },
    { id: 85, category: "Teamwork", question: "What makes a good team player?", sampleAnswer: "Reliability, good communication, willingness to help, respect for others, accountability, and commitment to team goals." },

    // Problem-Solving & Innovation (10 questions)
    { id: 86, category: "Problem-Solving", question: "How do you approach problem-solving?", sampleAnswer: "I define the problem clearly, gather information, brainstorm solutions, evaluate options, implement, and review results." },
    { id: 87, category: "Problem-Solving", question: "Describe a creative solution you implemented.", sampleAnswer: "Automated a manual process using scripts and APIs, saving significant time and reducing errors dramatically." },
    { id: 88, category: "Problem-Solving", question: "How do you handle uncertainty?", sampleAnswer: "I gather available information, make reasonable assumptions, create contingency plans, and adapt as more information emerges." },
    { id: 89, category: "Problem-Solving", question: "What's your approach to innovation?", sampleAnswer: "I stay curious, experiment with new ideas, learn from failures, and continuously look for ways to improve processes." },
    { id: 90, category: "Problem-Solving", question: "How do you make decisions?", sampleAnswer: "I gather data, analyze options, consider stakeholders, weigh risks and benefits, and make timely informed decisions." },
    { id: 91, category: "Problem-Solving", question: "Describe a time you thought outside the box.", sampleAnswer: "Faced with performance issue, I used an unconventional caching strategy that improved response time by 60%." },
    { id: 92, category: "Problem-Solving", question: "How do you handle complex problems?", sampleAnswer: "Break them into smaller parts, tackle each systematically, collaborate with experts, and iterate towards solution." },
    { id: 93, category: "Problem-Solving", question: "What's your approach to learning new technologies?", sampleAnswer: "Start with documentation, build small projects, learn best practices, join communities, and apply in real projects." },
    { id: 94, category: "Problem-Solving", question: "How do you balance speed and quality?", sampleAnswer: "I prioritize based on requirements, use MVP approach when needed, maintain code standards, and plan for technical debt." },
    { id: 95, category: "Problem-Solving", question: "Describe your analytical skills.", sampleAnswer: "I can break down complex problems, identify patterns, use data to drive decisions, and think critically about solutions." },

    // Closing Questions (5 questions)
    { id: 96, category: "Closing", question: "Why should we select you over other candidates?", sampleAnswer: "My unique combination of skills, experience, passion, and cultural fit makes me the ideal candidate who can contribute immediately and grow with the company." },
    { id: 97, category: "Closing", question: "What are your salary expectations?", sampleAnswer: "I'm looking for competitive compensation aligned with my experience and market rates. I'm flexible and value overall package including growth opportunities." },
    { id: 98, category: "Closing", question: "Do you have any questions for us?", sampleAnswer: "Yes, I'd like to know about team dynamics, growth opportunities, tech stack evolution, and company's vision for the next few years." },
    { id: 99, category: "Closing", question: "Are you interviewing with other companies?", sampleAnswer: "I'm exploring opportunities that align with my career goals, but I'm particularly interested in this role due to [specific reasons]." },
    { id: 100, category: "Closing", question: "Is there anything else you'd like us to know?", sampleAnswer: "I'm genuinely excited about this opportunity and confident I can contribute significantly to your team. I'm eager to start and make an impact." }
  ];

  // --- State Management ---
  const [answers, setAnswers] = useState({});
  const [showSample, setShowSample] = useState({});
  const [answeredCount, setAnsweredCount] = useState(0);
  const [showAccuracy, setShowAccuracy] = useState(false);
  const [accuracyScore, setAccuracyScore] = useState(0);
  const [filterCategory, setFilterCategory] = useState("All");
  const [aiFeedback, setAiFeedback] = useState(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [errorAi, setErrorAi] = useState(null);
  const [aiFeedbacks, setAiFeedbacks] = useState({});
  const [loadingFeedbackId, setLoadingFeedbackId] = useState(null);

  // --- LocalStorage: Load Answers ---
  useEffect(() => {
    const savedAnswers = localStorage.getItem("hrAnswers");
    if (savedAnswers) {
      const parsed = JSON.parse(savedAnswers);
      setAnswers(parsed);
      setAnsweredCount(Object.keys(parsed).filter((k) => parsed[k].trim()).length);
    }
  }, []);

  // --- LocalStorage: Save Answers ---
  useEffect(() => {
    if (Object.keys(answers).length > 0) {
      localStorage.setItem("hrAnswers", JSON.stringify(answers));
      setAnsweredCount(Object.keys(answers).filter((k) => answers[k].trim()).length);
    }
  }, [answers]);

  // --- Handlers ---
  const handleAnswerChange = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const toggleSample = (id) => {
    setShowSample((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const clearAllAnswers = () => {
    if (confirm("Are you sure you want to clear all answers?")) {
      setAnswers({});
      localStorage.removeItem("hrAnswers");
      setAnsweredCount(0);
      setShowAccuracy(false);
    }
  };

  // --- Accuracy Calculation ---
  // const calculateAccuracy = () => {
  //   let totalScore = 0;
  //   let answered = 0;

  //   hrQuestions.forEach((q) => {
  //     const userAnswer = answers[q.id];
  //     if (userAnswer && userAnswer.trim().length > 20) {
  //       answered++;
  //       const sampleWords = q.sampleAnswer.toLowerCase().split(/\s+/);
  //       const userWords = userAnswer.toLowerCase().split(/\s+/);
  //       const commonWords = sampleWords.filter(
  //         (w) => w.length > 3 && userWords.includes(w)
  //       );
  //       const match = (commonWords.length / Math.max(sampleWords.length, 10)) * 100;
  //       totalScore += Math.min(match, 100);
  //     }
  //   });

  //   const accuracy = answered > 0 ? Math.round(totalScore / answered) : 0;
  //   setAccuracyScore(accuracy);
  //   setShowAccuracy(true);
  // };
// --- AI-Based Accuracy Calculation ---
const calculateAccuracy = () => {
  const scores = Object.values(aiFeedbacks)
    .filter(item => item?.score !== undefined)
    .map(item => Number(item.score));

  if (scores.length === 0) {
    toast.error("Please get AI feedback for at least one answer.");
    return;
  }

  const avgScore = Math.round(
    scores.reduce((sum, s) => sum + s, 0) / scores.length
  );

  setAccuracyScore(avgScore);
  setShowAccuracy(true);
};

  const getAccuracyFeedback = () => {
    if (accuracyScore >= 70)
      return { emoji: "🏆", message: "Excellent!", color: "green" };
    if (accuracyScore >= 50)
      return { emoji: "👍", message: "Good effort!", color: "blue" };
    return { emoji: "💪", message: "Keep practicing!", color: "orange" };
  };
  const feedback = getAccuracyFeedback();

  // --- Single AI Feedback ---
  const getSingleAiFeedback = async (q) => {
  const userAnswer = answers[q.id];
  if (!userAnswer || userAnswer.trim().split(/\s+/).length < 20) {
    toast.error("Please write at least 20 words before requesting AI feedback.");
    return;
  }

  setLoadingFeedbackId(q.id);

  try {
    const res = await axios.post(`${import.meta.env.VITE_API_URL}/ai/hr-single-feedback`, {
      question: q.question,
      userAnswer,
      sampleAnswer: q.sampleAnswer,
      category: q.category,
    });

    // 🧩 Normalize different API structures safely
    const data = res.data?.data || res.data || {};
    console.log("AI FEEDBACK RESPONSE:", res.data);
    const feedbackItem = {
      score: data.score || data.accuracy || 0,
      feedback: data.feedback || data.message || "No feedback provided.",
      improvedAnswer:
        data.improvedAnswer || data.improved || "No improved answer available.",
      tip: data.tip || data.suggestion || "Keep practicing and improving!",
    };

    setAiFeedbacks((prev) => ({ ...prev, [q.id]: feedbackItem }));
  } catch (err) {
    console.error("AI Single Feedback Error:", err);
    setAiFeedbacks((prev) => ({
      ...prev,
      [q.id]: { error: err.message || "Failed to get feedback" },
    }));
  } finally {
    setLoadingFeedbackId(null);
  }
};


  // --- Full AI Feedback ---
  const requestAiFeedback = async () => {
    try {
      setLoadingAi(true);
      setErrorAi(null);

      const response = await axios.post("/ai/hr-feedback", {
        answers,
        questions: hrQuestions.map((q) => ({
          id: q.id,
          question: q.question,
          sampleAnswer: q.sampleAnswer,
          category: q.category,
        })),
      });

      setAiFeedback(response.data);
    } catch (error) {
      console.error("AI Feedback Error:", error);
      setErrorAi(error.message || "Failed to get AI feedback");
    } finally {
      setLoadingAi(false);
    }
  };

  // --- Filtered Category Questions ---
  const categories = ["All", ...new Set(hrQuestions.map((q) => q.category))];
  const filteredQuestions =
    filterCategory === "All"
      ? hrQuestions
      : hrQuestions.filter((q) => q.category === filterCategory);

  // --- UI Render ---
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0F172A] via-[#1E1B4B] to-[#2A1759] text-white py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold mb-3 bg-gradient-to-r from-purple-400 via-pink-400 to-violet-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(216,180,254,0.4)]">
            🗣️ HR Round Practice
          </h1>
          <p className="text-gray-300 text-lg">
            Master your interview skills with 100 comprehensive HR questions.
          </p>
        </div>

        {/* Stats Section */}
        <div className="bg-[#1E1B4B]/60 backdrop-blur-lg border border-purple-600/40 rounded-2xl p-8 shadow-[0_0_30px_rgba(168,85,247,0.2)] mb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
            <div className="rounded-xl p-4 text-center bg-[#2A2759]/60 border border-blue-500/40">
              <div className="text-3xl font-bold text-blue-300">
                {answeredCount}
              </div>
              <div className="text-sm text-gray-300">Answered</div>
            </div>
            <div className="rounded-xl p-4 text-center bg-[#2A2759]/60 border border-purple-500/40">
              <div className="text-3xl font-bold text-purple-300">
                {hrQuestions.length}
              </div>
              <div className="text-sm text-gray-300">Total Questions</div>
            </div>
            <div className="rounded-xl p-4 text-center bg-[#2A2759]/60 border border-green-500/40">
              <div className="text-3xl font-bold text-green-300">
                {Math.round((answeredCount / hrQuestions.length) * 100)}%
              </div>
              <div className="text-sm text-gray-300">Progress</div>
            </div>
            <div className="rounded-xl p-4 text-center bg-[#2A2759]/60 border border-pink-500/40">
              <div className="text-3xl font-bold text-pink-300">
                {categories.length - 1}
              </div>
              <div className="text-sm text-gray-300">Categories</div>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  filterCategory === cat
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-[0_0_15px_rgba(216,180,254,0.4)]"
                    : "bg-[#2A2759]/60 text-gray-300 hover:bg-[#3B326A]/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-3 flex-wrap justify-center mb-8">
          <button
            onClick={calculateAccuracy}
            disabled={answeredCount === 0}
            className="px-6 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-green-400 to-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            📊 Check Accuracy
          </button>
          <button
            onClick={clearAllAnswers}
            className="px-6 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-rose-500 to-pink-600 shadow-[0_0_15px_rgba(236,72,153,0.4)] hover:shadow-[0_0_25px_rgba(236,72,153,0.6)] hover:scale-105 active:scale-95 transition-all"
          >
            🗑️ Clear All
          </button>
          <button
            onClick={requestAiFeedback}
            disabled={loadingAi || answeredCount === 0}
            className="px-6 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loadingAi ? "🤖 Analyzing..." : "🤖 Get AI Feedback"}
          </button>
        </div>

        {/* Accuracy Result */}
        {showAccuracy && (
          <div
            className={`rounded-2xl border border-purple-600/30 bg-[#1C1A34]/80 backdrop-blur-xl shadow-[0_0_25px_rgba(139,92,246,0.3)] p-6 mt-8 ${styles.fadeIn}`}
          >
            <div className="flex items-center gap-4">
              <span className="text-6xl">{feedback.emoji}</span>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-purple-300 mb-2">
                  {feedback.message}
                </h3>
                <p className="text-lg text-gray-300 mb-2">
                  Accuracy:{" "}
                  <span className="font-bold text-2xl text-pink-400">
                    {accuracyScore}%
                  </span>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Error Display */}
        {errorAi && (
          <div className="bg-rose-900/40 border border-rose-500/40 rounded-xl p-4 mb-8 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.3)]">
            {errorAi}
          </div>
        )}

        {/* Full AI Feedback */}
        {aiFeedback?.items && (
          <div className="bg-[#1E1B4B]/80 border border-purple-700/40 rounded-2xl shadow-[0_0_25px_rgba(168,85,247,0.3)] p-6 mb-10">
            <h3 className="text-2xl font-bold mb-4 text-purple-300 flex items-center gap-2">
              🤖 AI Feedback Summary
            </h3>
            <div className="bg-gradient-to-r from-[#2A1759]/80 to-[#3B1D71]/80 rounded-xl p-4 mb-6 border border-purple-600/30">
              <div className="text-xl font-semibold mb-1 text-pink-300">
                Overall Score: {aiFeedback.summary.overallScore}%
              </div>
              <div className="text-gray-300">
                Areas for Improvement:{" "}
                <span className="text-purple-300">
                  {aiFeedback.summary.weakCategories.join(", ")}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Question Section */}
        <div className="space-y-6">
          {filteredQuestions.map((item) => (
            <div
              key={item.id}
              className="bg-[#1C1A34]/90 border border-purple-700/30 rounded-2xl shadow-[0_0_20px_rgba(127,90,240,0.3)] hover:shadow-[0_0_35px_rgba(168,85,247,0.4)] transition-all duration-300 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-purple-600/60 to-pink-600/60 text-white px-6 py-4 flex justify-between items-center">
                <h3 className="text-lg font-semibold flex items-center gap-3">
                  <span className="text-2xl">💬</span>
                  <span>Question {item.id}</span>
                </h3>
                <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                  {item.category}
                </span>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-lg text-purple-100 font-medium">
                  {item.question}
                </p>
                <textarea
                  value={answers[item.id] || ""}
                  onChange={(e) => handleAnswerChange(item.id, e.target.value)}
                  placeholder="Type your answer here..."
                  className="w-full bg-[#2A2750]/70 border border-purple-700/40 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400 min-h-[120px]"
                />
                <button
                  onClick={() => toggleSample(item.id)}
                  className="flex items-center gap-2 text-pink-400 hover:text-purple-300 font-semibold transition-all"
                >
                  <span className="text-xl">💡</span>
                  {showSample[item.id]
                    ? "Hide Sample Answer"
                    : "View Sample Answer"}
                </button>

                {showSample[item.id] && (
                  <div
                    className={`mt-3 bg-[#2A2759]/60 border border-yellow-500/40 rounded-xl p-4 text-gray-200 shadow-[0_0_15px_rgba(250,204,21,0.2)] ${styles.fadeIn}`}
                  >
                    <h4 className="font-semibold text-yellow-300 mb-2">
                      Sample Answer:
                    </h4>
                    <p className="text-gray-200 leading-relaxed">
                      {item.sampleAnswer}
                    </p>
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-purple-800/40">
                <button
                  onClick={() => getSingleAiFeedback(item)}
                  disabled={loadingFeedbackId === item.id}
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 py-2 rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
                >
                  {loadingFeedbackId === item.id
                    ? "🤖 Analyzing..."
                    : "🤖 Get AI Review"}
                </button>

                {aiFeedbacks[item.id] && (
  <div className="bg-[#243146]/70 border border-green-500/40 rounded-lg p-4 mt-3 shadow-[0_0_20px_rgba(34,197,94,0.2)]">
    {aiFeedbacks[item.id].error ? (
      <div className="text-red-400">{aiFeedbacks[item.id].error}</div>
    ) : (
      <>
        <h4 className="font-bold text-green-300 mb-2">AI Feedback:</h4>
        <p><b>Score:</b> {aiFeedbacks[item.id].score ?? "—"}</p>
        <p><b>Feedback:</b> {aiFeedbacks[item.id].feedback ?? "—"}</p>
        <p><b>Improved Answer:</b> {aiFeedbacks[item.id].improvedAnswer ?? "—"}</p>
        <p className="text-sm text-gray-300"><b>💡 Tip:</b> {aiFeedbacks[item.id].tip ?? "—"}</p>
      </>
    )}
  </div>
)}

              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center bg-[#1E1B4B]/60 border border-purple-700/40 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.2)] p-6">
          <h3 className="text-xl font-semibold text-pink-300 mb-2">
            🎯 You’ve Got This!
          </h3>
          <p className="text-gray-300">
            {answeredCount === 0 && "Start practicing to ace your HR interviews!"}
            {answeredCount > 0 &&
              answeredCount < 50 &&
              "Great start! Keep going to complete all questions."}
            {answeredCount >= 50 &&
              answeredCount < 100 &&
              "Excellent progress! You’re more than halfway there!"}
            {answeredCount === 100 &&
              "Amazing! You’ve completed all questions! 🎉"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HrRound;

