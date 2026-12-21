# Python + pytest + Playwright Examples

Shared Python automation framework for **[QAClub.io](https://qaclub.io)** articles.

## One-Time Setup

```bash
cd python-playwright
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -e .
playwright install chromium
```

## Running Examples

```bash
# Run a single article's example folder
pytest tests/<article_slug>

# Run with visible browser
pytest tests/<article_slug> --headed

# Run API-only examples
pytest -m api

# Run the entire suite
pytest
```
