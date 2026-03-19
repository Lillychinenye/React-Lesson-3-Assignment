import { useState } from "react";
import SubjectCard from "./components/SubjectCard";
import StudentHeader from "./components/StudentHeader";

export default function App() {
    const studentName = "John Doe";
    const studentId = "STU2025001";

    const [searchQuery, setSearchQuery] = useState("");

    // Hardcoded subject data
    const subjects = [
        { id: 1, subject: "Mathematics", grade: 85, teacher: "Mr Smith" },
        { id: 2, subject: "English", grade: 72, teacher: "Mrs Adams" },
        { id: 3, subject: "Physics", grade: 45, teacher: "Dr Brown" },
        { id: 4, subject: "Chemistry", grade: 90, teacher: "Dr White" },
        { id: 5, subject: "Biology", grade: 60, teacher: "Mrs Green" }
    ];

    // Calculate average
    const total = subjects.reduce((sum, s) => sum + s.grade, 0);
    const overallAverage = total / subjects.length;

    // Filter subjects by search
    const filteredSubjects = subjects.filter((s) =>
        s.subject.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div style={{ padding: "30px", maxWidth: "600px", margin: "auto" }}>
            <StudentHeader
                name={studentName}
                studentId={studentId}
                overallAverage={overallAverage}
            />

            {/* Search Input */}
            <input
                type="text"
                placeholder="Search subjects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginBottom: "20px"
                }}
            />

            {/* Subject Cards */}
            {filteredSubjects.length === 0 ? (
                <p>No subjects found</p>
            ) : (
                filteredSubjects.map((sub) => (
                    <SubjectCard
                        key={sub.id}
                        subject={sub.subject}
                        grade={sub.grade}
                        teacher={sub.teacher}
                    />
                ))
            )}
        </div>
    );
}