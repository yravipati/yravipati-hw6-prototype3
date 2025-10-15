// API Index - Route handler for /api root
export default function handler(req, res) {
  res.status(200).json({
    message: 'Eventus Onboarding API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      careerInterests: '/api/options/career-interests',
      skills: '/api/options/skills',
      profile: '/api/user/profile',
      profiles: '/api/profiles'
    },
    documentation: 'See README.md for full API documentation'
  });
}

