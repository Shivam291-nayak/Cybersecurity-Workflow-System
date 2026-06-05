import React from "react";

function StatusBadge({ status }) {

    const colors = {
        submitted: "#f59e0b",
        accepted: "#3b82f6",
        completed: "#22c55e",
        rejected: "#ef4444"
    };

    return (
        <span
            style={{
                background: colors[status] || "#64748b",
                color: "white",
                padding: "6px 12px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "600"
            }}
        >
            {status}
        </span>
    );
}

export default StatusBadge;