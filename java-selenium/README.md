# Java + Selenium 4 + JUnit 5 Examples

Shared Maven framework for **[QAClub.io](https://qaclub.io)** Java & Selenium 4 articles.

## Prerequisites

- Java 17+
- Maven 3.9+

## Running Examples

```bash
cd java-selenium

# Run a single test class
mvn test -Dtest=RelativeLocatorsTest
mvn test -Dtest=HttpRedirects

# Run all Java Selenium examples
mvn test
```

## Layout

- `src/test/java/qaclub/TestBase.java` — Shared WebDriver setup, teardown, and failure screenshot callback.
- `src/test/java/qaclub/RelativeLocatorsTest.java` — Selenium 4 relative locators (`above`, `below`, `toLeftOf`, `toRightOf`, `near`).
- `src/test/java/qaclub/HttpRedirects.java` — HTTP redirect verification example.
- New blog articles can be placed in their own package under `src/test/java/qaclub/<articlepackage>/` extending `qaclub.TestBase`.
