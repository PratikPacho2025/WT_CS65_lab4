import { useState } from "react";
import Header from "./components/Header";
import StudentForm from "./components/StudentForm";
import Table from "./components/Table";
import ResultSummary from "./components/ResultSummary";

function App() {
  const initialSubjects = [
    {
      code: "CS201",
      name: "Data Structures",
      mse: "",
      ese: "",
      credits: 4,
    },
    {
      code: "CS202",
      name: "Computer Networks",
      mse: "",
      ese: "",
      credits: 4,
    },
    {
      code: "CS203",
      name: "Database Management System",
      mse: "",
      ese: "",
      credits: 4,
    },
    {
      code: "CS204",
      name: "Object Oriented Programming",
      mse: "",
      ese: "",
      credits: 4,
    },
  ];

  const [student, setStudent] = useState({
    prn: "",
    semester: "III",
    branch: "Computer Engineering",
  });

  const [subjects, setSubjects] = useState(initialSubjects);

  const [showResult, setShowResult] = useState(false);

  const handleStudentChange = (e) => {
    const { name, value } = e.target;

    setStudent({
      ...student,
      [name]: value,
    });
  };

  const handleMarksChange = (index, field, value) => {
    const updatedSubjects = [...subjects];

    if (value === "") {
      updatedSubjects[index][field] = "";
    } else {
      let numberValue = Number(value);

      if (field === "mse" && numberValue > 30) {
        numberValue = 30;
      }

      if (field === "ese" && numberValue > 70) {
        numberValue = 70;
      }

      if (numberValue < 0) {
        numberValue = 0;
      }

      updatedSubjects[index][field] = numberValue;
    }

    setSubjects(updatedSubjects);
  };

  const calculateTotal = (subject) => {
    const mse = Number(subject.mse) || 0;
    const ese = Number(subject.ese) || 0;

    return mse + ese;
  };

  const calculateGrade = (total) => {
    if (total >= 90) return { grade: "O", point: 10 };
    if (total >= 80) return { grade: "A+", point: 9 };
    if (total >= 70) return { grade: "A", point: 8 };
    if (total >= 60) return { grade: "B+", point: 7 };
    if (total >= 50) return { grade: "B", point: 6 };
    if (total >= 40) return { grade: "C", point: 5 };

    return { grade: "F", point: 0 };
  };

  const getProcessedSubjects = () => {
    return subjects.map((subject) => {
      const total = calculateTotal(subject);
      const result = calculateGrade(total);

      return {
        ...subject,
        total,
        grade: result.grade,
        point: result.point,
      };
    });
  };

  const processedSubjects = getProcessedSubjects();

  const calculateSGPA = () => {
    let totalCredits = 0;
    let totalPoints = 0;

    processedSubjects.forEach((subject) => {
      totalCredits += subject.credits;
      totalPoints += subject.point * subject.credits;
    });

    if (totalCredits === 0) return 0;

    return (totalPoints / totalCredits).toFixed(2);
  };

  const calculatePercentage = () => {
    const totalMarks = processedSubjects.reduce(
      (sum, subject) => sum + subject.total,
      0
    );

    const maximumMarks = subjects.length * 100;

    return ((totalMarks / maximumMarks) * 100).toFixed(2);
  };

  const getOverallResult = () => {
    const failed = processedSubjects.some(
      (subject) => subject.grade === "F"
    );

    return failed ? "FAIL" : "PASS";
  };

  const handleGenerateResult = () => {
    if (!/^\d{8}$/.test(student.prn)) {
      alert("PRN must contain exactly 8 digits.");
      return;
    }

    for (let subject of subjects) {
      if (subject.mse === "" || subject.ese === "") {
        alert("Please enter MSE and ESE marks for all subjects.");
        return;
      }
    }

    setShowResult(true);
  };

  const handleReset = () => {
    setStudent({
      prn: "",
      semester: "III",
      branch: "Computer Engineering",
    });

    setSubjects(initialSubjects);
    setShowResult(false);
  };

  return (
    <div className="app">
      <Header />

      <main className="container">
        <section className="page-title">
          <h1>Semester Result Preparation</h1>
          <p>
            Computer Engineering - Academic Result Calculator
          </p>
        </section>

        <StudentForm
          student={student}
          onChange={handleStudentChange}
        />

        <section className="card">
          <div className="card-header">
            <h2>Subject Marks</h2>
            <span className="marks-info">
              MSE 30% + ESE 70%
            </span>
          </div>

          <Table
            subjects={subjects}
            onMarksChange={handleMarksChange}
          />
        </section>

        <div className="button-section">
          <button
            className="generate-btn"
            onClick={handleGenerateResult}
          >
            Generate Result
          </button>

          <button
            className="reset-btn"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>

        {showResult && (
          <div id="result-section">
            <ResultSummary
              student={student}
              subjects={processedSubjects}
              sgpa={calculateSGPA()}
              percentage={calculatePercentage()}
              overallResult={getOverallResult()}
            />

            <div className="print-section">
              <button
                className="print-btn"
                onClick={() => window.print()}
              >
                Print Result
              </button>
            </div>
          </div>
        )}
      </main>

      <footer>
        <p>
          © 2026 VIT Computer Engineering | Semester Result Preparation
        </p>
      </footer>
    </div>
  );
}

export default App;