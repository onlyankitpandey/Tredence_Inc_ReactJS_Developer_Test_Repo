# HR Workflow Designer

Built this workflow designer app for HR teams to visually create and test workflows like onboarding, leave approvals, and document verification. It's a React app using Next.js and React Flow - pretty straightforward once you get the hang of it.

---

## 1. Tech Stack

### What I'm Using

- **Next.js 16** with App Router - Been using this for a while, really like the file-based routing
- **React 19** - Latest version, why not
- **TypeScript** - Can't live without it now, catches so many bugs
- **React Flow** - This one's specifically for node-based graphs, perfect for workflows
- **Tailwind CSS** - Makes styling way faster than writing custom CSS
- **Axios** - For API calls, though right now it's mostly mocked
- **MSW** - Added it but haven't fully set it up yet, the mocks are just simple functions for now

### Why I Chose These

**Next.js 16**: The App Router is just cleaner than the old pages directory. Server components are nice too, though I'm not using them much in this project. The built-in optimizations are a bonus - less config work.

**React 19**: Just wanted to use the latest version. The concurrent features are nice but honestly, for this project, React 18 would've worked fine too.

**TypeScript**: This is non-negotiable for me. The amount of time it saves catching errors before runtime is worth it. Plus VS Code autocomplete is way better with types.

**React Flow**: Tried building a node editor from scratch once - never again. React Flow handles all the drag/drop, zooming, panning, edge connections. It's a bit heavy but worth it for what it does.

**Tailwind**: I know some people hate utility classes, but I can build UIs so much faster with it. The consistency is nice too - no more wondering "did I use padding-4 or padding-5 here?"

**Axios**: Fetch API is fine, but Axios interceptors are super useful for adding auth headers or handling errors globally. Plus the TypeScript support is solid.

---

## 2. Project Structure

Here's how I organized the code:

```
trdence-inc-test/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── page.tsx            # Just renders the WorkflowDesigner
│   │   ├── layout.tsx          # Root layout, has the providers
│   │   ├── globals.css         # Tailwind imports and global styles
│   │   └── favicon.ico
│   │
│   ├── features/               # Feature-based structure
│   │   └── WorkflowDesigner/   # Everything workflow-related lives here
│   │       ├── components/
│   │       │   ├── nodes/     # The actual node components for React Flow
│   │       │   │   ├── StartNode.tsx
│   │       │   │   ├── TaskNode.tsx
│   │       │   │   ├── ApprovalNode.tsx
│   │       │   │   ├── AutomatedStepNode.tsx
│   │       │   │   └── EndNode.tsx
│   │       │   │
│   │       │   ├── nodeForms/ # Forms for configuring each node type
│   │       │   │   ├── StartNodeForm.tsx
│   │       │   │   ├── TaskNodeForm.tsx
│   │       │   │   ├── ApprovalNodeForm.tsx
│   │       │   │   ├── AutomatedStepNodeForm.tsx
│   │       │   │   └── EndNodeForm.tsx
│   │       │   │
│   │       │   ├── WorkflowCanvas.tsx    # Wrapper around React Flow
│   │       │   ├── NodePalette.tsx       # Left sidebar with draggable nodes
│   │       │   ├── NodeEditPanel.tsx    # Right sidebar for editing
│   │       │   ├── WorkflowTestPanel.tsx # Modal for testing workflows
│   │       │   └── WorkflowDesigner.tsx  # Main component that ties it all together
│   │       │
│   │       └── hooks/
│   │           └── useWorkflow.ts        # All the workflow state logic
│   │
│   ├── core/
│   │   └── config/
│   │       └── api.ts          # API client and mock endpoints
│   │
│   └── shared/                 # Stuff used across the app
│       ├── components/
│       │   └── ConfirmationModal.tsx
│       ├── contexts/
│       │   └── ConfirmationContext.tsx
│       └── types/
│           └── workflow.ts    # TypeScript types/interfaces
│
├── public/                     # Static assets (mostly Next.js defaults)
├── package.json
└── tsconfig.json
```

### Why This Structure?

I went with a feature-based approach instead of organizing by file type (components/, hooks/, etc.). It's way easier to find everything related to workflows in one place. When I need to add a new feature later, I can just create a new folder under `features/` without cluttering the global folders.

The `core/` folder has app-wide stuff like the API client. `shared/` is for things that multiple features might use - like the confirmation modal or common types.

---

## 3. How It Actually Works

### The Big Picture

