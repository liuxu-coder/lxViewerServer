# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

lxViewerServer is a TypeScript-based HTTP workflow server built on the nanoservice-ts framework. It provides a modular architecture for creating and executing workflows composed of reusable nodes. The server handles HTTP requests, routes them to appropriate workflows, and executes node-based processing pipelines.

## Development Commands

### Running the Server
```bash
npm run dev              # Start development server with nodemon (hot reload)
npm start                # Start production server from dist/
npm run reload           # Run directly from source with ts-node
```

### Building
```bash
npm run build            # Clean dist/, compile TypeScript, copy HTML/MD files
npm run infra:build      # Watch mode compilation with diagnostics
npm run infra:dev        # Build and run in Docker with hot reload
```

### Docker Development
```bash
# Start Docker development environment (requires shared-network)
npm run infra:dev

# Start metrics stack (Prometheus)
docker compose -f infra/metrics/docker-compose.yml up
```

## Architecture

### Core Components

**HttpTrigger** ([src/runner/HttpTrigger.ts](src/runner/HttpTrigger.ts))
- Main Express server that handles all HTTP requests
- Routes requests to workflows based on URL path
- Supports remote node execution via `x-nanoservice-execute-node` header
- Provides `/health-check` and `/metrics` endpoints
- Integrates OpenTelemetry for tracing and metrics

**Workflow System**
- Workflows are defined in [src/workflows/](src/workflows/) as TypeScript files
- Each workflow is a Step object created using the Workflow builder API
- Workflows define triggers (HTTP method/path) and a chain of node executions
- Registered in [src/Workflows.ts](src/Workflows.ts) and loaded at startup

**Node System**
- Nodes are reusable processing units implementing the NodeBase interface
- Built-in nodes: `@nanoservice-ts/api-call`, `@nanoservice-ts/if-else`
- Custom nodes in [src/nodes/examples/](src/nodes/examples/)
- Registered in [src/Nodes.ts](src/Nodes.ts) and loaded into NodeMap at startup

**Custom Routes** ([src/AppRoutes.ts](src/AppRoutes.ts))
- Express router for custom API endpoints outside the workflow system
- Currently includes `/api/nodes` and `/api/templates` routes
- Add custom Express middleware and routes here

### Request Flow

1. HTTP request arrives at Express server
2. Static files served from `public/` directory
3. Custom routes in AppRoutes checked first
4. Workflow routing: `/:workflow` or `/` paths
5. Workflow name extracted from URL path
6. HttpTrigger validates HTTP method and path against workflow trigger config
7. Context object created with request data
8. Workflow executed through node pipeline
9. Response returned with appropriate Content-Type

### Path Aliases

TypeScript path aliases configured in tsconfig.json:
- `@nodes/*` → `./src/nodes/*`
- `@src/*` → `./src/*`

## Key Patterns

### Creating a Workflow

Workflows use the Workflow builder pattern:

```typescript
import { Workflow, type Step } from "@nanoservice-ts/helper";

const step: Step = Workflow({
  name: "My Workflow",
  version: "1.0.0",
  description: "Description"
})
  .addTrigger("http", {
    method: "GET",
    path: "/my-path",
    accept: "application/json"
  })
  .addStep({
    name: "step-name",
    node: "node-identifier",
    type: "module",
    inputs: { /* node inputs */ }
  });

export default step;
```

Register in [src/Workflows.ts](src/Workflows.ts).

### Creating a Node

Nodes extend NodeBase and implement the `run()` method:

```typescript
import { NodeBase, type Context } from "@nanoservice-ts/shared";

export default class MyNode extends NodeBase {
  async run(ctx: Context): Promise<Context> {
    // Access inputs: ctx.inputs
    // Set outputs: ctx.outputs = { ... }
    return ctx;
  }
}
```

Register in [src/nodes/examples/index.ts](src/nodes/examples/index.ts) and export from [src/Nodes.ts](src/Nodes.ts).

### Node Types

- `module`: TypeScript/JavaScript nodes (default)
- `local`: Local file-based nodes
- `runtime.python3`: Python nodes (alpha)

## Environment Configuration

Copy `.env.example` to `.env.local` and configure:

- `PROJECT_NAME`: Project identifier for telemetry
- `PROJECT_VERSION`: Version for telemetry
- `PORT`: Server port (default: 4000)
- `WORKFLOWS_PATH`: Path to workflow files
- `NODES_PATH`: Path to node implementations
- `CONSOLE_LOG_ACTIVE`: Enable console logging
- `DISABLE_TRIGGER_RUN`: Set to `true` to use as module without starting server

## Observability

### Metrics
- OpenTelemetry metrics exported at `/metrics` endpoint
- Prometheus format for scraping
- Tracks workflow execution, errors, CPU, memory usage

### Tracing
- OpenTelemetry distributed tracing support
- Span created for each workflow execution
- Attributes include request ID, elapsed time, resource usage

### Logging
- DefaultLogger from `@nanoservice-ts/runner`
- Logs initialization time, request completion, errors

## Testing Workflows

Access workflows via HTTP:
```
http://localhost:4000/{workflow-name}
```

The workflow name is the key in the workflows object (without file extension).

Example: `countries-helper` workflow → `http://localhost:4000/countries-helper`

## Infrastructure

### Docker Compose
- Main service: [infra/docker-compose.yml](infra/docker-compose.yml)
- Metrics stack: `infra/metrics/`
- PostgreSQL: `infra/postgresql/`
- Milvus: `infra/milvus/`

### Docker Development Workflow
1. Run `npm run infra:build` in one terminal (TypeScript watch mode)
2. Run `npm run infra:dev` in another terminal (Docker with hot reload)
3. Changes to `dist/`, `workflows/`, or `public/` sync automatically
4. Changes to `package.json`, `tsconfig.json`, or `.env.local` trigger rebuild

## API Routes

### Template API (`/api/templates`)
Full CRUD API for template management. See [src/api/README.md](src/api/README.md) for details.

### Node API (`/api/nodes`)
API for node management and operations.

## Example Nodes

The repository includes example nodes demonstrating various capabilities:

- **Database**: `postgres-query`, `mongo-query`
- **AI/LLM**: `openai`, `mastra-agent`, `query-generator`, `dashboard-charts-generator`
- **UI Components**: `workflow-ui`, `database-ui`, `dashboard-ui`, `weather-ui`, `feedback-ui`, `image-capture-ui`
- **Data Processing**: `mapper`, `array-map`, `memory-storage`
- **File Operations**: `directory-manager`, `file-manager`, `base64-pdf`, `save-image`
- **Utilities**: `error`

See [src/nodes/examples/README.md](src/nodes/examples/README.md) for detailed examples.
