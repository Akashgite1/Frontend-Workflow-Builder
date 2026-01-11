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

const colorMap = {
  trigger: "border-green-500",
  action: "border-blue-500",
  condition: "border-yellow-500",
}

const Workflow = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])

  const navigate = useNavigate()

  // ✅ handlers MUST be inside component
  // const updateNodeLabel = useCallback((id, value) => {
  //   setNodes((nds) =>
  //     nds.map((node) =>
  //       node.id === id
  //         ? { ...node, data: { ...node.data, label: value } }
  //         : node
  //     )
  //   )
  // }, [])

  // const deleteNode = useCallback((id) => {
  //   setNodes((nds) => nds.filter((node) => node.id !== id))
  //   setEdges((eds) =>
  //     eds.filter((edge) => edge.source !== id && edge.target !== id)
  //   )
  // }, [])

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    []
  )

  const handleLogout = () => {
    logoutUser()
    navigate("/")
  }

  const addNode = (type) => {
    const nodeId = getId()

    const newNode = {
      id: nodeId,
      type,
      position: { x: 250, y: Math.random() * 400 },
      data: {
        label: `${type} node`,
        color: colorMap[type],
      },
    }

    setNodes((nds) => [...nds, newNode])
  }

  // ✅ Inject handlers into nodes (runtime only)
  // useEffect(() => {
  //   setNodes((nds) =>
  //     nds.map((node) => ({
  //       ...node,
  //       data: {
  //         ...node.data,
  //         onLabelChange: updateNodeLabel,
  //         onDelete: deleteNode,
  //       },
  //     }))
  //   )
  // }, [updateNodeLabel, deleteNode])

  // ✅ Load workflow
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("workflow"))
    if (!saved) return

    setNodes(saved.nodes || [])
    setEdges(saved.edges || [])
  }, [])

  // ✅ Save workflow (SERIALIZABLE ONLY)
  useEffect(() => {
    const cleanNodes = nodes.map(({ id, type, position, data }) => ({
      id,
      type,
      position,
      data: {
        label: data.label,
        color: data.color,
      },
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