When you open the app:
1. Next.js loads `page.tsx` which just renders `<WorkflowDesigner />`
2. WorkflowDesigner sets up React Flow and initializes empty nodes/edges
3. You can drag nodes from the left palette onto the canvas
4. Click nodes to configure them in the right panel
5. Connect nodes by dragging from one to another
6. Test the workflow to see it execute step by step

### Adding Nodes

When you drag a node from the palette:
- The drag event carries the node type (start, task, approval, etc.)
- On drop, I calculate where on the canvas you dropped it
- `useWorkflow` hook creates a new node with a unique ID and default data
- React Flow updates and shows the new node

### Connecting Nodes

React Flow handles most of this. You click the handle on the right side of a node, drag to another node's left handle, and React Flow fires an `onConnect` callback. I just create an edge object with source and target IDs.

### Configuring Nodes

Click a node → it gets selected → the right panel shows the appropriate form based on node type. Each form component handles its own state, then calls an `onUpdate` callback when you save. The `useWorkflow` hook finds the node by ID and merges the new data.

### Testing Workflows

Click "Test Workflow" and:
1. It validates the workflow (checks for start node, end node, etc.)
2. Serializes the workflow to JSON
3. Calls the mock API which does a BFS traversal of the nodes
4. Shows you step-by-step what would execute

The mock API is pretty simple - it just walks through the nodes following the edges and generates fake execution logs. In a real app, this would hit a backend that actually runs the workflow.

### State Management

I'm using React Flow's built-in state hooks (`useNodesState`, `useEdgesState`) for the canvas. All the workflow logic is in the `useWorkflow` custom hook - keeps things organized. Form state is local to each form component.

---

## 4. Getting Started

### What You Need

- Node.js 18+ (I'm on 20, but 18 should work fine)
- npm (comes with Node)
- A code editor (VS Code is what I use)

### Setup Steps

1. **Navigate to the project folder**
   ```bash
   cd trdence-inc-test
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   This might take a minute. It's installing Next.js, React, React Flow, TypeScript, Tailwind, and a bunch of other stuff.

3. **Start the dev server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Go to `http://localhost:3000`

   You should see the workflow designer. If port 3000 is taken, Next.js will use 3001 or 3002 - check the terminal output.

### Quick Start Guide

1. **Add a Start node**: Drag "Start" from the left sidebar onto the canvas
2. **Add more nodes**: Drag Task, Approval, Automated Step, or End nodes
3. **Connect them**: Click and drag from the right handle of one node to the left handle of another
4. **Configure nodes**: Click any node to open the edit panel on the right
5. **Test it**: Click "Test Workflow" in the top bar to see it run
6. **Export**: Click "Export JSON" to download the workflow

### Available Commands

- `npm run dev` - Start dev server (what you'll use most)
- `npm run build` - Build for production
- `npm run start` - Run production build (after building)
- `npm run lint` - Check for linting errors

### If Something Breaks

**Port already in use?** Next.js will pick another port automatically. Just check what it says in the terminal.

**TypeScript errors?** Run `npm run build` to see all the errors at once. Usually it's just a missing type or wrong import.

**Module not found?** Try deleting `node_modules` and `package-lock.json`, then run `npm install` again.

**Styles not loading?** Make sure `globals.css` is imported in `layout.tsx`. Tailwind needs that import to work.

### Tips

- Hot reload works great - change a component and it updates instantly
- Use mouse wheel to zoom the canvas, drag to pan
- Click the background to deselect nodes
- The test panel shows validation errors if your workflow is invalid

---

## Features

- Drag and drop nodes onto a canvas
- 5 node types: Start, Task, Approval, Automated Step, End
- Dynamic forms for configuring each node type
- Workflow validation (checks for required nodes, connectivity, etc.)
- Test/simulate workflow execution
- Export workflow as JSON

## Architecture Notes

I tried to keep things modular:
- Feature-based folder structure (easier to scale)
- Separation of concerns (canvas logic, node logic, API logic are separate)
- TypeScript everywhere (type safety is worth it)
- Custom hooks for complex state (keeps components clean)

## Things I Want to Add Later

- [ ] Save/load workflows (probably localStorage for now, backend later)
- [ ] Workflow templates
- [ ] Undo/redo (React Flow has some support for this)
- [ ] Node grouping
- [ ] Better validation rules
- [ ] Real API integration (right now it's all mocked)
- [ ] User auth if this goes beyond a prototype

---

**Note**: This is still a prototype. For production, I'd need to add proper error handling, loading states, accessibility improvements, and security measures. But it works for demonstrating the concept!
