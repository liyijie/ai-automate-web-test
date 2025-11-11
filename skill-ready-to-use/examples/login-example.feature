Feature: User Login
  As a registered user
  I want to log into my account
  So that I can access my dashboard

  Background:
    Given I am on the login page

  @smoke @happy-path
  Scenario: Successful login with valid credentials
    When I enter username "user@example.com"
    And I enter password "SecurePass123"
    And I click the login button
    Then I should be redirected to the dashboard
    And I should see a welcome message

  @negative
  Scenario: Login fails with invalid password
    When I enter username "user@example.com"
    And I enter password "wrongpassword"
    And I click the login button
    Then I should see an error message "Invalid credentials"
    And I should remain on the login page

  @validation
  Scenario: Login button disabled with empty fields
    When I leave the username field empty
    And I leave the password field empty
    Then the login button should be disabled
