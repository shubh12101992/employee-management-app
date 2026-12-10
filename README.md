# Employee Management System

A standalone Angular application for managing employee records. The UI includes a dashboard, employee list, and reactive forms for adding and editing employees. Employee data is served locally by JSON Server from `db.json`.

## Project Overview

The application is built with standalone Angular components and Angular Router. Employee CRUD requests are centralized in `EmployeeService`, which uses Angular `HttpClient` and RxJS observables. The dashboard demonstrates Angular Signals for local reactive state and derived employee metrics.

## Key Features

- Dashboard metrics for active, inactive, and total employees, with department filtering.
- Employee list with name/email filtering and employee deletion.
- Forms to add and edit employee information, including nested personal, professional, address, skills, and dynamic details fields.
- Form validation for required fields, email format, names without digits, and experience ranges.
- Employee details route that currently reads the employee ID from the route parameters.
- Local JSON Server data source configured through `db.json`.
- HTTP logging, bearer-token header, and HTTP error interceptors.
- Small Angular resource, HTTP resource, RxJS resource, and Signal Forms demonstrations in the employee feature area.

## Technology Stack

- **Angular:** `@angular/core`, `@angular/common`, and `@angular/router` version `^22.1.0`.
- **TypeScript:** `~6.0.2`.
- **RxJS:** `~7.8.0`.
- **Forms:** Angular reactive forms.
- **Development API:** `json-server` `^1.0.0-beta.15`.
- **Unit tests:** Angular CLI unit-test builder with Vitest and jsdom.
- **Build tooling:** Angular CLI / Angular build package.

## Angular Project Structure

```text
.
├── db.json                          # Local JSON Server employee records
├── public/                          # Static assets (favicon)
├── src/
│   ├── index.html                   # Browser entry document
│   ├── main.ts                      # Standalone application bootstrap
│   ├── styles.css                   # Global stylesheet
│   └── app/
│       ├── app.ts                   # Root component
│       ├── app.html                 # Root router outlet
│       ├── app.config.ts            # Router, HTTP, token, and interceptor providers
│       ├── app.routes.ts            # Top-level routes
│       ├── app.token.ts             # API_URL injection token
│       ├── auth.ts                  # Local storage token helper
│       ├── auth.interceptor.ts      # Optional bearer authorization header
│       ├── error.interceptor.ts     # HTTP error handling
│       ├── http.interceptor.ts      # Request logging and application header
│       ├── employee.model.ts        # Employee interface
│       ├── employee.ts              # EmployeeService HTTP CRUD methods
│       └── employee/
│           ├── employee.ts          # Employee feature shell and navigation
│           ├── employee.routes.ts   # Feature child routes
│           ├── dashboard/           # Dashboard, metrics, and employee cards
│           ├── employee-list/       # Employee list, search, and delete
│           ├── add-employee/        # Employee creation form
│           ├── edit-employee/       # Employee edit form
│           ├── employee-details/    # Route ID display/details page
│           ├── employy-card/        # Dashboard employee card component
│           ├── ai-summery/          # AI summary placeholder component
│           ├── signal-forms-demo/   # Signal Forms demonstration route
│           ├── http-resource-demo/  # httpResource demonstration
│           ├── resourcedemo/        # resource() demonstration
│           └── rx-resource/          # rxResource() demonstration
├── angular.json                     # Angular CLI build and test configuration
└── package.json                     # Dependencies and npm scripts
```

## Prerequisites

- Node.js and npm compatible with the project's Angular CLI and `packageManager` declaration (`npm@11.19.0`).
- A terminal with access to npm.

## Installation Steps

1. Clone the repository and enter its directory:

   ```bash
   git clone https://github.com/shubh12101992/employee-management-app.git
   cd employee-management-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

## How to Run the Application

The Angular dev server and JSON Server are separate processes. Start JSON Server first in one terminal:

```bash
npx json-server db.json --port 3000
```

The employee API URL is configured as `http://localhost:3000/employees` in `src/app/app.config.ts`. Then, in another terminal, start Angular using the script defined in `package.json`:

```bash
npm start
```

