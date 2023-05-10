# Unit Test

- Install jest
  - Jest is a popular JavaScript testing framework that provides a complete solution for testing applications. Here is a summary of its main features:
    - Test Runner: Jest acts as a test runner, allowing you to execute tests and collect their results. It provides a command-line interface (CLI) to run tests easily.
    - Assertion Library: Jest includes an assertion library that enables you to make assertions and validate expected outcomes in your tests. It offers a wide range of built-in assertion functions for common assertions.
    - Mocking and Spying: Jest provides powerful mocking capabilities, allowing you to mock dependencies, functions, and modules within your tests. You can create mock implementations, define return values, and track function calls using spies.
    - Snapshot Testing: Jest supports snapshot testing, which allows you to capture the output of a component or data structure and compare it against a stored snapshot. This helps detect unexpected changes in the output of your code.
    - Code Coverage: Jest can generate code coverage reports, indicating which parts of your code are covered by tests. It measures the percentage of code that is executed during testing, helping you identify areas that lack proper test coverage.
    - Parallel Execution: Jest has built-in support for parallel test execution, which can significantly speed up the test suite's execution time. It automatically distributes the tests across multiple processes, maximizing the utilization of available resources.
    - Configuration: Jest offers a flexible configuration system that allows you to customize various aspects of the testing environment. You can configure test match patterns, define test environments, set up test-specific modules, and more.
    - Integration with Babel and TypeScript: Jest seamlessly integrates with Babel and TypeScript, enabling you to write tests using modern JavaScript features or TypeScript syntax. It handles the compilation and transformation of your code, making it compatible with the testing environment.
    - Extensibility: Jest provides a plugin system that allows you to extend its functionality with custom matchers, reporters, and other plugins. You can leverage existing community plugins or develop your own to meet specific testing needs.
  - Overall, Jest simplifies the process of writing, executing, and maintaining tests for your JavaScript or TypeScript applications. It promotes a developer-friendly testing experience with its intuitive API, comprehensive feature set, and robust ecosystem support.
- Install ts-jest

  - ts-jest is a tool used in Jest to support TypeScript testing. Here is a summary of its main features:
    - TypeScript Compilation: ts-jest allows Jest to compile TypeScript source code into JavaScript before running the tests. This ensures that TypeScript code is executed during the testing process.
    - TypeScript Testing Support: ts-jest provides features and methods to support writing tests with TypeScript. It automatically loads TypeScript declarations (based on your tsconfig.json file) to help Jest understand TypeScript types and elements in your test code.
    - Source Code Support in Test Results: ts-jest allows you to display the original TypeScript source code in the test results instead of just showing the compiled JavaScript code. This helps you easily read and review the source code during the testing process.
    - Flexible Configuration: ts-jest offers powerful configuration options to customize the compilation and testing process. You can customize how ts-jest handles TypeScript files, set up a separate tsconfig.json for testing, enable source code viewing mode, and more.
  - In summary, ts-jest is a powerful tool for working with TypeScript in Jest. It provides compilation capabilities, TypeScript testing support, and flexible configuration options to optimize the testing process and display source code in test results.

- Install jest-environment-jsdom

  - jest-environment-jsdom is a testing environment provided by Jest that allows running tests in a JavaScript DOM environment based on JSDOM. Here is a summary of its main functionality:
    - Create a DOM environment: jest-environment-jsdom creates a virtual DOM environment using the JSDOM library. This enables you to perform DOM-related tests such as accessing and manipulating HTML elements, handling events, modifying the content and attributes of elements, and more.
    - Provide DOM API: jest-environment-jsdom provides a set of DOM-like APIs to interact with the DOM during testing. This includes functions like document.querySelector, document.createElement, element.addEventListener, and other DOM-related functions.
    - Support browser features: jest-environment-jsdom provides a testing environment that closely resembles a real browser environment. It supports important browser features such as CSS selectors, HTML parsing, event handling, storage, and browser history.
    - Synchronization and event handling: jest-environment-jsdom provides synchronization capabilities to handle events during testing. You can test application responses based on events like mouse clicks, key presses, or AJAX requests.
    - Integration with Jest: jest-environment-jsdom seamlessly integrates with Jest and is used as an option for the test environment in the Jest configuration file. This allows you to run tests in a DOM environment similar to a browser during unit and integration testing.
  - Using jest-environment-jsdom helps you create a test environment that can interact with the DOM, perform DOM-related tests, and ensure compatibility between your JavaScript code and a real browser environment during testing.

