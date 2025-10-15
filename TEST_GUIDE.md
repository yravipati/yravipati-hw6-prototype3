# Testing Guide

## Functional Test Cases

### Test Case 1: Complete Happy Path
**Objective:** User successfully completes the entire onboarding flow

**Steps:**
1. Open http://localhost:5173
2. Step 1 - Career Interests:
   - Select "Tech - Software Engineering"
   - Select "Finance - Investment Banking"
   - Click "Next"
3. Step 2 - Skills:
   - Type "Python" and click "Add" (or press Enter)
   - Click on "JavaScript" suggestion button
   - Click on "Leadership" suggestion button
   - Click "Next"
4. Step 3 - Class Year:
   - Select "Junior" from dropdown
   - Click "Next"
5. Step 4 - Primary Goals:
   - Check "Internship"
   - Check "Networking"
   - Click "Complete Profile"

**Expected Result:**
- User is redirected to confirmation page
- Profile summary displays all entered data correctly
- Success message appears
- User ID is displayed

**Verify in Database:**
```bash
# In another terminal
cd backend
sqlite3 eventus.db "SELECT * FROM user_profiles ORDER BY created_at DESC LIMIT 1;"
```

---

### Test Case 2: Validation - Empty Career Interests
**Objective:** Verify validation prevents proceeding without career interests

**Steps:**
1. Open http://localhost:5173
2. Click "Next" without selecting any career interests

**Expected Result:**
- Red error message appears: "Please select at least one career interest"
- User remains on Step 1
- Progress bar stays at 25%

---

### Test Case 3: Validation - Empty Skills
**Objective:** Verify validation prevents proceeding without skills

**Steps:**
1. Complete Step 1 with at least one career interest
2. Click "Next"
3. On Step 2, click "Next" without adding any skills

**Expected Result:**
- Red error message appears: "Please add at least one skill"
- User remains on Step 2
- Progress bar stays at 50%

---

### Test Case 4: Validation - No Class Year
**Objective:** Verify validation prevents proceeding without class year

**Steps:**
1. Complete Steps 1 and 2
2. On Step 3, click "Next" without selecting class year

**Expected Result:**
- Red error message appears: "Please select your class year"
- User remains on Step 3
- Progress bar stays at 75%

---

### Test Case 5: Validation - No Primary Goals
**Objective:** Verify validation prevents proceeding without goals

**Steps:**
1. Complete Steps 1, 2, and 3
2. On Step 4, click "Complete Profile" without selecting any goals

**Expected Result:**
- Red error message appears: "Please select at least one primary goal"
- User remains on Step 4
- "Complete Profile" button doesn't submit

---

### Test Case 6: Back Navigation
**Objective:** Verify data persists when navigating back

**Steps:**
1. Complete Step 1 with "Tech - Software Engineering"
2. Complete Step 2 with "Python" and "JavaScript"
3. Click "Back" button
4. Verify skills are still present
5. Click "Back" again
6. Verify career interests are still selected

**Expected Result:**
- All previously entered data is preserved
- Progress bar updates correctly
- No validation errors appear

---

### Test Case 7: Skill Management
**Objective:** Test adding, removing, and duplicate prevention

**Steps:**
1. Navigate to Step 2 (Skills)
2. Type "Python" and click "Add"
3. Try to type "Python" again and click "Add"
4. Click "JavaScript" suggestion button
5. Click "JavaScript" suggestion button again
6. Click dismiss (X) on "Python" tag

**Expected Result:**
- Step 3: Duplicate "Python" is not added
- Step 5: Duplicate "JavaScript" is not added (button shows as already selected)
- Step 6: "Python" tag is removed
- Only unique skills appear in the list

---

### Test Case 8: Multiple Career Interests Selection
**Objective:** Test selecting multiple interests across categories

**Steps:**
1. On Step 1, select:
   - Tech - Software Engineering
   - Tech - Data Science
   - Finance - Investment Banking
   - Consulting - Management Consulting
   - Healthcare - Medical Research

**Expected Result:**
- All 5 interests are checked
- Can proceed to next step
- All appear in final confirmation

---

### Test Case 9: Custom Skill Entry
**Objective:** Test entering custom skills not in suggestions

**Steps:**
1. Navigate to Step 2
2. Type "Quantum Computing" and press Enter
3. Type "Blockchain Development" and click "Add"
4. Type "Very Long Skill Name That Exceeds Normal Length To Test UI Handling" and add it

**Expected Result:**
- All custom skills are added successfully
- Tags display properly (long names might wrap or truncate)
- Skills persist through navigation

---

### Test Case 10: Mobile Responsiveness
**Objective:** Verify UI works on mobile viewport

**Steps:**
1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M or Cmd+Shift+M)
3. Select iPhone 12 Pro or similar
4. Complete the survey

**Expected Result:**
- Form is readable and usable
- Buttons are tappable
- Progress bar displays correctly
- No horizontal scrolling
- Suggestions grid adapts to narrow screen

---

## API Testing

### Test API Endpoints with curl

