# EmployeeService

`EmployeeService` is the application's HTTP access point for employee records. It uses Angular's `HttpClient` to make requests and returns RxJS `Observable`s. The service is registered with `providedIn: 'root'`, so Angular provides it application-wide.

The service injects:

- `HttpClient` to send HTTP requests.
- `API_URL`, an injection token containing the base URL used for employee collection requests.

The service does not subscribe to requests itself. A component should inject the service and subscribe to the returned observable; the request runs when the observable is subscribed to. Components should handle errors in their subscription.

## Public methods

| Method | Argument | Return type | Behavior |
|---|---|---|---|
| `getEmployees()` | None | `Observable<Employee[]>` | Sends `GET` to `API_URL` and returns the employee list. It retries up to two times, waiting one second before retrying. HTTP errors with status `401`, `403`, or `404` are not retried. |
| `addEmployee(employee)` | `Omit<Employee, 'id'>` | `Observable<Employee>` | Sends `POST` to `API_URL` with the employee data, excluding `id`, and returns the created employee. |
| `getEmployeeById(id)` | `string` | `Observable<Employee>` | Sends `GET` to `${API_URL}/${id}` and returns that employee. |
| `updateEmployee(id, employee)` | `string`, `Employee` | `Observable<Employee>` | Sends `PUT` to `${API_URL}/${id}` with the supplied employee and returns the updated employee. |
| `deleteEmployee(id)` | `string` | `Observable<void>` | Sends `DELETE` to `${API_URL}/${id}`. The observable is typed to emit no response value. |

`Employee` is the shape declared in `employee.model.ts`; its `status` is typed as `'Active' | 'Inactive'`.

## Component usage

Inject `EmployeeService` into a component and subscribe to a method's observable. For example, the dashboard loads the employee list and stores it in its signal:

```ts
this.employeeService.getEmployees().subscribe({
  next: employees => this.employees.set(employees),
  error: error => console.error(error),
});
```

The same pattern can be used with the other methods: provide the required argument, then handle the returned data in `next` and request failures in `error`. For example, `addEmployee` requires an employee without an `id`, while `updateEmployee` requires both the target `id` and an `Employee`.

All HTTP failures are surfaced through the observable's error channel. Apart from the retry behavior in `getEmployees()`, the service does not transform or handle errors.
