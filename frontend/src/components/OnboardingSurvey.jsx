import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Button,
  ProgressBar,
  Label,
  Dropdown,
  Option,
  Checkbox,
  Input,
  MessageBar,
  MessageBarBody,
  Tag,
  TagGroup,
  Spinner
} from '@fluentui/react-components'
import {
  ChevronLeftRegular,
  ChevronRightRegular,
  CheckmarkCircleFilled,
  DismissCircleFilled,
  AddCircleRegular
} from '@fluentui/react-icons'
import axios from 'axios'

const STEPS = [
  { id: 1, title: 'Career Interests', description: 'Select the industries and roles that interest you' },
  { id: 2, title: 'Your Skills', description: 'Add your technical and soft skills' },
  { id: 3, title: 'Class Year', description: 'Tell us your current academic standing' },
  { id: 4, title: 'Primary Goals', description: 'What are you looking to achieve?' }
]

const CLASS_YEARS = ['Freshman', 'Sophomore', 'Junior', 'Senior', 'Graduate']

const PRIMARY_GOALS = [
  'Internship',
  'Full-time job',
  'Networking',
  'Career exploration',
  'Skill development'
]

function OnboardingSurvey() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  // Form data
  const [careerInterests, setCareerInterests] = useState([])
  const [availableInterests, setAvailableInterests] = useState([])
  const [skills, setSkills] = useState([])
  const [currentSkill, setCurrentSkill] = useState('')
  const [skillSuggestions, setSkillSuggestions] = useState({ technical: [], soft: [] })
  const [classYear, setClassYear] = useState('')
  const [primaryGoals, setPrimaryGoals] = useState([])

  // Load career interests and skills suggestions
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [interestsRes, skillsRes] = await Promise.all([
          axios.get('/api/options/career-interests'),
          axios.get('/api/options/skills')
        ])
        setAvailableInterests(interestsRes.data)
        setSkillSuggestions(skillsRes.data)
      } catch (err) {
        console.error('Error loading options:', err)
      }
    }
    fetchOptions()
  }, [])

  const handleCareerInterestToggle = (interest) => {
    const key = `${interest.category} - ${interest.role}`
    if (careerInterests.includes(key)) {
      setCareerInterests(careerInterests.filter(i => i !== key))
    } else {
      setCareerInterests([...careerInterests, key])
    }
  }

  const addSkill = () => {
    if (currentSkill.trim() && !skills.includes(currentSkill.trim())) {
      setSkills([...skills, currentSkill.trim()])
      setCurrentSkill('')
    }
  }

  const addSuggestedSkill = (skill) => {
    if (!skills.includes(skill)) {
      setSkills([...skills, skill])
    }
  }

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove))
  }

  const handleGoalToggle = (goal) => {
    if (primaryGoals.includes(goal)) {
      setPrimaryGoals(primaryGoals.filter(g => g !== goal))
    } else {
      setPrimaryGoals([...primaryGoals, goal])
    }
  }

  const validateCurrentStep = () => {
    setError(null)
    
    switch (currentStep) {
      case 1:
        if (careerInterests.length === 0) {
          setError('Please select at least one career interest')
          return false
        }
        break
      case 2:
        if (skills.length === 0) {
          setError('Please add at least one skill')
          return false
        }
        break
      case 3:
        if (!classYear) {
          setError('Please select your class year')
          return false
        }
        break
      case 4:
        if (primaryGoals.length === 0) {
          setError('Please select at least one primary goal')
          return false
        }
        break
    }
    
    return true
  }

  const handleNext = () => {
    if (validateCurrentStep()) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    setError(null)
    setCurrentStep(currentStep - 1)
  }

  const handleSubmit = async () => {
    if (!validateCurrentStep()) return

    setLoading(true)
    setError(null)

    try {
      const response = await axios.post('/api/user/profile', {
        careerInterests,
        skills,
        classYear,
        primaryGoals
      })

      // Navigate to confirmation page with the profile data
      navigate('/confirmation', { 
        state: { 
          profile: response.data.profile,
          userId: response.data.userId
        } 
      })
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create profile. Please try again.')
      setLoading(false)
    }
  }

  const groupedInterests = availableInterests.reduce((acc, interest) => {
    if (!acc[interest.category]) {
      acc[interest.category] = []
    }
    acc[interest.category].push(interest)
    return acc
  }, {})

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="step-content">
            <h2 className="step-title">{STEPS[0].title}</h2>
            <p className="step-description">{STEPS[0].description}</p>
            
            <div className="form-section">
              {Object.entries(groupedInterests).map(([category, interests]) => (
                <div key={category} style={{ marginBottom: '24px' }}>
                  <Label size="large" weight="semibold" style={{ marginBottom: '12px', display: 'block' }}>
                    {category}
                  </Label>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {interests.map((interest) => {
                      const key = `${interest.category} - ${interest.role}`
                      return (
                        <Checkbox
                          key={interest.id}
                          label={interest.role}
                          checked={careerInterests.includes(key)}
                          onChange={() => handleCareerInterestToggle(interest)}
                        />
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 2:
        return (
          <div className="step-content">
            <h2 className="step-title">{STEPS[1].title}</h2>
            <p className="step-description">{STEPS[1].description}</p>
            
            <div className="form-section">
              <Label>Add your skills</Label>
              <div className="skills-input-container">
                <Input
                  value={currentSkill}
                  onChange={(e) => setCurrentSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  placeholder="Type a skill and press Enter"
                  style={{ flex: 1 }}
                />
                <Button
                  icon={<AddCircleRegular />}
                  onClick={addSkill}
                  disabled={!currentSkill.trim()}
                >
                  Add
                </Button>
              </div>

              {skills.length > 0 && (
                <div className="skills-tags">
                  {skills.map((skill, index) => (
                    <Tag
                      key={index}
                      dismissible
                      dismissIcon={<DismissCircleFilled />}
                      onDismiss={() => removeSkill(skill)}
                      size="medium"
                      appearance="brand"
                    >
                      {skill}
                    </Tag>
                  ))}
                </div>
              )}

              <div className="suggestions-container">
                <Label weight="semibold">Technical Skills (suggestions)</Label>
                <div className="suggestions-grid">
                  {skillSuggestions.technical.map((skill, index) => (
                    <Button
                      key={index}
                      size="small"
                      appearance={skills.includes(skill) ? 'primary' : 'outline'}
                      onClick={() => addSuggestedSkill(skill)}
                      icon={skills.includes(skill) ? <CheckmarkCircleFilled /> : null}
                    >
                      {skill}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="suggestions-container">
                <Label weight="semibold">Soft Skills (suggestions)</Label>
                <div className="suggestions-grid">
                  {skillSuggestions.soft.map((skill, index) => (
                    <Button
                      key={index}
                      size="small"
                      appearance={skills.includes(skill) ? 'primary' : 'outline'}
                      onClick={() => addSuggestedSkill(skill)}
                      icon={skills.includes(skill) ? <CheckmarkCircleFilled /> : null}
                    >
                      {skill}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="step-content">
            <h2 className="step-title">{STEPS[2].title}</h2>
            <p className="step-description">{STEPS[2].description}</p>
            
            <div className="form-section">
              <Label>What is your current class year?</Label>
              <Dropdown
                placeholder="Select your class year"
                value={classYear}
                selectedOptions={classYear ? [classYear] : []}
                onOptionSelect={(e, data) => setClassYear(data.optionText)}
                style={{ minWidth: '100%' }}
              >
                {CLASS_YEARS.map((year) => (
                  <Option key={year} text={year}>
                    {year}
                  </Option>
                ))}
              </Dropdown>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="step-content">
            <h2 className="step-title">{STEPS[3].title}</h2>
            <p className="step-description">{STEPS[3].description}</p>
            
            <div className="form-section">
              <Label>Select one or more goals (check all that apply)</Label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
                {PRIMARY_GOALS.map((goal) => (
                  <Checkbox
                    key={goal}
                    label={goal}
                    checked={primaryGoals.includes(goal)}
                    onChange={() => handleGoalToggle(goal)}
                  />
                ))}
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const progress = (currentStep / STEPS.length) * 100

  return (
    <div className="app-container">
      <div className="survey-card">
        <div className="survey-header">
          <h1>Welcome to Eventus</h1>
          <p>Let's personalize your experience</p>
        </div>

        <div className="survey-content">
          <div className="progress-container">
            <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Label weight="semibold">Step {currentStep} of {STEPS.length}</Label>
              <span style={{ fontSize: '14px', color: '#605e5c' }}>{Math.round(progress)}% Complete</span>
            </div>
            <ProgressBar value={progress} max={100} thickness="large" />
          </div>

          {renderStepContent()}

          {error && (
            <MessageBar intent="error" className="error-message">
              <MessageBarBody>{error}</MessageBarBody>
            </MessageBar>
          )}

          <div className="navigation-buttons">
            <Button
              appearance="subtle"
              icon={<ChevronLeftRegular />}
              onClick={handleBack}
              disabled={currentStep === 1}
            >
              Back
            </Button>

            {currentStep < STEPS.length ? (
              <Button
                appearance="primary"
                iconPosition="after"
                icon={<ChevronRightRegular />}
                onClick={handleNext}
              >
                Next
              </Button>
            ) : (
              <Button
                appearance="primary"
                onClick={handleSubmit}
                disabled={loading}
                icon={loading ? <Spinner size="tiny" /> : null}
              >
                {loading ? 'Saving...' : 'Complete Profile'}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default OnboardingSurvey

