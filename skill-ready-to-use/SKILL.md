# AI Test Automation Skill

## Overview
Transform manual web testing into automated Playwright tests using AI. This skill accepts natural language, videos, or documents as input and generates production-ready test scripts through a standardized Gherkin-based workflow.

**Key Innovation**: Uses Claude's built-in capabilities - zero external LLM API costs.

## When to Use
- Create tests from natural language: "Test login with valid/invalid credentials"
- Convert screen recordings to automated tests
- Generate tests from requirement documents
- Maintain tests when UI changes (self-healing)
- Build comprehensive test coverage without manual coding

## Core Workflow

### 1. Input → Analysis
```
User provides:
  • Natural language description
  • Screen recording video
  • Requirement document
  • URL for exploration

Claude extracts:
  • Test scenarios
  • User actions (click, type, navigate)
  • Expected outcomes (assertions)
  • Test data and edge cases
```

### 2. Analysis → Standardization
```
Generate Gherkin Feature:
  Feature: User Login
    Scenario: Successful login
      Given I am on the login page
      When I enter valid credentials
      Then I should see the dashboard

Generate JSON Metadata:
  {
    "test_id": "TC_LOGIN_001",
    "selectors": {...},
    "test_data": {...}
  }
```

### 3. Standardization → Code
```
Generate Playwright Test:
  test('Successful login', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[data-testid="username"]', 'user@test.com');
    await page.fill('[data-testid="password"]', 'password123');
    await page.click('[data-testid="login-btn"]');
    await expect(page).toHaveURL(/.*dashboard/);
  });
```

### 4. Code → Execution
```
Run tests:
  npx playwright test
  
Generate reports:
  ✅ 5 passed
  ❌ 1 failed (with screenshot)
  
Self-heal if needed:
  Update broken selectors → Re-run
```

## Project Structure

When you use this skill, Claude creates:

```
test-project/
├── package.json              # Dependencies
├── playwright.config.ts      # Configuration
├── features/                 # Gherkin specs (human-readable)
│   └── login.feature
├── tests/                    # Playwright tests (executable)
│   └── login.spec.ts
├── metadata/                 # Test metadata (JSON)
│   └── login.json
└── reports/                  # Test reports
    ├── index.html
    └── screenshots/
```

## Usage Examples

### Example 1: Natural Language
**You say:**
```
Create a registration test:
- Fill name, email, password
- Accept terms
- Verify confirmation email
```

**Claude creates:**
- ✅ registration.feature (Gherkin)
- ✅ registration.spec.ts (Playwright)
- ✅ Complete project setup
- ✅ Ready to run

**Time**: ~2 minutes

### Example 2: Video Recording
**You do:**
1. Record 30-second video of checkout
2. Upload to Claude
3. Say "Convert to test"

**Claude generates:**
- ✅ Multi-step test scenario
- ✅ Data-driven examples
- ✅ Error handling
- ✅ Complete assertions

**Time**: ~5 minutes

### Example 3: Execute Tests
**You say:**
```
Run the login tests
```

**Claude shows:**
```
Running tests...

✅ Successful login (3.2s)
✅ Wrong password (2.8s)
❌ Account locked (timeout)

2/3 passed (67%)

Would you like me to fix the failing test?
```

### Example 4: Self-Healing
**You say:**
```
Yes, fix it
```

**Claude does:**
1. Analyzes failure
2. Inspects current page
3. Finds new selector
4. Updates test code
5. Re-runs: ✅ Now passing!

## Technical Details

### Tools Used
- **Claude**: Natural language & vision analysis, code generation
- **Desktop Commander**: File ops, process management
- **bash_tool**: Execute Playwright commands
- **Playwright**: Test execution & reporting

### Selector Strategy
1. `[data-testid="button"]` ← Most stable
2. `page.getByRole('button', {name: 'Submit'})` ← Accessible
3. `button:has-text("Submit")` ← Good for buttons/links
4. `.btn-primary` ← CSS fallback

### Smart Waiting
- `networkidle` for AJAX-heavy pages
- `domcontentloaded` for static pages
- Explicit waits for dynamic elements
- Auto-retry up to 3 times

## Best Practices

### For Users
✅ Be specific about expected outcomes
✅ Mention edge cases and error scenarios
✅ Provide test URLs and accounts
✅ Review generated tests before production
✅ Ask developers for data-testid attributes

### For Test Quality
✅ Independent tests (no dependencies)
✅ Clean state before each test
✅ Meaningful assertions (check actual values)
✅ Avoid hardcoded waits
✅ Descriptive test names

### For Maintenance
✅ Use version control (Git)
✅ Keep Playwright updated
✅ Monitor and fix flaky tests
✅ Update feature files with changes

## Advanced Features

### Data-Driven Testing
```gherkin
Scenario Outline: Login variations
  When I login as "<user>" with "<pass>"
  Then I see "<message>"
  
  Examples:
    | user  | pass     | message   |
    | admin | admin123 | Dashboard |
    | user  | user123  | Home      |
```

### Page Object Model
```typescript
class LoginPage {
  constructor(private page: Page) {}
  
  async login(username: string, password: string) {
    await this.page.fill('[data-testid="username"]', username);
    await this.page.fill('[data-testid="password"]', password);
    await this.page.click('[data-testid="login-btn"]');
  }
}
```

### CI/CD Integration
Generates GitHub Actions workflow for automated testing on every push.

## Troubleshooting

### Flaky Tests
- Enable `networkidle` wait strategy
- Use data-testid selectors
- Add explicit waits for animations
- Check for timing issues

### Broken Selectors
- Request stable data-testid attributes
- Use role-based selectors
- Enable self-healing mode
- Implement multiple selector fallbacks

### Slow Execution
- Enable parallel mode
- Use headless browser
- Optimize test data setup
- Run only changed tests in CI

## Limitations
- Video quality affects accuracy
- Complex gestures may need manual refinement
- Local execution only (not cloud-scale)
- Test credentials must be for test environments

## Success Metrics
High-quality test suite:
- ✅ Pass rate > 95%
- ✅ Execution < 5 minutes
- ✅ Flakiness < 5%
- ✅ Clear failure messages

## Support Resources
- See `references/` for detailed guides
- Check `examples/` for working samples
- Ask Claude: "How do I test [scenario]?"

## Version
- v1.0.0 (2025-01-15)
- Compatible: Claude Desktop, Playwright 1.40+, Node.js 18+

---

**Get started**: "Create a test for [your feature]"

For detailed workflows, see `references/workflows.md`
For code templates, see `templates/`
For examples, see `examples/`
