# OpenPMO
An early-stage, open-source project and portfolio management toolkit for independent PMO professionals and small teams.

## Quick start
Serve this directory using `python -m http.server 8000` and visit `http://localhost:8000`, or deploy the static files using GitHub Pages.

## Features (v0.1)
- Portfolio counts and at-risk indicator
- Project, risk, dependency and milestone registers
- Record creation, status updates and deletion
- Browser-local persistence and CSV export

## Limitations
This is a single-user prototype. No backend, authentication, collaboration, AI integration, budget tracking or Gantt scheduling is implemented. Data is stored locally in the browser; export regularly. Do not enter confidential information on shared devices.

## Roadmap
Project relationships, schedule and budget baselines, executive reports, accessibility improvements, automated tests, optional AI-assisted summaries and secure multi-user storage.

## Contributing
Open an issue describing the problem or submit a pull request. Use synthetic data in examples. No proprietary employer information should be included.

## Manual smoke test
Create a record in each register, change its status to At risk, reload, verify persistence and counts, export CSV, then delete a record. Verify the count decreases.

## License
MIT.
