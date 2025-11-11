/*
  One-off migration: ensure all UserProgress docs have Level 1 unlocked.
  Usage: from backend folder run `node scripts/fix-unlocked-level1.js`
  It will use process.env.MONGO_URI (load from .env if you run via your usual dev script that loads dotenv).
*/
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '..', '.env') });
const UserProgress = require('../model/user-progress-model');

async function run() {
  const uri = 'mongodb+srv://krisha-project1:Kkproject1@cluster0.79plbvq.mongodb.net/project1?retryWrites=true&w=majority&appName=Cluster0';
  console.log('Connecting to', uri);
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
  try {
    // First, let's see what's in the progress collection for quantitative
    const progresses = await UserProgress.find({ category: 'quantitative' });
    console.log('Current quantitative progress records:', JSON.stringify(progresses, null, 2));

    // Now update any records where level 1 should be unlocked
    const res = await UserProgress.updateMany(
      { 
        category: 'quantitative',
        $and: [
          { unlockedLevels: { $exists: true } },
          { unlockedLevels: { $not: { $elemMatch: { $eq: 1 } } } }
        ]
      },
      { 
        $addToSet: { unlockedLevels: 1 }, 
        $max: { maxUnlockedLevel: 1 }
      }
    );
    
    // Verify the changes
    const afterUpdate = await UserProgress.find({ category: 'quantitative' });
    console.log('After update:', JSON.stringify(afterUpdate, null, 2));
    console.log('Update result:', res);
  } catch (err) {
    console.error('Migration error:', err);
  } finally {
    await mongoose.disconnect();
    console.log('Done');
  }
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
