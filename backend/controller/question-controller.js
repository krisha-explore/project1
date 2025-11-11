// const Question = require('../model/question-model');
// const UserProgress = require('../model/user-progress-model');
// const ApiError = require('../utils/api-error');

// /**
//  * Controller for managing questions and user progress
//  */
// class QuestionController {
//   // Get levels with unlocked/completed flags
//   async getLevels(req, res, next) {
//     try {
//       const { category, difficulty } = req.params;
//       if (!category || !difficulty) {
//         return next(ApiError.BadRequest('Category and difficulty are required'));
//       }

//       const levels = await Question.distinct('level', { category, difficulty });
//       levels.sort((a, b) => a - b);

//       const userId = req.user?._id;
//       const progress = userId ? await UserProgress.findOne({ userId, category, difficulty }) : null;

//       // Always ensure level 1 is included in unlockedLevels
//       let unlockedLevels = progress?.unlockedLevels || [1];
//       if (!unlockedLevels.includes(1)) {
//         // If we find a case where level 1 is missing, fix it in the database
//         unlockedLevels = [1, ...unlockedLevels];
//         if (progress) {
//           progress.unlockedLevels = unlockedLevels;
//           await progress.save();
//         }
//       }
//       const completedLevels = progress?.completedLevels || [];
//       const isAllLevelsCompleted = progress?.isAllLevelsCompleted || false;

//       const levelStatus = levels.map(lvl => ({
//         level: lvl,
//         isUnlocked: unlockedLevels.includes(lvl),
//         isCompleted: completedLevels.includes(lvl)
//       }));

//       return res.json({
//         levels: levelStatus,
//         maxUnlockedLevel: progress?.maxUnlockedLevel || 1,
//         unlockedLevels,
//         completedLevels,
//         isAllLevelsCompleted
//       });
//     } catch (err) {
//       next(err);
//     }
//   }

//   // Get sampled questions for a level
//   async getQuestions(req, res, next) {
//     try {
//       const { category, difficulty, level } = req.params;
//       if (!category || !difficulty || !level) {
//         return next(ApiError.BadRequest('Category, difficulty and level are required'));
//       }

//       const userId = req.user?._id;
//       if (!userId) return next(ApiError.Unauthorized('User not authenticated'));

//       const lvlNum = Number(level);
//       const size = Number(process.env.QUESTIONS_PER_LEVEL) || 10;

//       // Get or create user progress to track seen questions
//       let progress = await UserProgress.findOne({ userId, category, difficulty });
      
//       if (!progress) {
//         progress = new UserProgress({
//           userId,
//           category,
//           difficulty,
//           seenQuestions: new Map(),
//           unlockedLevels: [1],
//           maxUnlockedLevel: 1
//         });
//         await progress.save();
//       }

//       // Get seen questions for this level
//       const seenQuestionIds = progress.seenQuestions.get(level.toString()) || [];
      
//       // Find total available questions for this level
//       const totalQuestions = await Question.countDocuments({ 
//         category, 
//         difficulty, 
//         level: lvlNum 
//       });

//       // If all questions seen and completed all levels, optionally reset progress
//       if (seenQuestionIds.length >= totalQuestions && progress.isAllLevelsCompleted) {
//         // Start a new attempt
//         progress.attemptsCount = (progress.attemptsCount || 1) + 1;
//         progress.seenQuestions.set(level.toString(), []); // Reset seen questions for this level
//         await progress.save();
//       }

//       // Get questions not yet seen
//       const questions = await Question.aggregate([
//         { 
//           $match: { 
//             category, 
//             difficulty, 
//             level: lvlNum,
//             _id: { $nin: seenQuestionIds }
//           } 
//         },
//         { $sample: { size } },
//       ]);

//       // If we didn't get enough questions, fill with already seen ones
//       if (questions.length < size) {
//         const remainingCount = size - questions.length;
//         const seenQuestions = await Question.aggregate([
//           { 
//             $match: { 
//               category, 
//               difficulty, 
//               level: lvlNum,
//               _id: { $in: seenQuestionIds }
//             } 
//           },
//           { $sample: { size: remainingCount } },
//         ]);
//         questions.push(...seenQuestions);
//       }

//       // Track these questions as seen
//       const questionIds = questions.map(q => q._id);
//       const existingIds = progress.seenQuestions.get(level.toString()) || [];
//       progress.seenQuestions.set(
//         level.toString(), 
//         [...new Set([...existingIds, ...questionIds])]
//       );
//       await progress.save();