```bash
# 1. Health Check
curl http://localhost:3001/api/health

# Expected: {"status":"ok","message":"Server is running"}

# 2. Get Career Interests Options
curl http://localhost:3001/api/options/career-interests

# Expected: Array of 20+ interest objects

# 3. Get Skills Suggestions
curl http://localhost:3001/api/options/skills

# Expected: Object with technical and soft skills arrays

# 4. Create Profile (Valid)
curl -X POST http://localhost:3001/api/user/profile \
  -H "Content-Type: application/json" \
  -d '{
    "careerInterests": ["Tech - Software Engineering", "Finance - Investment Banking"],
    "skills": ["Python", "JavaScript", "Leadership"],
    "classYear": "Junior",
    "primaryGoals": ["Internship", "Networking"]
  }'

# Expected: 201 status, success message with userId

# 5. Create Profile (Invalid - Missing Career Interests)
curl -X POST http://localhost:3001/api/user/profile \
  -H "Content-Type: application/json" \
  -d '{
    "careerInterests": [],
    "skills": ["Python"],
    "classYear": "Junior",
    "primaryGoals": ["Internship"]
  }'

# Expected: 400 status, error: "Career interests are required"

# 6. Create Profile (Invalid - Missing Skills)
curl -X POST http://localhost:3001/api/user/profile \
  -H "Content-Type: application/json" \
  -d '{
    "careerInterests": ["Tech - Software Engineering"],
    "skills": [],
    "classYear": "Junior",
    "primaryGoals": ["Internship"]
  }'

# Expected: 400 status, error: "At least one skill is required"

# 7. Get All Profiles
curl http://localhost:3001/api/profiles

# Expected: Array of all created profiles

# 8. Get Specific Profile (replace with actual userId from step 4)
curl http://localhost:3001/api/user/profile/YOUR_USER_ID_HERE

# Expected: Profile object or 404 if not found
```

---

## Edge Cases

### Edge Case 1: Network Failure
**Steps:**
1. Stop the backend server
2. Complete the survey
3. Click "Complete Profile"

**Expected Result:**
- Error message appears
- User can retry after restarting server

### Edge Case 2: Extremely Long Input
**Steps:**
1. On Step 2, enter a skill with 500 characters
2. Add it and proceed

**Expected Result:**
- Skill is added (may be truncated in UI)
- Database stores the full value
- No crashes or errors

### Edge Case 3: Special Characters in Skills
**Steps:**
1. Add skills with special characters: "C++", "Node.js", "React/Redux", "ML/AI"

**Expected Result:**
- All skills are stored correctly
- Display properly in tags and confirmation

---

## Performance Testing

### Metric 1: Survey Completion Time
- Start timer when user begins
- Complete all 4 steps with moderate data
- Stop timer at confirmation page

**Target:** < 3 minutes (typically 1-2 minutes)

### Metric 2: API Response Time
```bash
time curl -X POST http://localhost:3001/api/user/profile \
  -H "Content-Type: application/json" \
  -d '{"careerInterests":["Tech - Software Engineering"],"skills":["Python"],"classYear":"Junior","primaryGoals":["Internship"]}'
```

**Target:** < 200ms

### Metric 3: Page Load Time
- Open DevTools Network tab
- Refresh page
- Check "Load" time

**Target:** < 2 seconds

---

## Usability Checklist

- [ ] All form labels are clear and descriptive
- [ ] Error messages are helpful and actionable
- [ ] Progress indicator accurately reflects completion
- [ ] Buttons have clear, action-oriented labels
- [ ] Form works with keyboard navigation (Tab, Enter, Space)
- [ ] Focus states are visible
- [ ] Color contrast meets WCAG standards
- [ ] Works in Chrome, Firefox, Safari
- [ ] Works on desktop and mobile
- [ ] No console errors in browser DevTools

---

## Database Verification

### View All Profiles
```bash
cd backend
sqlite3 eventus.db

# In SQLite prompt:
.mode column
.headers on
SELECT id, class_year, created_at FROM user_profiles;
.quit
```

### View Specific Profile Details
```bash
sqlite3 eventus.db "SELECT * FROM user_profiles WHERE id='PASTE_USER_ID_HERE';"
```

### Count Profiles
```bash
sqlite3 eventus.db "SELECT COUNT(*) as total_profiles FROM user_profiles;"
```

### View Recent Profiles
```bash
sqlite3 eventus.db "SELECT id, class_year, created_at FROM user_profiles ORDER BY created_at DESC LIMIT 5;"
```

---

## Automated Testing Script

Create a file `test.sh` in the project root:

```bash
#!/bin/bash

echo "🧪 Running Eventus API Tests..."

# Test health check
echo -e "\n1. Health Check:"
curl -s http://localhost:3001/api/health | jq

# Test career interests
echo -e "\n2. Career Interests (showing first 3):"
curl -s http://localhost:3001/api/options/career-interests | jq '.[0:3]'

# Test valid profile creation
echo -e "\n3. Creating Valid Profile:"
curl -s -X POST http://localhost:3001/api/user/profile \
  -H "Content-Type: application/json" \
  -d '{
    "careerInterests": ["Tech - Software Engineering"],
    "skills": ["Python", "JavaScript"],
    "classYear": "Junior",
    "primaryGoals": ["Internship", "Networking"]
  }' | jq

# Test invalid profile (no career interests)
echo -e "\n4. Testing Validation (should fail):"
curl -s -X POST http://localhost:3001/api/user/profile \
  -H "Content-Type: application/json" \
  -d '{
    "careerInterests": [],
    "skills": ["Python"],
    "classYear": "Junior",
    "primaryGoals": ["Internship"]
  }' | jq

# View all profiles
echo -e "\n5. All Profiles Count:"
curl -s http://localhost:3001/api/profiles | jq 'length'

echo -e "\n✅ Tests Complete!"
```

Make it executable:
```bash
chmod +x test.sh
./test.sh
```

---

## Success Metrics

All test cases should pass with:
- ✅ No console errors
- ✅ Proper validation messages
- ✅ Data persistence across navigation
- ✅ Successful API communication
- ✅ Correct database storage
- ✅ Responsive UI on mobile and desktop
- ✅ Completion time under 3 minutes