Open [http://localhost:4200](http://localhost:4200). The Angular dev server is configured to use the development build by default. To create a production build, run:

```bash
npm run build
```

## How to Run Unit Tests Using Vitest

Run the configured Angular CLI test command:

```bash
npm test
```

This invokes `ng test`; the project uses Angular's unit-test builder with Vitest dependencies. The repository does not define a separate end-to-end test script.

## Application Components and Their Responsibilities

- **`App` (`src/app/app.ts`)** — root standalone component; renders the main `RouterOutlet`.
- **`Employee` (`src/app/employee/employee.ts`)** — employee feature shell containing navigation and a nested outlet for child pages.
- **`Dashboard` (`src/app/employee/dashboard/dashboard.ts`)** — loads employees and derives counts, department options, filtered employees, and selected employee state. It includes local signal update examples and uses `EmployyCard` and `AiSummery`.
- **`EmployeeList` (`src/app/employee/employee-list/employee-list.ts`)** — loads and filters employees by name/email, tracks loading/error state, navigates to add/edit, and performs deletion.
- **`AddEmployee` (`src/app/employee/add-employee/add-employee.ts`)** — reactive form for creating employee records; supports a skills `FormArray` and conditionally adds a programming-language field for developers.
- **`EditEmployee` (`src/app/employee/edit-employee/edit-employee.ts`)** — fetches the employee selected by route ID, populates a reactive form, and submits updates.
- **`EmployeeDetails` (`src/app/employee/employee-details/employee-details.ts`)** — reads the `id` route parameter. It does not currently request or display an employee record from the service.
- **`EmployyCard` (`src/app/employee/employy-card/employy-card.ts`)** — reusable dashboard card using signal-based input, output, and model APIs.
- **`AiSummery` (`src/app/employee/ai-summery/ai-summery.ts`)** — currently a placeholder component; no AI summary logic is implemented.
- **Demonstration components** — `SignalFormsDemo`, `HttpResourceDemo`, `Resourcedemo`, and `RxResource` provide examples of Signal Forms and Angular resource APIs. The employee list embeds `HttpResourceDemo` and `Resourcedemo`.

## Routing and Navigation

Routes are configured in `src/app/app.routes.ts`. The employee feature is lazy-loaded from `src/app/employee/employee.routes.ts`.

| Route | Component / behavior |
| --- | --- |
| `/` | Redirects to `/employess/dashboard` |
| `/employess/dashboard` | `Dashboard` |
| `/employess/list` | `EmployeeList` |
| `/employess/add` | `AddEmployee` |
| `/employess/edit/:id` | `EditEmployee` |
| `/employess/:id` | `EmployeeDetails` |
| `/signal-forms-demo` | Lazy-loaded `SignalFormsDemo` |
| Any unmatched path | Redirects to `/employess/dashboard` |

The path segment is spelled `employess` in the existing route definitions and navigation links; keep that spelling when accessing these routes unless the routes are changed in code.

## State Management Using Angular Signals

The dashboard in `src/app/employee/dashboard/dashboard.ts` uses Signals for local UI state:

- `employees` stores the loaded employee array; the service's observable is subscribed to and its response is assigned with `.set()`.
- `selectedDepartment` stores the department filter.
- `computed()` derives active employees, active/inactive/total counts, departments, filtered employees, and the selected employee.
- `linkedSignal()` derives a selected employee ID from the current filtered list.
- `effect()` observes the active employee count for logging.
- `.update()` is used for local status, department, and demonstration counter changes.

These signal-based values are dashboard/component state. The employee service and the list/add/edit flows still use RxJS observables and subscriptions. The `resource()`, `httpResource()`, and `rxResource()` implementations are demonstrations; the main CRUD service is still `HttpClient` based.

## HTTP Services and Interceptors

`EmployeeService` in `src/app/employee.ts` is provided at the root and injects `HttpClient` and the `API_URL` injection token. It exposes methods for listing, creating, retrieving by ID, updating, and deleting employees. The `getEmployees()` observable retries eligible failures up to two times with a one-second delay, while excluding `401`, `403`, and `404` responses from retry.

`API_URL` is defined in `src/app/app.token.ts` and configured in `src/app/app.config.ts` as `http://localhost:3000/employees`.

The functional interceptors are registered in `app.config.ts`:

1. **`loggingInterceptor`** (`http.interceptor.ts`) logs request method and URL and adds the `X-App-Name` header.
2. **`authInterceptor`** (`auth.interceptor.ts`) reads the token from `AuthService` and adds `Authorization: Bearer <token>` when a token exists.
3. **`errorInterceptor`** (`error.interceptor.ts`) logs a message for HTTP `401` responses and rethrows the error.

`AuthService` (`auth.ts`) reads, writes, and clears an `access_token` in browser `localStorage`. The repository does not currently include a login flow or route guard; token handling is limited to this helper and the request interceptor.

## Future Enhancements

These are potential improvements, not features currently implemented:

- Add a login flow and route protection if authenticated access is required.
- Load and render the employee record on the employee details page.
- Replace browser alerts and console messages with consistent user-facing feedback.
- Move the JSON Server URL into environment-specific configuration for easier deployment.
- Add an end-to-end testing framework if browser-level tests are needed.
- Expand automated test coverage for employee CRUD and interceptor behavior.