//       return res.json(questions);
//     } catch (err) {
//       next(err);
//     }
//   }

//   // Get user progress
//   async getUserProgress(req, res, next) {
//     try {
//       const userId = req.user?._id;
//       const { category, difficulty } = req.params;
//       if (!userId) return next(ApiError.Unauthorized('User not authenticated'));

//       const progress = await UserProgress.findOne({ userId, category, difficulty });
//       if (!progress) {
//         return res.json({
//           unlockedLevels: [1],
//           scores: [],
//           completedLevels: [],
//           isAllLevelsCompleted: false
//         });
//       }

//       return res.json({
//         unlockedLevels: progress.unlockedLevels || [1],
//         scores: progress.scores || [],
//         completedLevels: progress.completedLevels || [],
//         isAllLevelsCompleted: progress.isAllLevelsCompleted || false
//       });
//     } catch (err) {
//       next(err);
//     }
//   }

//   // Submit answers and update progress
//   async submitAnswers(req, res, next) {
//     try {
//       let { questionIds, userAnswers, category, difficulty, level } = req.body;
//       const userId = req.user?._id;
      
//       // Basic validation
//       if (!userId) return next(ApiError.Unauthorized('User not authenticated'));
//       if (!Array.isArray(questionIds) || !Array.isArray(userAnswers)) {
//         return next(ApiError.BadRequest('Invalid submission format - questionIds and userAnswers must be arrays'));
//       }
      
//       // Log missing category for debugging
//       if (!category) {
//         console.log('Warning: Missing category in request body:', {
//           userId,
//           body: req.body,
//           headers: req.headers
//         });
//       }

//       if (!category || !['quantitative', 'logical', 'verbal', 'technical', 'programming'].includes(category)) {
//         return next(ApiError.BadRequest('Invalid or missing category'));
//       }
//       if (!difficulty || !['easy', 'medium', 'hard'].includes(difficulty)) {
//         return next(ApiError.BadRequest('Invalid or missing difficulty'));
//       }
//       level = Number(level) || 1;
//       if (isNaN(level) || level < 1) {
//         return next(ApiError.BadRequest('Invalid level value'));
//       }

//       // Score the answers
//       const questions = await Question.find({ _id: { $in: questionIds } }).select('_id correctAnswer');
//       const answerMap = new Map(questions.map(q => [String(q._id), q.correctAnswer]));
      
//       let correctCount = 0;
//       const totalQuestions = questionIds.length;
//       for (let i = 0; i < totalQuestions; i++) {
//         const qid = String(questionIds[i]);
//         const submitted = userAnswers[i];
//         const correct = answerMap.get(qid);
//         if (correct === submitted) correctCount++;
//       }

//       const score = totalQuestions ? (correctCount / totalQuestions) * 100 : 0;
//       const passed = score >= 60;
//       const nextLevel = level + 1;

//       // Create or update the progress document
//       try {
//         // Ensure a progress doc exists and that new docs start with Level 1 unlocked.
//         let progressDoc = await UserProgress.findOne({ userId, category, difficulty });

//         if (!progressDoc) {
//           progressDoc = new UserProgress({
//             userId,
//             category,
//             difficulty,
//             // Guarantee Level 1 is unlocked by default for new users/progress
//             unlockedLevels: [1],
//             completedLevels: [],
//             maxUnlockedLevel: 1,
//             scores: []
//           });
//           await progressDoc.save();
//         }

//         // Build update operation for recording score and unlocking next level if passed
//         const updateOps = {
//           $push: {
//             scores: {
//               level,
//               score,
//               attemptedAt: new Date()
//             }
//           }
//         };

//         if (passed) {
//           // Add to unlocked/completed sets and update maxUnlockedLevel
//           updateOps.$addToSet = {
//             unlockedLevels: nextLevel,
//             completedLevels: level
//           };
//           updateOps.$max = {
//             maxUnlockedLevel: nextLevel
//           };
//         }

//         // Apply the update to the existing (or just-created) document
//         const updatedProgress = await UserProgress.findByIdAndUpdate(
//           progressDoc._id,
//           updateOps,
//           { new: true, runValidators: true }
//         );

//         // Check if all levels completed
//         const TOTAL_LEVELS = Number(process.env.TOTAL_LEVELS) || 10;
//         if (passed && updatedProgress.completedLevels && updatedProgress.completedLevels.length >= TOTAL_LEVELS) {
//           updatedProgress.isAllLevelsCompleted = true;
//           updatedProgress.unlockedLevels = Array.from({ length: TOTAL_LEVELS }, (_, i) => i + 1);
//           updatedProgress.maxUnlockedLevel = TOTAL_LEVELS;
//           await updatedProgress.save();
//         }

