// Vercel Serverless Function - User Profile CRUD
import { createClient } from '@vercel/postgres';

// In-memory storage for demo (replace with Vercel Postgres in production)
const profiles = new Map();

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'POST') {
    return handleCreateProfile(req, res);
  } else if (req.method === 'GET') {
    return handleGetProfile(req, res);
  }

  res.status(405).json({ error: 'Method not allowed' });
}

function handleCreateProfile(req, res) {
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

  // Generate UUID
  const userId = generateUUID();
  
  const profile = {
    id: userId,
    careerInterests,
    skills,
    classYear,
    primaryGoals,
    createdAt: new Date().toISOString()
  };

  // Store in memory (in production, use Vercel Postgres)
  profiles.set(userId, profile);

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
}

function handleGetProfile(req, res) {
  const { id } = req.query;

  if (!id) {
    // Return all profiles
    const allProfiles = Array.from(profiles.values());
    return res.status(200).json(allProfiles);
  }

  const profile = profiles.get(id);
  
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json(profile);
}

// Simple UUID generator
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

