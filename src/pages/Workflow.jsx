import { useNavigate } from "react-router-dom"
import { logoutUser } from "../utils/auth.js"
import { useCallback, useEffect } from "react"
import Sidebar from "../components/Sidebar.jsx"

import TriggerNode from "../nodes/TriggerNode.jsx"
import ActionNode from "../nodes/ActionNode.jsx"
import ConditionNode from "../nodes/ConditionNode.jsx"

import ReactFlow, {
  addEdge,
  useEdgesState,
  useNodesState,
  Controls,
  Background,
} from "reactflow"
import "reactflow/dist/style.css"

let id = 0
const getId = () => `node_${id++}`

const nodeTypes = {
  trigger: TriggerNode,
  action: ActionNode,
  condition: ConditionNode,
}

const Workflow = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])

  const navigate = useNavigate()

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    []
  )

  const handleLogout = () => {
    logoutUser()
    navigate("/login")
  }

  const addNode = (type) => {
    const newNode = {
      id: getId(),
      type,
      position: { x: 250, y: Math.random() * 400 },
      data: {},
    }
    setNodes((nds) => [...nds, newNode])
  }

  // ✅ Load workflow
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("workflow"))
    if (saved) {
      setNodes(saved.nodes || [])
      setEdges(saved.edges || [])
    }
  }, [])

  // ✅ Save workflow safely
  useEffect(() => {
    const cleanNodes = nodes.map(({ id, type, position, data }) => ({
      id,
      type,
      position,
      data,
    }))

    const cleanEdges = edges.map(
      ({ id, source, target, sourceHandle, targetHandle }) => ({
        id,
        source,
        target,
        sourceHandle,
        targetHandle,
      })
    )

    localStorage.setItem(
      "workflow",
      JSON.stringify({ nodes: cleanNodes, edges: cleanEdges })
    )
  }, [nodes, edges])

  return (
    <div className="h-screen w-screen">
      {/* Top Bar */}
      <div className="p-3 border-b flex justify-between items-center">
        <h1 className="font-bold text-lg">Workflow Builder</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Logout
        </button>
      </div>

      {/* Canvas */}
      <div className="flex h-[calc(100vh-56px)]">
        <Sidebar onAddNode={addNode} />
        <div className="flex-1">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView
          >
            <Background />
            <Controls />
          </ReactFlow>
        </div>
      </div>
    </div>
  )
}

export default Workflow
