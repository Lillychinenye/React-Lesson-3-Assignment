import { useState } from "react";

export default function SubjectCard({ subject, grade, teacher }) {
    const [expanded, setExpanded] = useState(false);

    const isPass = grade >= 50;

    const cardStyle = {
        borderLeft: `8px solid ${isPass ? "green" : "red"}`,
        padding: "15px",
        marginBottom: "15px",
        borderRadius: "8px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    };

    return (
        <div style={cardStyle}>
            <h3>{subject}</h3>
            <p>
                Grade: {grade}/100{" "}
                {isPass ? (
                    <span style={{ color: "green", fontWeight: "bold" }}>Pass</span>
                ) : (
                    <span style={{ color: "red", fontWeight: "bold" }}>Fail</span>
                )}
            </p>

            <button onClick={() => setExpanded(!expanded)}>
                {expanded ? "Hide Teacher" : "Show Teacher"}
            </button>

            {expanded && <p>Teacher: {teacher}</p>}
        </div>
    );
}