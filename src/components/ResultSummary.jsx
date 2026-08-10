export default function ResultSummary({
  student,
  subjects,
  sgpa,
  percentage,
  overallResult,
}) {
  return (
    <section className="result-card">

      <div className="result-heading">

        <div>
          <h2>SEMESTER RESULT</h2>
          <p>Computer Engineering</p>
        </div>

        <div
          className={
            overallResult === "PASS"
              ? "pass-badge"
              : "fail-badge"
          }
        >
          {overallResult}
        </div>

      </div>

      <div className="result-for">
        <strong>Result for PRN: {student.prn}</strong>
      </div>

      <div className="student-result-info">

        <div>
          <span>PRN</span>
          <strong>{student.prn}</strong>
        </div>

        <div>
          <span>Branch</span>
          <strong>{student.branch}</strong>
        </div>

        <div>
          <span>Semester</span>
          <strong>{student.semester}</strong>
        </div>

      </div>

      <div className="result-table-container">

        <table className="final-table">

          <thead>
            <tr>
              <th>Code</th>
              <th>Subject</th>
              <th>Credits</th>
              <th>Total</th>
              <th>Grade</th>
              <th>Grade Point</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {subjects.map((subject) => (

              <tr key={subject.code}>

                <td>{subject.code}</td>

                <td>{subject.name}</td>

                <td>{subject.credits}</td>

                <td>{subject.total}/100</td>

                <td>
                  <span
                    className={
                      subject.grade === "F"
                        ? "grade-f"
                        : "grade"
                    }
                  >
                    {subject.grade}
                  </span>
                </td>

                <td>{subject.point}</td>

                <td>
                  {subject.grade === "F" ? (
                    <span className="status-fail">
                      FAIL
                    </span>
                  ) : (
                    <span className="status-pass">
                      PASS
                    </span>
                  )}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="summary-grid">

        <div className="summary-box">
          <span>Total Subjects</span>
          <strong>{subjects.length}</strong>
        </div>

        <div className="summary-box">
          <span>Total Marks</span>

          <strong>
            {subjects.reduce(
              (sum, subject) => sum + subject.total,
              0
            )}
            /{subjects.length * 100}
          </strong>
        </div>

        <div className="summary-box">
          <span>Percentage</span>
          <strong>{percentage}%</strong>
        </div>

        <div className="summary-box highlight">
          <span>SGPA</span>
          <strong>{sgpa}</strong>
        </div>

      </div>

      <div className="grading-system">

        <h3>Grading System</h3>

        <div className="grade-list">

          <span>O : 90-100</span>
          <span>A+ : 80-89</span>
          <span>A : 70-79</span>
          <span>B+ : 60-69</span>
          <span>B : 50-59</span>
          <span>C : 40-49</span>
          <span>F : Below 40</span>

        </div>

      </div>

      <div className="result-note">

        <p>
          <strong>Note:</strong> MSE contributes 30 marks
          and ESE contributes 70 marks to the final
          subject score.
        </p>

      </div>

    </section>
  );
}
