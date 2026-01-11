import { Handle, Position, useReactFlow } from "reactflow"

const BaseNode = ({ id, data }) => {
  const { setNodes, setEdges } = useReactFlow()

  const onLabelChange = (value) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === id
          ? { ...node, data: { ...node.data, label: value } }
          : node
      )
    )
  }

  const onDelete = () => {
    setNodes((nds) => nds.filter((node) => node.id !== id))
    setEdges((eds) =>
      eds.filter((edge) => edge.source !== id && edge.target !== id)
    )
  }

  return (
    <div
      className={`relative border-l-4 ${data.color} bg-white rounded-lg shadow px-3 py-2 min-w-40`}
    >
      <input
        className="w-full text-sm font-medium bg-transparent border-none focus:outline-none"
        value={data.label}
        placeholder="Enter text..."
        onChange={(e) => onLabelChange(e.target.value)}
      />

      <Handle type="target" position={Position.Left} className="bg-gray-600" />
      <Handle type="source" position={Position.Right} className="bg-gray-600" />

      <button
        onClick={onDelete}
        className="absolute top-1 right-1 text-xs text-red-500"
      >
        ✕
      </button>
    </div>
  )
}

export default BaseNode
