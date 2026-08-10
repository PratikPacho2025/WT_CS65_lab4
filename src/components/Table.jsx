export default function Table({ subjects, onMarksChange }) {
  return (
    <div className="table-container">

      <table className="marks-table">

        <thead>
          <tr>
            <th>Sr. No.</th>
            <th>Subject Code</th>
            <th>Subject</th>
            <th>Credits</th>
            <th>MSE<br />(30)</th>
            <th>ESE<br />(70)</th>
            <th>Total<br />(100)</th>
          </tr>
        </thead>

        <tbody>

          {subjects.map((subject, index) => {

            const mse = Number(subject.mse) || 0;
            const ese = Number(subject.ese) || 0;
            const total = mse + ese;

            return (
              <tr key={subject.code}>

                <td>{index + 1}</td>

                <td>
                  <strong>{subject.code}</strong>
                </td>

                <td className="subject-name">
                  {subject.name}
                </td>

                <td>{subject.credits}</td>

                <td>
                  <input
                    className="marks-input"
                    type="number"
                    min="0"
                    max="30"
                    value={subject.mse}
                    onChange={(e) =>
                      onMarksChange(
                        index,
                        "mse",
                        e.target.value
                      )
                    }
                  />
                </td>

                <td>
                  <input
                    className="marks-input"
                    type="number"
                    min="0"
                    max="70"
                    value={subject.ese}
                    onChange={(e) =>
                      onMarksChange(
                        index,
                        "ese",
                        e.target.value
                      )
                    }
                  />
                </td>

                <td>
                  <strong>{total}</strong>
                </td>

              </tr>
            );
          })}

        </tbody>

      </table>

    </div>
  );
}
