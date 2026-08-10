# 🌌 3D Interactive Showcase
### By Micael Bissoni

<div align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png" width="45" alt="React logo" />
  <img src="https://upload.wikimedia.org/wikipedia/commons/3/3f/Three.js_Icon.svg" width="45" alt="Three.js logo" />
  <h3>A modern monorepo showcasing cutting-edge 3D web experiences</h3>
</div>

<p align="center">
  Built with <strong>React</strong>, <strong>Three.js</strong>, <strong>Oimo Physics</strong>, and <strong>Nx</strong>.
</p>

---

## 🚀 About the Project

This project is a sophisticated, interactive 3D web showcase. It leverages the power of **Three.js** for rendering and **Oimo** for robust physics simulations, all integrated within a **React** frontend. The architecture relies on an **Nx Monorepo**, allowing for scale, speed, and clean code separation following Domain-Driven Design (DDD) and Microfrontend concepts.

### 🌟 Key Features

- **Immersive 3D Environments:** High-performance WebGL rendering with Three.js.
- **Physics Engine Integration:** Realistic object interactions powered by Oimo.js.
- **Device Controls:** Support for custom device motion and interaction controls.
- **Scalable Architecture:** Nx workspace powering atomic design and scalable module boundaries.
- **Modern Tooling:** Lightning-fast builds with Vite, Swc, and comprehensive testing with Cypress & Jest.

## 🛠 Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **3D Graphics:** [Three.js](https://threejs.org/)
- **Physics:** [Oimo](http://lo-th.github.io/Oimo.js/)
- **Build System:** [Nx](https://nx.dev/) & [Vite](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** SCSS

## 📦 Getting Started

Follow these steps to get the project up and running locally.

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` or `pnpm`

### Installation

1. Clone the repository:
   ```bash
   git clone git@github.com:micael-bissoni/showcase.git
   ```
2. Navigate into the project directory:
   ```bash
   cd showcase
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

To start the local development server (with HTTPS configured):
```bash
npm run serve
```
Alternatively, to run the primary application through Nx:
```bash
npx nx serve case-1
```

## 🏗 Architecture & Guidelines

This repository follows strict rules for maintaining code quality and scalability:

- **Atomic Design:** UI components are structured atomically (Atoms, Molecules, Organisms).
- **Domain-Driven Design (DDD):** Business logic and state are encapsulated within domain-specific boundaries.
- **Test-Driven Development (TDD):** New features should be accompanied by relevant unit (Jest) or e2e (Cypress) tests.
- **Git Flow:** Adhere to standard Git Flow practices. Commits should be atomic and feature branches must be linked to specific task IDs.

## 🧪 Testing

Run unit tests across the workspace:
```bash
npx nx run-many --target=test --all
```

Run end-to-end tests:
```bash
npx nx run-many --target=e2e --all
```

## 🤝 Contributing

When contributing to this repository, please ensure that you:
1. Create a branch tied to a specific task ID (e.g., `feature/TASK-123-add-physics`).
2. Adhere to clean code principles.
3. Write tests for your implementations.
4. Do not use `any` types in TypeScript.

---
*Powered by [Nx](https://nx.dev) — Smart, Fast and Extensible Build System.*
