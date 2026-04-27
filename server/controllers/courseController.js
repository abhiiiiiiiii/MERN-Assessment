const Course = require('../models/Course');
const csv = require('csv-parser');
const fs = require('fs');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// AI Recommendation logic
exports.getRecommendations = async (req, res) => {
  const { interest } = req.body;
  if (!interest) return res.status(400).json({ message: 'Interest is required' });

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

    // Fetch some courses for context
    const courses = await Course.find().limit(10);
    const courseTitles = courses.map(c => c.title).join(', ');

    const prompt = `Based on the user's interest in "${interest}", and these available courses: [${courseTitles}], suggest 3 personalized learning paths or additional topics they should explore. Format the response as a JSON array of objects with "title" and "reason".`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Attempt to parse JSON from AI response
    let recommendations;
    try {
      const jsonMatch = text.match(/\[.*\]/s);
      recommendations = jsonMatch ? JSON.parse(jsonMatch[0]) : { raw: text };
    } catch (e) {
      recommendations = { raw: text };
    }

    res.json(recommendations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CSV Upload logic
exports.uploadCourses = async (req, res) => {
  if (!req.file) return res.status(400).send('No file uploaded.');

  const results = [];
  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on('data', (data) => results.push(data))
    .on('end', async () => {
      try {
        // Map CSV fields to Mongoose schema
        const courses = results.map(row => ({
          title: row['Course Name'] || 'Unknown Title',
          description: row['Overview/Description'] || 'No description provided.',
          instructor: row['University Name'] || 'Unknown University',
          category: row['Discipline/Major'] || 'General',
          price: parseFloat(row['1st Year Tuition Fee']) || 0,
          duration: (row['Duration (Months)'] || '0') + ' Months'
        }));

        await Course.insertMany(courses);
        fs.unlinkSync(req.file.path); // Delete file after processing
        res.status(201).json({ message: `${courses.length} courses uploaded successfully` });
      } catch (err) {
        res.status(500).json({ message: err.message });
      }
    });
};

const redis = require('../utils/redis');

// Fetch courses (with Search and Caching)
exports.getCourses = async (req, res) => {
  const { search, category } = req.query;
  const cacheKey = `courses:${search || 'all'}:${category || 'all'}`;

  try {
    // Check cache first
    const cachedData = await redis.get(cacheKey);
    if (cachedData) {
      console.log('Serving from cache');
      return res.json(JSON.parse(cachedData));
    }

    let query = {};
    if (search) {
      query.$text = { $search: search };
    }
    if (category) {
      query.category = category;
    }

    const courses = await Course.find(query);
    
    // Cache for 1 hour
    await redis.setex(cacheKey, 3600, JSON.stringify(courses));
    
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
