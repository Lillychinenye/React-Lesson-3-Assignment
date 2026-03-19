export default function StudentHeader({ name, studentId, overallAverage }) {
    const getStatus = () => {
        if (overallAverage >= 75) return "Honour Roll";
        if (overallAverage < 50) return "Needs Improvement";
        return null;
    };

    const status = getStatus();

    return (
        <div style={{ marginBottom: "30px" }}>
            <h1>{name}</h1>
            <h3>ID: {studentId}</h3>

            <p>Average: {overallAverage.toFixed(2)}/100</p>

            {status === "Honour Roll" && (
                <p style={{ color: "gold", fontWeight: "bold" }}>
                    Honour Roll
                </p>
            )}

            {status === "Needs Improvement" && (
                <p style={{ color: "red", fontWeight: "bold" }}>
                    Needs Improvement
                </p>
            )}
        </div>
    );
}