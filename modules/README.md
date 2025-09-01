# Modular Content Script Structure

This directory contains the modularized content script functionality, separated into distinct modules for better maintainability and reusability.

## Directory Structure

```
modules/
├── shared/
│   └── utils.ts              # Shared utilities for DOM manipulation
├── invoice-generator/
│   └── index.ts              # Invoice form filling functionality
├── autofill-onlinejobs/
│   └── index.ts              # Online jobs autofill functionality
├── index.ts                  # Main orchestrator
└── README.md                 # This file
```

## Modules

### Shared Utils (`shared/utils.ts`)
Contains common utilities used across modules:
- `waitForElement()`: Waits for DOM elements to appear
- `fillFormField()`: Helper to fill form fields with proper event dispatching

### Invoice Generator (`invoice-generator/index.ts`)
Handles invoice form filling functionality:
- `fillInvoiceForm()`: Fills invoice form fields
- `defaultInvoiceData`: Default invoice data object
- `initializeInvoiceForm()`: Initializes invoice form filling

### Autofill Online Jobs (`autofill-onlinejobs/index.ts`)
Handles autofilling job application forms:
- `autofillOnlineJobs()`: Autofills onlinejobs.ph application form
- `defaultApplicationData`: Default application data
- `initializeAutofillOnlineJobs()`: Initializes autofill functionality

### Main Orchestrator (`index.ts`)
Routes functionality based on URL and handles message communication:
- `ContentScriptOrchestrator`: Singleton class that manages routing
- `routeByUrl()`: Routes to appropriate handler based on current URL
- `handleMessage()`: Handles messages from popup

## Usage

The main content script (`entrypoints/content.ts`) imports the orchestrator and uses it to:
1. Route to appropriate functionality based on URL
2. Handle messages from the popup
3. Initialize the correct module for the current page

## Adding New Modules

To add a new module:
1. Create a new directory in `modules/`
2. Create an `index.ts` file with your module's functionality
3. Import shared utilities from `../shared/utils`
4. Add routing logic to the orchestrator in `modules/index.ts`
5. Update the main content script if needed

## Benefits

- **Separation of Concerns**: Each module handles a specific functionality
- **Reusability**: Shared utilities can be used across modules
- **Maintainability**: Easier to maintain and update individual modules
- **Testability**: Each module can be tested independently
- **Scalability**: Easy to add new modules without affecting existing ones 