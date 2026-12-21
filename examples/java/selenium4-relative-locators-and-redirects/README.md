# Selenium 4: Relative Locators & HTTP Redirects

> **Blog Post:** [QAClub.io](https://qaclub.io)

## Problem Solved

Demonstrates Selenium 4 features in Java with JUnit 5:
- **Relative Locators** (`RelativeLocatorsTest.java`) — locating elements relative to other elements (`above`, `below`, `toLeftOf`, `toRightOf`, `near`).
- **HTTP Redirects** (`HttpRedirects.java`) — verifying redirect behavior with Selenium 4.

## Prerequisites

- Java 17+
- Maven 3.9+

## Quick Start

```bash
# Download only this example (optional)
npx degit bhavik009/qaclub-examples/examples/java/selenium4-relative-locators-and-redirects selenium4-example
cd selenium4-example

# Run the tests
mvn test
```

## What's Inside

- `pom.xml` — Standalone Maven project using Selenium 4 and JUnit 5.
- `src/test/java/qaclub/TestBase.java` — Shared WebDriver lifecycle setup.
- `src/test/java/qaclub/RelativeLocatorsTest.java` — Selenium 4 relative locator tests.
- `src/test/java/qaclub/HttpRedirects.java` — HTTP redirect verification test.