//         return res.json({
//           score,
//           passed,
//           correctCount,
//           totalQuestions,
//           unlockedLevels: updatedProgress.unlockedLevels || [1],
//           completedLevels: updatedProgress.completedLevels || [],
//           isAllLevelsCompleted: updatedProgress.isAllLevelsCompleted || false
//         });

//       } catch (err) {
//         console.error('Error handling progress:', err);
//         throw err;
//       }
//     } catch (err) {
//       console.error('Error in submitAnswers:', err);
//       next(err);
//     }
//   }
// }

//   // Reset progress for a category/difficulty
//   async resetProgress(req, res, next) {
//     try {
//       const { category, difficulty } = req.params;
//       const userId = req.user?._id;
      
//       if (!userId) return next(ApiError.Unauthorized('User not authenticated'));
//       if (!category || !difficulty) {
//         return next(ApiError.BadRequest('Category and difficulty are required'));
//       }

//       // Find existing progress
//       const progress = await UserProgress.findOne({ userId, category, difficulty });
//       if (!progress) {
//         return res.json({ message: 'No progress to reset' });
//       }

//       // Reset progress but increment attempts counter
//       progress.seenQuestions = new Map();
//       progress.unlockedLevels = [1];
//       progress.completedLevels = [];
//       progress.maxUnlockedLevel = 1;
//       progress.isAllLevelsCompleted = false;
//       progress.attemptsCount = (progress.attemptsCount || 1) + 1;
      
//       // Keep the scores history but mark this as a new attempt
//       await progress.save();

//       return res.json({ 
//         message: 'Progress reset successfully',
//         attemptsCount: progress.attemptsCount
//       });
//     } catch (err) {
//       next(err);
//     }
//   }

//   // Reset progress for a category/difficulty
//   async resetProgress(req, res, next) {
//     try {
//       const { category, difficulty } = req.params;
//       const userId = req.user?._id;
      
//       if (!userId) return next(ApiError.Unauthorized('User not authenticated'));
//       if (!category || !difficulty) {
//         return next(ApiError.BadRequest('Category and difficulty are required'));
//       }

//       // Find existing progress
//       const progress = await UserProgress.findOne({ userId, category, difficulty });
//       if (!progress) {
//         return res.json({ message: 'No progress to reset' });
//       }

//       // Reset progress but increment attempts counter
//       progress.seenQuestions = new Map();
//       progress.unlockedLevels = [1];
//       progress.completedLevels = [];
//       progress.maxUnlockedLevel = 1;
//       progress.isAllLevelsCompleted = false;
//       progress.attemptsCount = (progress.attemptsCount || 1) + 1;
      
//       // Keep the scores history but mark this as a new attempt
//       await progress.save();

//       return res.json({ 
//         message: 'Progress reset successfully',
//         attemptsCount: progress.attemptsCount
//       });
//     } catch (err) {
//       next(err);
//     }
//   }
// }

// module.exports = new QuestionController();


const Question = require('../model/question-model');
const UserProgress = require('../model/user-progress-model');
const ApiError = require('../utils/api-error');

/**
 * Controller for managing questions and user progress
 */
class QuestionController {
  // Get levels with unlocked/completed flags
  async getLevels(req, res, next) {
    try {
      const { category, difficulty } = req.params;
      if (!category || !difficulty) {
        return next(ApiError.BadRequest('Category and difficulty are required'));
      }

      const levels = await Question.distinct('level', { category, difficulty });
      levels.sort((a, b) => a - b);

      const userId = req.user?._id;
      const progress = userId ? await UserProgress.findOne({ userId, category, difficulty }) : null;

      // Always ensure level 1 is included in unlockedLevels
      let unlockedLevels = progress?.unlockedLevels || [1];
      if (!unlockedLevels.includes(1)) {
        // If we find a case where level 1 is missing, fix it in the database
        unlockedLevels = [1, ...unlockedLevels];
        if (progress) {
          progress.unlockedLevels = unlockedLevels;
          await progress.save();
        }
      }
      const completedLevels = progress?.completedLevels || [];
      const isAllLevelsCompleted = progress?.isAllLevelsCompleted || false;

      const levelStatus = levels.map(lvl => ({
        level: lvl,
        isUnlocked: unlockedLevels.includes(lvl),
        isCompleted: completedLevels.includes(lvl)
      }));

      return res.json({
        levels: levelStatus,
        maxUnlockedLevel: progress?.maxUnlockedLevel || 1,
        unlockedLevels,
        completedLevels,
        isAllLevelsCompleted,
        attemptsCount: progress?.attemptsCount || 1
      });
    } catch (err) {
      next(err);
    }
  }

