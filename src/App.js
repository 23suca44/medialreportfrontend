import { useEffect, useState } from "react";

function App() {
  const emptyForm = {
    record_id: "",
    patient_name: "",
    age: "",
    gender: "",
    contact_number: "",
    doctor_name: "",
    diagnosis: "",
    visit_date: "",
  };

  const [form, setForm] = useState(emptyForm);
  const [records, setRecords] = useState([]);

  // 🔹 Load records from backend
  const loadRecords = async () => {
    const res = await fetch("http://localhost:8080/api/records");
    const data = await res.json();

    const mapped = data.map((r) => ({
      record_id: r.recordId,
      patient_name: r.patientName,
      age: r.age,
      gender: r.gender,
      contact_number: r.contactNumber,
      doctor_name: r.doctorName,
      diagnosis: r.diagnosis,
      visit_date: r.visitDate,
    }));

    setRecords(mapped);
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 SAVE / UPDATE
  const saveRecord = async () => {
    if (!form.patient_name) {
      alert("Patient Name required");
      return;
    }

    const payload = {
      patientName: form.patient_name,
      age: form.age,
      gender: form.gender,
      contactNumber: form.contact_number,
      doctorName: form.doctor_name,
      diagnosis: form.diagnosis,
      visitDate: form.visit_date,
    };

    if (form.record_id) {
      // UPDATE
      await fetch(
        `http://localhost:8080/api/records/${form.record_id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
    } else {
      // CREATE
      await fetch("http://localhost:8080/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    setForm(emptyForm);
    loadRecords();
  };

  const editRecord = (r) => {
    setForm(r);
  };

  // 🔹 DELETE
  const deleteRecord = async (id) => {
    if (!window.confirm("Delete this record?")) return;

    await fetch(`http://localhost:8080/api/records/${id}`, {
      method: "DELETE",
    });

    loadRecords();
  };

  return (
    <div style={styles.body}>
      <div style={styles.box}>
        <h2>Medical Record Management</h2>

        <div style={styles.grid}>
          <input
            name="patient_name"
            placeholder="Patient Name"
            value={form.patient_name}
            onChange={handleChange}
          />

          <input
            name="age"
            type="number"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
          />

          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
          >
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input
            name="contact_number"
            placeholder="Contact Number"
            value={form.contact_number}
            onChange={handleChange}
          />

          <input
            name="doctor_name"
            placeholder="Doctor Name"
            value={form.doctor_name}
            onChange={handleChange}
          />

          <input
            name="diagnosis"
            placeholder="Diagnosis"
            value={form.diagnosis}
            onChange={handleChange}
          />

          <input
            name="visit_date"
            type="date"
            value={form.visit_date}
            onChange={handleChange}
          />

          <button onClick={saveRecord} style={styles.button}>
            {form.record_id ? "Update Record" : "Save Record"}
          </button>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Contact</th>
              <th>Doctor</th>
              <th>Diagnosis</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.record_id}>
                <td>{r.record_id}</td>
                <td>{r.patient_name}</td>
                <td>{r.age}</td>
                <td>{r.gender}</td>
                <td>{r.contact_number}</td>
                <td>{r.doctor_name}</td>
                <td>{r.diagnosis}</td>
                <td>{r.visit_date}</td>
                <td>
                  <button
                    onClick={() => editRecord(r)}
                    style={styles.editBtn}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteRecord(r.record_id)}
                    style={styles.delBtn}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

const styles = {
  body: {
    fontFamily: "Arial",
    background: "#f2f2f2",
    minHeight: "100vh",
    padding: "20px",
  },
  box: {
    background: "white",
    padding: "20px",
    maxWidth: "900px",
    margin: "auto",
    borderRadius: "8px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "8px",
    marginBottom: "15px",
  },
  button: {
    gridColumn: "span 3",
    padding: "10px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13px",
  },
  editBtn: {
    background: "#28a745",
    color: "white",
    border: "none",
    padding: "4px 8px",
    marginRight: "4px",
  },
  delBtn: {
    background: "#dc3545",
    color: "white",
    border: "none",
    padding: "4px 8px",
  },
};

export default App;