- Install @testing-library/jest-dom
  - The @testing-library/jest-dom package provides additional custom matchers and utilities for Jest and @testing-library/react to work with the DOM in unit tests. The main functionalities of @testing-library/jest-dom include:
    - Extended Matchers: It offers extended matchers such as toHaveTextContent, toBeVisible, toHaveStyle, and more to check attributes, styles, and states of elements within the DOM.
    - DOM Interactions: It provides utilities like fireEvent and userEvent to simulate interactions such as click, type, hover, etc., in order to test component responses.
    - Improved Readability: It supports writing more readable test cases that closely resemble natural language, ensuring clarity and maintainability of the unit tests.
    - Compatibility with Testing Library: It is designed to work well with Testing Library, a popular and effective approach for testing React components.
  - In summary, @testing-library/jest-dom extends the capabilities of DOM testing and provides utilities to facilitate easier and clearer unit testing, while leveraging the benefits of the Testing Library approach.
- Install @testing-library/react

  - Component Rendering: It provides a render function to render React components in a virtual DOM environment for testing. This allows you to interact with and assert the behavior of the rendered components.
    - Component Rendering: It provides a render function to render React components in a virtual DOM environment for testing. This allows you to interact with and assert the behavior of the rendered components.
    - Accessing Elements: It offers various methods like getByTestId, getByText, and queryByRole to easily select elements within the rendered component for testing purposes.
    - User Interactions: It provides utilities like fireEvent and userEvent to simulate user interactions with the components, such as clicking buttons, typing into input fields, and navigating through the UI.
    - Assertions: It offers a wide range of assertion methods like expect, toHaveTextContent, toBeInTheDocument, and more to verify the expected behavior and state of the rendered components.
    - React-Specific Testing Features: It supports React-specific testing features like working with component props, context, and hooks, enabling comprehensive testing of React components.
    - Integration with Jest: It seamlessly integrates with the Jest testing framework and works well with other testing utilities like @testing-library/jest-dom to enhance the testing experience.
  - In summary, @testing-library/react simplifies the process of testing React components by providing a user-friendly API and utilities that promote best testing practices and improve the readability and maintainability of unit tests.

- Install @testing-library/user-event

  - The @testing-library/user-event package is an extension of @testing-library/react that provides additional utilities for simulating user interactions with React components in a more realistic and intuitive way. Its main functionalities include:
    - Realistic User Interactions: It offers a set of methods that simulate user interactions with components, such as typing text, selecting options from dropdowns, clicking buttons, checking checkboxes, and more. These interactions closely mimic how a real user would interact with the application.
    - Accessibility and Event Simulation: It ensures that the simulated events closely resemble real browser behavior, including handling events like focus, blur, input events, and form submissions. This helps ensure that the components behave correctly and triggers the appropriate event handlers.
    - Complex Interactions: It provides support for complex user interactions like keyboard shortcuts, copy-paste actions, drag-and-drop operations, and navigating through menus. This allows you to thoroughly test components that involve intricate user interactions.
    - Easy-to-Use API: It offers a simple and intuitive API that aligns with how users interact with components. The methods provided by @testing-library/user-event are designed to be easy to understand and use, reducing the boilerplate code required for testing.
    - Integration with Testing Library: It seamlessly integrates with @testing-library/react and other Testing Library utilities. You can combine the user event simulations with rendering components and accessing elements using the selectors provided by @testing-library/react.
  - By using @testing-library/user-event, you can write more comprehensive and realistic tests for your React components, ensuring that they behave correctly in response to user interactions. It enhances the effectiveness of your unit tests and helps uncover potential issues or bugs related to user interactions.

