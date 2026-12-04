# Project guidance

## Overview

This repository contains a Node.js backend for managing accounts and saved repositories. It uses JavaScript ES modules, Express, and JSON-file persistence.

## Project layout

- `app.js` creates the Express app, configures CORS and JSON parsing, registers API routes, optionally serves `FRONTEND_DIR`, and starts the server.
- `controller/accountController.js` validates request data and maps HTTP requests to service operations.
- `services/accountServices.js` contains account/repository operations and reads or writes the account JSON file.
- `models/Account.js` defines the account data shape.
- The account file defaults to `data/accounts.json` and can be changed with `ACCOUNT_FILE`.

## Working conventions

- Keep HTTP concerns and request validation in the controller; keep persistence and business rules in the service; keep the account shape in the model.
- Preserve the existing ES module syntax and route response conventions.
- Validate and normalize incoming data before persisting it. Preserve compatibility with repository entries previously stored as strings.
- Commit account data, passwords, credentials, or other private information.
- Avoid unrelated changes when modifying a specific feature.
  - If unrelated changes do occur, explain in detail why It's needed to be there
    - unrelated changes can include
      - A new function
      - A new import
      - Modifying old code to be able that work but is more complex than needed to

## Running the service

- Install dependencies with `npm install`.
- Start the server with `npm start` (`node app.js`). The default port is `9004`; `PORT` overrides it.
- The package's `test` script is currently a placeholder and exits with an error; no automated test suite is configured.

## API surface

The routes are mounted at both `/` and `/ddiaz11/api`:

- `POST /account`
- `GET /account/:accountId`
- `PUT /account/:accountId`
- `GET /account/:accountId/languages`
- `GET /account/:accountId/repositories`
- `POST /account/:accountId/repositories`
- `PUT /account/:accountId/repositories/:repositoryId`
- `GET /accounts`
- `DELETE /account/:accountId`

The current CORS configuration allows requests without an `Origin`, local development origins, the configured Chronos host, and `FRONTEND_ORIGIN`.
