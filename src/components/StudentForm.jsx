export default function StudentForm({ student, onChange }) {
  return (
    <section className="card">
      <div className="card-header">
        <h2>Student Information</h2>
      </div>

      <div className="student-grid">



        <div className="form-group">
          <label>PRN</label>

          <input
            type="text"
            name="prn"
            value={student.prn}
            onChange={(e) => {
              const value = e.target.value;

              if (/^\d{0,8}$/.test(value)) {
                onChange(e);
              }
            }}
            placeholder="Enter 8 digit PRN"
            maxLength="8"
          />

          <small>PRN must contain exactly 8 digits</small>
        </div>

        <div className="form-group">
          <label>Branch</label>

          <input
            type="text"
            value={student.branch}
            readOnly
          />
        </div>

        <div className="form-group">
          <label>Semester</label>

          <select
            name="semester"
            value={student.semester}
            onChange={onChange}
          >
            <option value="I">I</option>
            <option value="II">II</option>
            <option value="III">III</option>
            <option value="IV">IV</option>
            <option value="V">V</option>
            <option value="VI">VI</option>
            <option value="VII">VII</option>
            <option value="VIII">VIII</option>
          </select>
        </div>

      </div>
    </section>
  );
}