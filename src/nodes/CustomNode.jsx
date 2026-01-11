import { Handle, Position } from "reactflow"

const CustomNode = ({ data }) => {
  return (
    <div className="bg-white border rounded-lg shadow-md px-4 py-2 min-w-37.5">
      <div className="font-semibold text-sm mb-2">{data.label}</div>

      {/* Input */}
      <Handle
        type="target"
        position={Position.Left}
        className="w-2 h-2 bg-blue-500"
      />

      {/* Output */}
      <Handle
        type="source"
        position={Position.Right}
        className="w-2 h-2 bg-green-500"
      />
    </div>
  )
}

export default CustomNode
