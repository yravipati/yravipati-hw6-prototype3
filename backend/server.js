const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Initialize database
db.initialize();

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Get all career interests options
app.get('/api/options/career-interests', (req, res) => {
  const interests = [
    { id: 1, category: 'Tech', role: 'Software Engineering' },
    { id: 2, category: 'Tech', role: 'Product Management' },
    { id: 3, category: 'Tech', role: 'Data Science' },
    { id: 4, category: 'Tech', role: 'UX/UI Design' },
    { id: 5, category: 'Finance', role: 'Investment Banking' },
    { id: 6, category: 'Finance', role: 'Private Equity' },
    { id: 7, category: 'Finance', role: 'Venture Capital' },
    { id: 8, category: 'Finance', role: 'Asset Management' },
    { id: 9, category: 'Consulting', role: 'Management Consulting' },
    { id: 10, category: 'Consulting', role: 'Strategy Consulting' },
    { id: 11, category: 'Consulting', role: 'Tech Consulting' },
    { id: 12, category: 'Healthcare', role: 'Medical Research' },
    { id: 13, category: 'Healthcare', role: 'Healthcare Administration' },
    { id: 14, category: 'Law', role: 'Corporate Law' },
    { id: 15, category: 'Law', role: 'Public Interest Law' },
    { id: 16, category: 'Marketing', role: 'Digital Marketing' },
    { id: 17, category: 'Marketing', role: 'Brand Management' },
    { id: 18, category: 'Entrepreneurship', role: 'Startup Founder' },
    { id: 19, category: 'Non-Profit', role: 'Social Impact' },
    { id: 20, category: 'Other', role: 'Other' }
  ];
  res.json(interests);
});

// Get skill suggestions
app.get('/api/options/skills', (req, res) => {
  const skills = {
    technical: [
      'Python', 'JavaScript', 'Java', 'C++', 'SQL', 'R',
      'Machine Learning', 'Data Analysis', 'Cloud Computing (AWS/Azure/GCP)',
      'Web Development', 'Mobile Development', 'DevOps',
      'Cybersecurity', 'Blockchain', 'AI/ML'
    ],
    soft: [
      'Leadership', 'Communication', 'Public Speaking', 'Teamwork',
      'Project Management', 'Critical Thinking', 'Problem Solving',
      'Negotiation', 'Time Management', 'Adaptability',
      'Emotional Intelligence', 'Creative Thinking'
    ]
  };
  res.json(skills);
});

// Create user profile
app.post('/api/user/profile', (req, res) => {
  const { careerInterests, skills, classYear, primaryGoals } = req.body;

  // Validation
  if (!careerInterests || careerInterests.length === 0) {
    return res.status(400).json({ error: 'Career interests are required' });
  }
  if (!skills || skills.length === 0) {
    return res.status(400).json({ error: 'At least one skill is required' });
  }
  if (!classYear) {
    return res.status(400).json({ error: 'Class year is required' });
  }
  if (!primaryGoals || primaryGoals.length === 0) {
    return res.status(400).json({ error: 'At least one primary goal is required' });
  }

  const userId = uuidv4();
  const profile = {
    id: userId,
    career_interests: JSON.stringify(careerInterests),
    skills: JSON.stringify(skills),
    class_year: classYear,
    primary_goals: JSON.stringify(primaryGoals),
    created_at: new Date().toISOString()
  };

  db.createUserProfile(profile, (err, result) => {
    if (err) {
      console.error('Error creating profile:', err);
      return res.status(500).json({ error: 'Failed to create profile' });
    }

    res.status(201).json({
      message: 'Profile created successfully',
      userId: userId,
      profile: {
        careerInterests,
        skills,
        classYear,
        primaryGoals
      }
    });
  });
});

// Get user profile
app.get('/api/user/profile/:userId', (req, res) => {
  const { userId } = req.params;

  db.getUserProfile(userId, (err, profile) => {
    if (err) {
      console.error('Error fetching profile:', err);
      return res.status(500).json({ error: 'Failed to fetch profile' });
    }

    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.json({
      id: profile.id,
      careerInterests: JSON.parse(profile.career_interests),
      skills: JSON.parse(profile.skills),
      classYear: profile.class_year,
      primaryGoals: JSON.parse(profile.primary_goals),
      createdAt: profile.created_at
    });
  });
});

// Get all profiles (for demo purposes)
app.get('/api/profiles', (req, res) => {
  db.getAllProfiles((err, profiles) => {
    if (err) {
      console.error('Error fetching profiles:', err);
      return res.status(500).json({ error: 'Failed to fetch profiles' });
    }

    const formattedProfiles = profiles.map(profile => ({
      id: profile.id,
      careerInterests: JSON.parse(profile.career_interests),
      skills: JSON.parse(profile.skills),
      classYear: profile.class_year,
      primaryGoals: JSON.parse(profile.primary_goals),
      createdAt: profile.created_at
    }));

    res.json(formattedProfiles);
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

