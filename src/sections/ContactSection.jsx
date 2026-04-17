import { useState } from "react";
import API from "../api/axios";

function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    API.post("/contact", form)
      .then(() => {
        alert("Message sent!");
        setForm({ name: "", email: "", message: "" });
      })
      .catch(() => alert("Error sending message"));
  };

  return (
    <section id="contact" className="py-5">
      <div className="container">
        <h2 className="text-center mb-4">Contact Me</h2>

        <form className="col-md-6 mx-auto" onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            placeholder="Name"
            value={form.name}
            onChange={e => setForm({...form, name: e.target.value})}
          />

          <input
            className="form-control mb-3"
            placeholder="Email"
            value={form.email}
            onChange={e => setForm({...form, email: e.target.value})}
          />

          <textarea
            className="form-control mb-3"
            placeholder="Message"
            rows="4"
            value={form.message}
            onChange={e => setForm({...form, message: e.target.value})}
          />

          <button className="btn btn-dark w-100">Send</button>
        </form>
      </div>
    </section>
  );
}

export default ContactSection;