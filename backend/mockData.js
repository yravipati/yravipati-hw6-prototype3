// Mock data generator for testing
const { v4: uuidv4 } = require('uuid');
const db = require('./database');

const mockProfiles = [
  {
    id: uuidv4(),
    career_interests: JSON.stringify(['Tech - Software Engineering', 'Tech - Data Science', 'Consulting - Strategy Consulting']),
    skills: JSON.stringify(['Python', 'JavaScript', 'Machine Learning', 'Leadership', 'Communication']),
    class_year: 'Junior',
    primary_goals: JSON.stringify(['Internship', 'Skill development', 'Networking']),
    created_at: new Date('2024-01-15').toISOString()
  },
  {
    id: uuidv4(),
    career_interests: JSON.stringify(['Finance - Investment Banking', 'Finance - Private Equity']),
    skills: JSON.stringify(['Financial Modeling', 'Excel', 'Communication', 'Analytical Skills']),
    class_year: 'Senior',
    primary_goals: JSON.stringify(['Full-time job', 'Networking']),
    created_at: new Date('2024-01-16').toISOString()
  },
  {
    id: uuidv4(),
    career_interests: JSON.stringify(['Tech - UX/UI Design', 'Marketing - Digital Marketing']),
    skills: JSON.stringify(['Figma', 'Adobe Creative Suite', 'User Research', 'Creative Thinking']),
    class_year: 'Sophomore',
    primary_goals: JSON.stringify(['Career exploration', 'Skill development', 'Internship']),
    created_at: new Date('2024-01-17').toISOString()
  },
  {
    id: uuidv4(),
    career_interests: JSON.stringify(['Healthcare - Medical Research', 'Non-Profit - Social Impact']),
    skills: JSON.stringify(['Research', 'Data Analysis', 'Public Speaking', 'Teamwork']),
    class_year: 'Graduate',
    primary_goals: JSON.stringify(['Career exploration', 'Networking']),
    created_at: new Date('2024-01-18').toISOString()
  },
  {
    id: uuidv4(),
    career_interests: JSON.stringify(['Entrepreneurship - Startup Founder', 'Tech - Product Management']),
    skills: JSON.stringify(['Product Strategy', 'Agile', 'Python', 'Leadership', 'Problem Solving']),
    class_year: 'Senior',
    primary_goals: JSON.stringify(['Full-time job', 'Networking', 'Skill development']),
    created_at: new Date('2024-01-19').toISOString()
  }
];

function seedDatabase() {
  db.initialize();
  
  console.log('Seeding database with mock data...');
  
  mockProfiles.forEach((profile, index) => {
    db.createUserProfile(profile, (err) => {
      if (err) {
        console.error(`Error creating mock profile ${index + 1}:`, err);
      } else {
        console.log(`✓ Created mock profile ${index + 1}`);
      }
    });
  });
  
  console.log('\nMock data seeding complete!');
  console.log(`Created ${mockProfiles.length} sample user profiles.\n`);
}

// Run if executed directly
if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase, mockProfiles };

