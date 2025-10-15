import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from '@fluentui/react-components'
import { CheckmarkCircleFilled, DocumentArrowUpRegular } from '@fluentui/react-icons'

function ConfirmationPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { profile, userId } = location.state || {}

  if (!profile) {
    navigate('/')
    return null
  }

  const handleContinue = () => {
    // In a real app, this would navigate to resume upload
    alert('Resume upload feature coming soon! For now, this prototype is complete.')
  }

  const handleStartOver = () => {
    navigate('/')
  }

  return (
    <div className="app-container">
      <div className="survey-card">
        <div className="survey-header">
          <h1>Welcome to Eventus</h1>
          <p>Your profile has been created successfully</p>
        </div>

        <div className="confirmation-container">
          <div className="success-icon">
            <CheckmarkCircleFilled />
          </div>

          <h2>Profile Created Successfully!</h2>
          <p>
            Thank you for completing your profile. We'll use this information to provide
            personalized event recommendations tailored to your career goals and interests.
          </p>

          <div className="profile-summary">
            <h3>Your Profile Summary</h3>
            
            <div className="summary-section">
              <div className="summary-label">Career Interests</div>
              <div className="summary-value">
                {profile.careerInterests.join(', ')}
              </div>
            </div>

            <div className="summary-section">
              <div className="summary-label">Skills</div>
              <div className="summary-value">
                {profile.skills.join(', ')}
              </div>
            </div>

            <div className="summary-section">
              <div className="summary-label">Class Year</div>
              <div className="summary-value">{profile.classYear}</div>
            </div>

            <div className="summary-section">
              <div className="summary-label">Primary Goals</div>
              <div className="summary-value">
                {profile.primaryGoals.join(', ')}
              </div>
            </div>

            {userId && (
              <div className="summary-section">
                <div className="summary-label">User ID</div>
                <div className="summary-value" style={{ fontFamily: 'monospace', fontSize: '12px' }}>
                  {userId}
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              appearance="primary"
              size="large"
              icon={<DocumentArrowUpRegular />}
              onClick={handleContinue}
            >
              Continue to Resume Upload
            </Button>
            <Button
              appearance="outline"
              size="large"
              onClick={handleStartOver}
            >
              Start Over
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConfirmationPage

