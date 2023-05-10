# Unit Test

### Getting Started

1. Install Package
2. Configuring Jest
3. File Structure
4. Test Coverage
5. Run Test

## 1. Install package

**Install jest**: Jest simplifies the process of writing, executing, and maintaining tests for your JavaScript or TypeScript applications. It promotes a developer-friendly testing experience with its intuitive API, comprehensive feature set, and robust ecosystem support.

```bash
pnpm add --save-dev jest
```

**Install @types/jest**: By installing @types/jest, you enhance your testing workflow by enabling type checking, improving developer productivity, and ensuring better integration between TypeScript and Jest. It helps you write more robust and maintainable tests by catching errors early and providing a smoother development experience.

```bash
pnpm add --save-dev @types/jest
```

**Install ts-jest**: Ts-jest is a powerful tool for working with TypeScript in Jest. It provides compilation capabilities, TypeScript testing support, and flexible configuration options to optimize the testing process and display source code in test results.

```bash
pnpm add --save-dev ts-jest
```

**Install jest-environment-jsdom**: Using jest-environment-jsdom helps you create a test environment that can interact with the DOM, perform DOM-related tests, and ensure compatibility between your JavaScript code and a real browser environment during testing.

```bash
pnpm add --save-dev jest-environment-jsdom
```

**Install @testing-library/jest-dom**: @testing-library/jest-dom extends the capabilities of DOM testing and provides utilities to facilitate easier and clearer unit testing, while leveraging the benefits of the Testing Library approach.

```bash
pnpm add --save-dev @testing-library/jest-dom
```

**Install @testing-library/react**: @testing-library/react simplifies the process of testing React components by providing a user-friendly API and utilities that promote best testing practices and improve the readability and maintainability of unit tests.

```bash
pnpm add --save-dev @testing-library/react @testing-library/react-hooks
```

**Install @testing-library/user-event**: By using @testing-library/user-event, you can write more comprehensive and realistic tests for your React components, ensuring that they behave correctly in response to user interactions. It enhances the effectiveness of your unit tests and helps uncover potential issues or bugs related to user interactions.

```bash
pnpm add --save-dev @testing-library/user-event
```

## 2. Configuring Jest

Create folder to contain test config files

- **jest.config.mis**: Config to excute all test
- **jest.config.ci.mis**: Config to run test in CI/CD environment
- **jest.config.integration.mis**: Config to run integration test
- **jest.config.local.mis**: Config to run test in local environment
- **jest.config.unit.mis**: Config to run unit test

### Config Detail

Here are some commonly used configuration options in Jest:

- **testEnvironment**: Specifies the environment in which tests are executed. It can be set to 'jsdom' for browser-like environment, 'node' for Node.js environment, or you can use a custom environment.

- **testMatch**: An array of glob patterns specifying the test file paths. Jest will search for files that match these patterns to execute the tests.

- **setupFiles**: An array of setup files that are run before executing the tests. You can use these files to configure the testing environment, set up mocks, or import necessary dependencies.

- **transform**: A configuration object that defines how to transform different types of files before running tests. Jest uses transformers to handle file types that are not natively supported by JavaScript, such as TypeScript, Babel, or CSS.

- **collectCoverage**: Specifies whether to collect test coverage information or not. Set it to true to enable coverage collection.

- **moduleDirectories**: Specify the directories that Jest will use to search for modules when we import them in our test files.

These are just a few examples of the available configuration options in Jest. You can refer to the [Jest documentation](https://jestjs.io/docs/configuration) for a complete list of options and their descriptions.

## 3. File Structure

- If we write unit tests for the component, we can let the test file be provided with the corresponding component file.

```
helpers
|--src
  |--context
    |--AuthProvider
      |--AuthProvider.test.tsx
```

- If we are writing unit tests for functions, we should create a corresponding file for each function and collect them into a \_**\_tests\_\_** file which is placed at the same level as the file to write the test.

```
helpers
|--src
  |--context
    |--RBAC
      |--utils
        |--__tests__
          |--findMatchingPermissions.test.tsx
          |--formatPermissionsForRequest.test.tsx
          |--generateAllowedAction.test.tsx
          |--generateResultsObject.test.tsx
          |--hasPermissions.test.tsx
```

## 4. Test Coverage

- In unit testing with Jest, coverage is a feature that measures the extent to which the code is tested by the tests. It provides information about the percentage of the source code that has been covered during the test execution.

- When running tests with coverage enabled, Jest tracks the executed lines of code and calculates the percentage of code coverage. The results are presented in a report, indicating the coverage ratio of the project.

- The goal of coverage in unit testing with Jest is to achieve the highest possible coverage to ensure thorough code testing and prevent potential bugs. Through the coverage report, developers can identify untested portions of the code and enhance corresponding test cases to ensure the integrity and reliability of the application.

- By utilizing the coverage feature in unit testing with Jest, it helps ensure code quality and enhances the trustworthiness of the application, while providing insights for improving test coverage and strengthening the test suite.

## 5. Run Test

Run test with env CI/CD

```bash
pnpm test:ci
```

Run integration test

```bash
pnpm test:integration
```

Run test with env local

```bash
pnpm test:local
```

Run unit test

```bash
pnpm test:unit
```
