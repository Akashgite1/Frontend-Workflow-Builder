# Demanual AI – Frontend Workflow Builder

A simple frontend application built as part of the **Frontend Developer Assignment** for Demanual AI.

The project includes:
- Authentication flow (Login / Register)
- A protected 2D workflow builder
- Draggable, connectable nodes inspired by tools like **n8n** and **LangFlow**
- Persistent workflow state using browser storage

---

## 🚀 Live Demo
🔗 **Netlify Deployment:** https://frontend-workflow-builder.netlify.app/

## 📦 GitHub Repository
🔗 **Repository:** https://github.com/Akashgite1/Frontend-Workflow-Builder.git

---

## 🛠 Tech Stack

- **React** (Vite)
- **Tailwind CSS**
- **React Flow** – node-based workflow canvas
- **React Router DOM**
- **LocalStorage** (mock authentication & persistence)

---

## ✨ Features

### 🔐 Authentication
- Login and Register pages
- User data stored in `localStorage`
- Protected workflow route
- Logout functionality

### 🧩 Workflow Builder
- 2D canvas for building workflows
- Sidebar with multiple node types:
    - Trigger Node
    - Action Node
    - Condition Node
- Draggable nodes
- Input & output ports
- Connect nodes visually with edges
- Edges update automatically when nodes move
- Zoom, pan, and controls provided by React Flow

### 💾 Persistence
- Workflow state (nodes & edges) is saved to `localStorage`
- Workflow is restored on page refresh

---

## 📁 Project Structure
```
src/
├── components/
│   ├── Auth/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── ProtectedRoute.jsx
│   ├── Workflow/
│   │   ├── WorkflowBuilder.jsx
│   │   ├── NodeSidebar.jsx
│   │   └── CustomNode.jsx
│   └── Layout/
│       └── Navbar.jsx
├── pages/
│   ├── AuthPage.jsx
│   ├── WorkflowPage.jsx
│   └── NotFound.jsx
├── hooks/
│   └── useAuth.js
├── utils/
│   ├── storage.js
│   └── nodeTypes.js
├── styles/
│   └── globals.css
├── App.jsx
└── main.jsx
public/
package.json
vite.config.js
tailwind.config.js
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Akashgite1/Frontend-Workflow-Builder.git
cd Frontend-Workflow-Builder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production
```bash
npm run build
```

---

## 📖 Usage

1. **Register** a new account or **Login** with existing credentials
2. Navigate to the **Workflow Builder**
3. Drag nodes from the sidebar onto the canvas
4. Connect nodes by dragging from output ports to input ports
5. Use **Zoom**, **Pan**, and **Controls** to navigate the canvas
6. Your workflow is **automatically saved** to browser storage

---

## 🔧 Configuration

All configuration is in `vite.config.js` and `tailwind.config.js`. No environment variables required for mock authentication.

---

## 📝 License

This project is part of the Demanual AI assignment. All rights reserved.

---

## 💬 Support

For questions or issues, please create an issue in the GitHub repository.

