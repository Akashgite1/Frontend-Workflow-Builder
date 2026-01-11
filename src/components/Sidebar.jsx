const Sidebar = ({ onAddNode }) => {
    const nodes = [
        { type: "trigger", label: "Trigger" },
        { type: "action", label: "Action" },
        { type: "condition", label: "Condition" },
    ]

    return (
        <div className="w-56 border-r p-3 bg-gray-50">
            <h2 className="font-bold mb-3">Nodes</h2>
            {nodes.map((node) => (
                <button
                    key={node.type}
                    onClick={() => onAddNode(node.type)}
                    className="w-full mb-2 px-3 py-2 bg-white border rounded hover:bg-gray-100 text-left"
                >
                    {node.label}
                </button>
            ))}
        </div>
    )
}

export default Sidebar
