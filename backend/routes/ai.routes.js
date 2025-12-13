const express = require('express');
const aicontroller = require("../controller/ai.controller")
const router = express.Router();

router.post("/get-review", aicontroller.getReview);
router.post("/hr-feedback", aicontroller.hrFeedback);
router.post("https://careerprep-backend.onrender.com/hr-single-feedback", aicontroller.hrSingleFeedback);

module.exports = router;