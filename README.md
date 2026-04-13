# Code Examples Repository

This repository contains frontend and backend code examples. It demonstrates my coding style, architectural approach and strong adherence to software development best practices and principles.

## Purpose

The goal is to showcase clean, maintainable and scalable code that reflects real-world production standards. Each example illustrates how I apply foundational programming principles and modern patterns to build robust solutions.

## Coding Philosophy

I strictly follow key software development principles:

- **SOLID**: Classes and functions are designed with single responsibility, proper abstraction and loose coupling.
- **KISS (Keep It Simple, Stupid)**: Solutions are kept straightforward and easy to understand.
- **DRY (Don’t Repeat Yourself)**: Logic is centralized and reused through modular components and hooks.
- **YAGNI (You Aren’t Gonna Need It)**: Features are implemented only when necessary, avoiding overengineering.

I also emphasize **clean architecture**, **type safety (TypeScript)**, **reusability** and **performance optimization** across all projects.

## Example Highlights

### 1. `Laravel` Backend (PHP)

Located in in `/Backend/PHP/Laravel` is built on **Laravel 12** with modern PHP 8.2+ features and follows Laravel **best practices**:

- Uses **Spatie packages** for advanced functionality: `laravel-data` (DTOs), `laravel-medialibrary`, `laravel-permission`, `laravel-activitylog` and `laravel-sluggable`.
- Implements Domain-Driven Design with clear separation: Models, Actions, Services, DTOs, Enums and Policies.
- Leverages Laravel's service container and Eloquent ORM for clean, testable code.
- Structured folder organization (`app/Actions`, `app/Services`, `app/DTO`) promoting scalability.
- Includes JWT authentication (`tymon/jwt-auth`) and Swagger API documentation (`darkaonline/l5-swagger`).

This backend reflects strong adherence to SOLID, DRY and KISS — modular and production-ready.

### 2. `ModalWindow` Component (Frontend)

Located in `/Frontend/React/components/ModalWindow`, this modal system shows a flexible, extensible design:

- Built on top of Ant Design but enhanced with custom behavior and extensibility.
- Supports searching, multiselection, dynamic content and custom components via props.
- Allows complete UI replacement (e.g., custom search input, list item, or button).
- Uses TypeScript interfaces for type safety and clear contract definition.
- Implements infinite scroll support via `useInfiniteScroll` hook.

This component emphasizes KISS, DRY and SRP (Single Responsibility Principle) — it provides a clean, reusable foundation that reduces duplication and promotes modular design, while remaining open for extension.

### 3. `TableRenderer` Component (Frontend)

Located in `/Frontend/React/components/TableRenderer`, this component exemplifies modern React best practices:

- Built with `@tanstack/react-table` for flexible, performant data handling.
- Encapsulates common logic (filtering, sorting, pagination, expansion) while allowing full UI customization.
- Uses dedicated hooks like `useFetchDataListTable`, `useTableColumnFilters` and `useTableExpandedRows` to separate concerns.
- Promotes reusability and reduces duplication across views.
- Applies immutability, controlled state and proper memoization (`useMemo`) for optimal performance.

This implementation reflects SOLID and DRY principles by abstracting logic into composable units and ensuring each part has a single, well-defined purpose.

### 4. `StepForm` Component (Frontend)

Located in `/Frontend/React/components/StepForm`, this multi-step form implementation demonstrates structured form handling in React:

- Built with **React Hook Form** and **Valibot** for efficient, type-safe validation.
- Implements a modular step architecture (`ImportStepUploadFile`, `ImportStepMapper`, etc.), each with single responsibility.
- Uses dynamic validation schemas that adapt per step, ensuring relevance and correctness.
- Centralizes validation logic in reusable schemas, promoting DRY and testability.
- Exposes imperative methods like `requestNextStep` via `useImperativeHandle` for clean parent-child communication.

This approach reflects SOLID and KISS principles — it’s simple, extensible and avoids unnecessary complexity while supporting complex data flows.

### 5. `pho-api` Module (Frontend)

Located in `/Frontend/React/modules/pho-api`, this pre-hooks era API module showcases early patterns for managing side effects and state:

- A promise-based middleware system that dispatches lifecycle actions (`onStart`, `onSuccess`, `onFailure`, `onFinish`).
- Automatic synchronization of API responses with both component state and Redux store.
- Declarative API calls with configurable callbacks, reducing boilerplate.
- Designed for class components and Redux, reflecting scalable architecture before hooks.

Though legacy, this pattern demonstrates thoughtful abstraction, clear separation of concerns and a maintainable design that effectively managed side effects in a pre-hooks environment.

## Summary

These examples reflect my commitment to writing clean, professional-grade code across frontend and backend. I focus on creating maintainable, scalable systems that balance flexibility with simplicity, always guided by established **best practices** and **design principles**.