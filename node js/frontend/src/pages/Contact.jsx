const Contact = () => {
  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Contact Me</h1>
      <form>
        <input type="text" placeholder="Your Name" /><br /><br />
        <input type="email" placeholder="Your Email" /><br /><br />
        <textarea placeholder="Your Message"></textarea><br /><br />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default Contact;
