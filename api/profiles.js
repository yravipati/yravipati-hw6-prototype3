// Vercel Serverless Function - Get All Profiles
// This is a simple in-memory implementation for demo
// In production, connect to Vercel Postgres or another database

const mockProfiles = [
  {
    id: 'demo-1',
    careerInterests: ['Tech - Software Engineering', 'Tech - Data Science', 'Consulting - Strategy Consulting'],
    skills: ['Python', 'JavaScript', 'Machine Learning', 'Leadership', 'Communication'],
    classYear: 'Junior',
    primaryGoals: ['Internship', 'Skill development', 'Networking'],
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'demo-2',
    careerInterests: ['Finance - Investment Banking', 'Finance - Private Equity'],
    skills: ['Financial Modeling', 'Excel', 'Communication', 'Analytical Skills'],
    classYear: 'Senior',
    primaryGoals: ['Full-time job', 'Networking'],
    createdAt: '2024-01-16T10:00:00Z'
  }
];

export default function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    return res.status(200).json(mockProfiles);
  }

  res.status(405).json({ error: 'Method not allowed' });
}