  // Get sampled questions for a level
  async getQuestions(req, res, next) {
    try {
      const { category, difficulty, level } = req.params;
      if (!category || !difficulty || !level) {
        return next(ApiError.BadRequest('Category, difficulty and level are required'));
      }

      const userId = req.user?._id;
      if (!userId) return next(ApiError.Unauthorized('User not authenticated'));

      const lvlNum = Number(level);
      const size = Number(process.env.QUESTIONS_PER_LEVEL) || 10;

      // Get or create user progress to track seen questions
      let progress = await UserProgress.findOne({ userId, category, difficulty });
      
      if (!progress) {
        progress = new UserProgress({
          userId,
          category,
          difficulty,
          seenQuestions: new Map(),
          unlockedLevels: [1],
          maxUnlockedLevel: 1
        });
        await progress.save();
      }

      // Get seen questions for this level
      const seenQuestionIds = progress.seenQuestions.get(level.toString()) || [];
      
      // Find total available questions for this level
      const totalQuestions = await Question.countDocuments({ 
        category, 
        difficulty, 
        level: lvlNum 
      });

      // If all questions seen and completed all levels, optionally reset progress
      if (seenQuestionIds.length >= totalQuestions && progress.isAllLevelsCompleted) {
        // Start a new attempt
        progress.attemptsCount = (progress.attemptsCount || 1) + 1;
        progress.seenQuestions.set(level.toString(), []); // Reset seen questions for this level
        await progress.save();
      }

      // Get questions not yet seen
      const questions = await Question.aggregate([
        { 
          $match: { 
            category, 
            difficulty, 
            level: lvlNum,
            _id: { $nin: seenQuestionIds }
          } 
        },
        { $sample: { size } },
      ]);

      // If we didn't get enough questions, fill with already seen ones
      if (questions.length < size) {
        const remainingCount = size - questions.length;
        const seenQuestions = await Question.aggregate([
          { 
            $match: { 
              category, 
              difficulty, 
              level: lvlNum,
              _id: { $in: seenQuestionIds }
            } 
          },
          { $sample: { size: remainingCount } },
        ]);
        questions.push(...seenQuestions);
      }

      // Track these questions as seen
      const questionIds = questions.map(q => q._id);
      const existingIds = progress.seenQuestions.get(level.toString()) || [];
      progress.seenQuestions.set(
        level.toString(), 
        [...new Set([...existingIds, ...questionIds])]
      );
      await progress.save();

      return res.json(questions);
    } catch (err) {
      next(err);
    }
  }

  // Get user progress
  async getUserProgress(req, res, next) {
    try {
      const userId = req.user?._id;
      const { category, difficulty } = req.params;
      if (!userId) return next(ApiError.Unauthorized('User not authenticated'));

      const progress = await UserProgress.findOne({ userId, category, difficulty });
      if (!progress) {
        return res.json({
          unlockedLevels: [1],
          scores: [],
          completedLevels: [],
          isAllLevelsCompleted: false,
          attemptsCount: 1
        });
      }

      return res.json({
        unlockedLevels: progress.unlockedLevels || [1],
        scores: progress.scores || [],
        completedLevels: progress.completedLevels || [],
        isAllLevelsCompleted: progress.isAllLevelsCompleted || false,
        attemptsCount: progress.attemptsCount || 1
      });
    } catch (err) {
      next(err);
    }
  }