- Install @types/jest
  - The @types/jest package is a type declaration package specifically designed for Jest, the JavaScript testing framework. Its main functionalities include:
    - Type Definitions: It provides comprehensive type definitions for Jest, including the different functions, objects, and configuration options used in Jest test files. These type definitions enable static type checking in your test code, helping to catch potential errors and providing better IDE support.
    - Improved Developer Experience: With the @types/jest package, your IDE or code editor can provide autocompletion, intelligent suggestions, and documentation for Jest-specific functions and objects. This enhances the developer experience and helps write Jest tests more efficiently.
    - Integration with TypeScript: If you're using TypeScript in your project, the @types/jest package ensures that your Jest test files are correctly type-checked. It allows you to write type-safe tests, catch type-related errors during development, and benefit from the advantages of static typing.
    - Compatibility with Jest Ecosystem: The @types/jest package is designed to be compatible with the Jest ecosystem, including plugins, matchers, and other related packages. It ensures that the type definitions are aligned with the specific versions of Jest and its associated libraries, providing accurate type information.
    - Community-Maintained: @types/jest is maintained by the TypeScript community, which ensures regular updates and compatibility with the latest versions of Jest. It benefits from community contributions, bug fixes, and improvements, making it a reliable resource for typing Jest tests.
  - By installing @types/jest, you enhance your testing workflow by enabling type checking, improving developer productivity, and ensuring better integration between TypeScript and Jest. It helps you write more robust and maintainable tests by catching errors early and providing a smoother development experience.

# Config Digiconsol Core

- Create folder to contain test config files

  - jest.config.mis: config to excute all test
  - jest.config.ci.mis: config to run test in CI/CD environment
  - jest.config.integration.mis: config to run integration test
  - jest.config.local.mis: config to run test in local environment
  - jest.config.unit.mis: config to run unit test

## Config Detail

- Here are some commonly used configuration options in Jest:

* testEnvironment: Specifies the environment in which tests are executed. It can be set to 'jsdom' for browser-like environment, 'node' for Node.js environment, or you can use a custom environment.

* testMatch: An array of glob patterns specifying the test file paths. Jest will search for files that match these patterns to execute the tests.

* setupFiles: An array of setup files that are run before executing the tests. You can use these files to configure the testing environment, set up mocks, or import necessary dependencies.

* transform: A configuration object that defines how to transform different types of files before running tests. Jest uses transformers to handle file types that are not natively supported by JavaScript, such as TypeScript, Babel, or CSS.

* collectCoverage: Specifies whether to collect test coverage information or not. Set it to true to enable coverage collection.

* moduleDirectories: specify the directories that Jest will use to search for modules when we import them in our test files.

- These are just a few examples of the available configuration options in Jest. You can refer to the [Jest documentation](https://jestjs.io/docs/configuration) for a complete list of options and their descriptions.

## File Structure

- If we write unit tests for the component, we can let the test file be provided with the corresponding component file.

- If we are writing unit tests for functions, we should create a corresponding file for each function and collect them into a **test** file which is placed at the same level as the file to write the test.

## Test coverage

- In unit testing with Jest, coverage is a feature that measures the extent to which the code is tested by the tests. It provides information about the percentage of the source code that has been covered during the test execution.

- When running tests with coverage enabled, Jest tracks the executed lines of code and calculates the percentage of code coverage. The results are presented in a report, indicating the coverage ratio of the project.

- The goal of coverage in unit testing with Jest is to achieve the highest possible coverage to ensure thorough code testing and prevent potential bugs. Through the coverage report, developers can identify untested portions of the code and enhance corresponding test cases to ensure the integrity and reliability of the application.

- By utilizing the coverage feature in unit testing with Jest, it helps ensure code quality and enhances the trustworthiness of the application, while providing insights for improving test coverage and strengthening the test suite.

## Run test

- pnpm test:ci -> run test with env CI/CD
- pnpm test:integration -> run integration test
- pnpm test:local -> run test with env local
- pnpm test:unit -> run unit test
