import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

function Report() {
  const [reports, setReports] = useLocalStorage("trustcheck_reports", []);

  const [type, setType] = useState("Fake message");
  const [where, setWhere] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (details.trim() === "") {
      setError("Please tell us what happened.");
      return;
    }

    const newReport = {
      id: Date.now(),
      type: type,
      where: where,
      details: details,
      date: new Date().toLocaleDateString()
    };

    setReports([newReport, ...reports]);

    // clear the form
    setWhere("");
    setDetails("");
    setError("");
  }

  function deleteReport(id) {
    setReports(reports.filter((report) => report.id !== id));
  }

  return (
    <div className="page">
      <h1>Report a scam</h1>
      <p className="page-sub">
        Write down what happened, so you remember the details and can warn others.
        In this version the reports are saved only in your browser.
      </p>

      <div className="report-layout">
        <form className="card" onSubmit={handleSubmit}>
          <label>What kind of scam was it?</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option>Fake message</option>
            <option>Fake shop or seller</option>
            <option>Fake prize</option>
            <option>Phone call asking for codes</option>
            <option>Fake job</option>
            <option>Other</option>
          </select>

          <label>Link, phone number or page name</label>
          <input
            type="text"
            value={where}
            onChange={(e) => setWhere(e.target.value)}
            placeholder="example: 010xxxxxxxx or a page name"
          />

          <label>What happened?</label>
          <textarea
            rows="5"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Tell us in a few lines"
          ></textarea>

          {error !== "" && <p className="error-text">{error}</p>}

          <button className="btn btn-pink" type="submit">Save report</button>
        </form>

        <div>
          <h3>Saved reports ({reports.length})</h3>

          {reports.length === 0 && <p className="hint">No reports yet.</p>}

          {reports.map((report) => (
            <div key={report.id} className="card report-item">
              <p className="report-type">{report.type}</p>
              {report.where !== "" && <p className="report-where">{report.where}</p>}
              <p>{report.details}</p>
              <p className="report-date">{report.date}</p>
              <button className="btn btn-light small" onClick={() => deleteReport(report.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Report;