  // Submit answers and update progress
  async submitAnswers(req, res, next) {
    try {
      let { questionIds, userAnswers, category, difficulty, level } = req.body;
      const userId = req.user?._id;
      
      // Basic validation
      if (!userId) return next(ApiError.Unauthorized('User not authenticated'));
      if (!Array.isArray(questionIds) || !Array.isArray(userAnswers)) {
        return next(ApiError.BadRequest('Invalid submission format - questionIds and userAnswers must be arrays'));
      }
      
      // Log missing category for debugging
      if (!category) {
        console.log('Warning: Missing category in request body:', {
          userId,
          body: req.body,
          headers: req.headers
        });
      }

      if (!category || !['quantitative', 'logical', 'verbal', 'technical', 'programming'].includes(category)) {
        return next(ApiError.BadRequest('Invalid or missing category'));
      }
      if (!difficulty || !['easy', 'medium', 'hard'].includes(difficulty)) {
        return next(ApiError.BadRequest('Invalid or missing difficulty'));
      }
      level = Number(level) || 1;
      if (isNaN(level) || level < 1) {
        return next(ApiError.BadRequest('Invalid level value'));
      }

      // Score the answers
      const questions = await Question.find({ _id: { $in: questionIds } }).select('_id correctAnswer');
      const answerMap = new Map(questions.map(q => [String(q._id), q.correctAnswer]));
      
      let correctCount = 0;
      const totalQuestions = questionIds.length;
      for (let i = 0; i < totalQuestions; i++) {
        const qid = String(questionIds[i]);
        const submitted = userAnswers[i];
        const correct = answerMap.get(qid);
        if (correct === submitted) correctCount++;
      }

      const score = totalQuestions ? (correctCount / totalQuestions) * 100 : 0;
      const passed = score >= 60;
      const nextLevel = level + 1;

      // Create or update the progress document
      try {
        // Ensure a progress doc exists and that new docs start with Level 1 unlocked.
        let progressDoc = await UserProgress.findOne({ userId, category, difficulty });

        if (!progressDoc) {
          progressDoc = new UserProgress({
            userId,
            category,
            difficulty,
            seenQuestions: new Map(),
            unlockedLevels: [1],
            completedLevels: [],
            maxUnlockedLevel: 1,
            scores: [],
            attemptsCount: 1
          });
          await progressDoc.save();
        }

        // Build update operation for recording score and unlocking next level if passed
        const updateOps = {
          $push: {
            scores: {
              level,
              score,
              attemptedAt: new Date()
            }
          }
        };

        if (passed) {
          // Add to unlocked/completed sets and update maxUnlockedLevel
          updateOps.$addToSet = {
            unlockedLevels: nextLevel,
            completedLevels: level
          };
          updateOps.$max = {
            maxUnlockedLevel: nextLevel
          };
        }

        // Apply the update to the existing (or just-created) document
        const updatedProgress = await UserProgress.findByIdAndUpdate(
          progressDoc._id,
          updateOps,
          { new: true, runValidators: true }
        );

        // Check if all levels completed
        const TOTAL_LEVELS = Number(process.env.TOTAL_LEVELS) || 10;
        if (passed && updatedProgress.completedLevels && updatedProgress.completedLevels.length >= TOTAL_LEVELS) {
          updatedProgress.isAllLevelsCompleted = true;
          updatedProgress.unlockedLevels = Array.from({ length: TOTAL_LEVELS }, (_, i) => i + 1);
          updatedProgress.maxUnlockedLevel = TOTAL_LEVELS;
          await updatedProgress.save();
        }

        return res.json({
          score,
          passed,
          correctCount,
          totalQuestions,
          unlockedLevels: updatedProgress.unlockedLevels || [1],
          completedLevels: updatedProgress.completedLevels || [],
          isAllLevelsCompleted: updatedProgress.isAllLevelsCompleted || false,
          attemptsCount: updatedProgress.attemptsCount || 1
        });

      } catch (err) {
        console.error('Error handling progress:', err);
        throw err;
      }
    } catch (err) {
      console.error('Error in submitAnswers:', err);
      next(err);
    }
  }

  // Reset progress for a category/difficulty
  async resetProgress(req, res, next) {
    try {
      const { category, difficulty } = req.params;
      const userId = req.user?._id;
      
      if (!userId) return next(ApiError.Unauthorized('User not authenticated'));
      if (!category || !difficulty) {
        return next(ApiError.BadRequest('Category and difficulty are required'));
      }

      // Find existing progress
      const progress = await UserProgress.findOne({ userId, category, difficulty });
      if (!progress) {
        return res.json({ message: 'No progress to reset' });
      }

      // Reset progress but increment attempts counter
      progress.seenQuestions = new Map();
      progress.unlockedLevels = [1];
      progress.completedLevels = [];
      progress.maxUnlockedLevel = 1;
      progress.isAllLevelsCompleted = false;
      progress.attemptsCount = (progress.attemptsCount || 1) + 1;
      
      // Keep the scores history but mark this as a new attempt
      await progress.save();

      return res.json({ 
        message: 'Progress reset successfully',
        attemptsCount: progress.attemptsCount
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new QuestionController();