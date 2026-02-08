import { useEffect, useState } from "react";
import axios from "axios";
import "./EmailHistory.css";

function EmailHistory() {
  const [emails, setEmails] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/mail/history")
      .then(res => setEmails(res.data));
  }, []);

  return (
    <div className="history-container">
      <h2>Email History</h2>

      {emails.map((mail) => (
        <div className="history-card" key={mail._id}>
          <h4>{mail.subject}</h4>
          <p>Status: {mail.status}</p>
        </div>
      ))}
    </div>
  );
}

export default EmailHistory;
