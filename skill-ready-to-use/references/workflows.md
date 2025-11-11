# Detailed Workflows

## Workflow 1: Natural Language to Test

### User Input
"Test login functionality with valid and invalid credentials"

### Step-by-Step Process

1. **Intent Analysis**
   ```
   Claude identifies:
   - Feature: Login
   - Scenarios: 2 (success + failure)
   - Actions: navigate, fill username, fill password, click button
   - Assertions: URL change, error message
   ```

2. **Generate Gherkin**
   ```gherkin
   Feature: User Login
     Background:
       Given I am on the login page
     
     Scenario: Successful login
       When I enter valid credentials
       And I click login button
       Then I should see the dashboard
     
     Scenario: Invalid password
       When I enter invalid password
       And I click login button
       Then I should see error message
   ```

3. **Generate Playwright Code**
   ```typescript
   test.describe('User Login', () => {
     test.beforeEach(async ({ page }) => {
       await page.goto('https://example.com/login');
     });

     test('Successful login', async ({ page }) => {
       await page.fill('[data-testid="username"]', 'test@example.com');
       await page.fill('[data-testid="password"]', 'password123');
       await page.click('[data-testid="login-btn"]');
       await expect(page).toHaveURL(/.*dashboard/);
     });

     test('Invalid password', async ({ page }) => {
       await page.fill('[data-testid="username"]', 'test@example.com');
       await page.fill('[data-testid="password"]', 'wrongpass');
       await page.click('[data-testid="login-btn"]');
       await expect(page.locator('.error')).toBeVisible();
     });
   });
   ```

4. **Project Setup** (if first time)
   - Create directory structure
   - Run `npm init -y`
   - Run `npm install -D @playwright/test`
   - Run `npx playwright install`
   - Generate playwright.config.ts

5. **Ready to Execute**

---

## Workflow 2: Video to Test

### User Input
[Uploads video showing: navigate → fill form → submit → verify]

### Step-by-Step Process

1. **Video Analysis**
   ```
   Frame 1 (0:00): Browser opens to /signup
   Frame 5 (0:02): Click username field
   Frame 8 (0:03): Type "john@example.com"
   Frame 12 (0:05): Click password field
   Frame 15 (0:06): Type (masked)
   Frame 20 (0:08): Click submit button
   Frame 25 (0:10): Page changes to /welcome
   ```

2. **Action Sequence Extraction**
   ```json
   [
     {"action": "navigate", "url": "/signup"},
     {"action": "click", "element": "username input"},
     {"action": "type", "element": "username", "value": "john@example.com"},
     {"action": "click", "element": "password input"},
     {"action": "type", "element": "password", "value": "***"},
     {"action": "click", "element": "submit button"},
     {"action": "assert", "type": "url", "expected": "/welcome"}
   ]
   ```

3. **Convert to Gherkin & Code**
   (Same as Workflow 1)

---

## Workflow 3: Execute Tests

### User Command
"Run the login tests"

### Execution Steps

1. **Locate Tests**
   ```bash
   find tests/ -name "*login*.spec.ts"
   # Result: tests/login.spec.ts
   ```

2. **Execute with Playwright**
   ```bash
   npx playwright test tests/login.spec.ts --reporter=html,json
   ```

3. **Parse Results**
   ```json
   {
     "total": 3,
     "passed": 2,
     "failed": 1,
     "duration": 12500,
     "failures": [{
       "test": "Account locked",
       "error": "Timeout waiting for selector",
       "screenshot": "reports/failure-1.png"
     }]
   }
   ```

4. **Display Summary**
   ```
   ✅ Successful login (3.2s)
   ✅ Invalid password (2.8s)
   ❌ Account locked (timeout)
   
   2/3 passed (67%)
   Screenshot: [View]
   ```

---

## Workflow 4: Self-Healing

### Trigger
Test fails with selector error

### Healing Steps

1. **Detect Failure**
   ```
   Error: Timeout 30000ms exceeded
   Selector: '.submit-button'
   ```

2. **Analyze Page**
   ```typescript
   // Re-run test in headed mode
   // Capture page at failure point
   // Extract current DOM structure
   ```

3. **Find Alternatives**
   ```typescript
   // Old (broken): '.submit-button'
   // Candidates found:
   // 1. '[data-testid="login-submit"]' ✅ Best
   // 2. 'button:has-text("Login")' ✅ Good
   // 3. '.btn-primary' ⚠️ Weak
   ```

4. **Update Code**
   ```diff
   - await page.click('.submit-button');
   + await page.click('[data-testid="login-submit"]');
   ```

5. **Verify Fix**
   - Re-run test
   - ✅ Test passes
   - Commit changes

---

## Workflow 5: Project Setup

### First-Time Setup

1. **Create Structure**
   ```bash
   mkdir -p test-project/{features,tests,metadata,reports}
   cd test-project
   ```

2. **Initialize Node**
   ```bash
   npm init -y
   ```

3. **Install Playwright**
   ```bash
   npm install -D @playwright/test
   npx playwright install
   ```

4. **Generate Config**
   ```typescript
   // playwright.config.ts
   export default defineConfig({
     testDir: './tests',
     fullyParallel: true,
     retries: 2,
     reporter: 'html',
     use: {
       baseURL: 'https://example.com',
       trace: 'on-first-retry',
       screenshot: 'only-on-failure',
     },
   });
   ```

5. **Create README**
   ```markdown
   # Test Automation Project
   
   ## Run Tests
   npm test
   
   ## View Reports
   npx playwright show-report
   ```

---

## Common Patterns

### Pattern 1: Form Submission
```gherkin
Given I am on the contact form
When I fill all required fields
And I submit the form
Then I should see a success message
```

### Pattern 2: Navigation Flow
```gherkin
Given I am logged in
When I navigate to profile
And I click edit button
And I update my email
And I save changes
Then I should see updated email
```

### Pattern 3: Error Handling
```gherkin
Given I am on the payment page
When I enter invalid card number
And I click pay button
Then I should see validation error
And the button should be disabled
```

### Pattern 4: Data-Driven
```gherkin
Scenario Outline: Search functionality
  When I search for "<term>"
  Then I should see "<count>" results
  
  Examples:
    | term    | count |
    | laptops | 50    |
    | phones  | 30    |
```

---

## Decision Trees

### When to Use Which Approach?

```
Is it a simple query?
├─ Yes → Natural language input
└─ No → Is there a video?
    ├─ Yes → Video input
    └─ No → Document input
```

### Which Selector to Use?

```
Does element have data-testid?
├─ Yes → Use data-testid (most stable)
└─ No → Does it have unique text?
    ├─ Yes → Use text selector
    └─ No → Does it have semantic role?
        ├─ Yes → Use role selector
        └─ No → Use CSS selector (last resort)
```

---

## Tips for Success

1. **Start Simple**: Begin with basic flows, then add complexity
2. **Iterate Quickly**: Run tests early and often
3. **Review Generated Code**: Understand what AI created
4. **Provide Feedback**: Tell Claude what works and what doesn't
5. **Use Version Control**: Track changes to tests over time
