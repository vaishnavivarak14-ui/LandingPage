function Contact() {
  return (
    <div className="contact">
      <h1>Contact Us</h1>
      <p>Got a question? We'd love to hear from you.</p>

      <form className="contact-form">
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email Address" />
        <textarea placeholder="Message" rows="6"></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;