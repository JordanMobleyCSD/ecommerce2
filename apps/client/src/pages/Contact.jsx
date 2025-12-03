import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setSubmitted(false);
  }

  function validate() {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else {
      const emailPattern = /^\S+@\S+\.\S+$/;
      if (!emailPattern.test(form.email)) {
        newErrors.email = "Please enter a valid email address.";
      }
    }

    if (!form.message.trim()) {
      newErrors.message = "Comment is required.";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    
    setSubmitted(true);
    setErrors({});
    
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <main className="contact-page">
      <section className="contact-card">
        <h1 className="contact-title">Contact Us</h1>
        <p className="contact-subtitle">
          Have a question about the PokéShop eCommerce V2 demo? Fill out the
          form below and we&apos;ll get back to you.
        </p>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="contact-field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Ash Ketchum"
            />
            {errors.name && (
              <p className="contact-error">{errors.name}</p>
            )}
          </div>

          <div className="contact-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="ash@example.com"
            />
            {errors.email && (
              <p className="contact-error">{errors.email}</p>
            )}
          </div>

          <div className="contact-field">
            <label htmlFor="message">Comment</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us what you think of the site..."
            />
            {errors.message && (
              <p className="contact-error">{errors.message}</p>
            )}
          </div>

          <button type="submit" className="contact-submit">
            Send message
          </button>

          {submitted && (
            <p className="contact-success">
              Thank you! Your message has been submitted.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}
