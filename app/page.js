'use client';
import { useState } from 'react';

export default function ContactPage() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("Sending your message...");

    const formData = new FormData(e.target);
    
    // Web3Forms Access Key
    formData.append("access_key", "74196eb4-3e5c-470b-89f6-ade3047d5941");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("Thank you! Your message was sent successfully.");
        e.target.reset();
      } else {
        setStatus("Oops! Something went wrong. Please try again.");
      }
    } catch (error) {
      setStatus("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Get In Touch</h1>
          <p style={styles.subtitle}>Have a project in mind or just want to say hi? Drop a message below!</p>
        </div>

        <form onSubmit={handleFormSubmit} style={styles.form}>
          <div style={styles.fieldGroup}>
            <label style={styles.label} htmlFor="name">Full Name</label>
            <input type="text" id="name" name="name" required placeholder="John Doe" style={styles.input} />
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label} htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" required placeholder="john@example.com" style={styles.input} />
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label} htmlFor="message">Your Message</label>
            <textarea id="message" name="message" rows="5" required placeholder="Type your message details here..." style={styles.textarea}></textarea>
          </div>

          <button type="submit" disabled={loading} style={loading ? {...styles.button, ...styles.btnDisabled} : styles.button}>
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

        {status && (
          <div style={status.includes("Thank you") ? styles.successBox : styles.statusBox}>
            {status}
          </div>
        )}
      </div>
    </main>
  );
}

// Minimal Clean UI Styling
const styles = {
  wrapper: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f8fafc', padding: '20px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' },
  card: { background: '#ffffff', width: '100%', maxWidth: '450px', padding: '40px 30px', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)' },
  header: { textAlign: 'center', marginBottom: '32px' },
  title: { fontSize: '28px', fontWeight: '700', color: '#0f172a', margin: '0 0 8px 0' },
  subtitle: { fontSize: '14px', color: '#64748b', margin: 0, lineHeight: '1.5' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '13px', fontWeight: '600', color: '#334155' },
  input: { padding: '12px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' },
  textarea: { padding: '12px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none', resize: 'vertical', fontFamily: 'inherit' },
  button: { padding: '14px', borderRadius: '8px', border: 'none', background: '#2563eb', color: '#ffffff', fontSize: '15px', fontWeight: '600', cursor: 'pointer', transition: 'background 0.2s' },
  btnDisabled: { background: '#93c5fd', cursor: 'not-allowed' },
  statusBox: { marginTop: '20px', padding: '12px', borderRadius: '8px', backgroundColor: '#f1f5f9', color: '#475569', fontSize: '14px', textAlign: 'center', fontWeight: '500' },
  successBox: { marginTop: '20px', padding: '12px', borderRadius: '8px', backgroundColor: '#dcfce7', color: '#166534', fontSize: '14px', textAlign: 'center', fontWeight: '500' }
};