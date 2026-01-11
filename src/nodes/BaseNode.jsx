import { Handle, Position } from "reactflow"

const BaseNode = ({ title, color }) => {
  return (
    <div className={`bg-white border-l-4 ${color} rounded shadow px-4 py-2 min-w-40`}>
      <div className="font-semibold text-sm mb-2">{title}</div>

      <Handle type="target" position={Position.Left} className="bg-blue-500" />
      <Handle type="source" position={Position.Right} className="bg-green-500" />
    </div>
  )
}

export default BaseNode
