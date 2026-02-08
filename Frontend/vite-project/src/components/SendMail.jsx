import { useState } from "react";
import axios from "axios";
import "./SendMail.css";

function SendMail() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [recipients, setRecipients] = useState("");
  const [message, setMessage] = useState("");

  const handleSend = async () => {
    try {
      await axios.post("http://localhost:5000/api/mail/send", {
        subject,
        body,
        recipients: recipients.split(","),
      });
      setMessage("✅ Email sent successfully");
      setSubject("");
      setBody("");
      setRecipients("");
    } catch {
      setMessage("❌ Failed to send email");
    }
  };

  return (
    <div className="mail-container">
      <h1>Bulk Mail Sender</h1>

      <div className="mail-form">
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          type="text"
          placeholder="Recipients (comma separated)"
          value={recipients}
          onChange={(e) => setRecipients(e.target.value)}
        />


        <textarea
          placeholder="Email Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        
        <button onClick={handleSend}>Send Mail</button>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default SendMail;
