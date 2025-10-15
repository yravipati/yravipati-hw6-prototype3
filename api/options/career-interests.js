// Vercel Serverless Function - Get Career Interests
export default function handler(req, res) {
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
  
  res.status(200).json(interests);
}

