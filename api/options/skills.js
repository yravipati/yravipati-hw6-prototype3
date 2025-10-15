// Vercel Serverless Function - Get Skills Suggestions
export default function handler(req, res) {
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
  
  res.status(200).json(skills);
}

