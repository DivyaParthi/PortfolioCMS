import React, { useState } from "react";
import { sendContact } from "../services/contactApi";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await sendContact({ name, email, message });
    alert(data.message);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Contact Me</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        /><br/><br/>

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br/><br/>

        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        /><br/><br/>

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
