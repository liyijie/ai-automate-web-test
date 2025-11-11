# Gherkin Feature Template

Feature: {Feature Name}
  As a {user role}
  I want to {goal}
  So that {benefit}

  Background:
    Given {common precondition}

  @smoke @priority-high
  Scenario: {Happy path scenario name}
    Given {precondition}
    When {action}
    And {another action}
    Then {expected result}
    And {another expected result}

  @negative @priority-medium
  Scenario: {Error scenario name}
    Given {precondition}
    When {invalid action}
    Then {error message displayed}

  @data-driven
  Scenario Outline: {Scenario with multiple data sets}
    Given {precondition}
    When {action with <parameter>}
    Then {result with <expected>}

    Examples:
      | parameter | expected |
      | value1    | result1  |
      | value2    | result2  |
