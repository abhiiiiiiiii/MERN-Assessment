const express = require('express');
const router = express.Router();
const multer = require('multer');
const { getCourses, uploadCourses, getRecommendations } = require('../controllers/courseController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const upload = multer({ dest: 'uploads/' });

router.get('/', getCourses);
router.post('/upload', protect, adminOnly, upload.single('file'), uploadCourses);
router.post('/recommendations', getRecommendations);

module.exports = router;
