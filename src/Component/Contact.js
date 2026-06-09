import React, { useState } from 'react'; // 1. useState import kiya

export default function Contact() {
  // 3. Faltu ka nested function hata kar state directly yahan rakh di
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Aapka message receive ho gaya hai.`);
    setFormData({ name: '', email: '', message: '' }); 
  };

  return (
    <> 
      <section id="contact" className="contact-section">
        <div className="contact-container">
          <h2 className="contact-title">Contact <span className="highlight">Me</span></h2>
          <p className="contact-subtitle">Koi sawal hai ya sath kaam karna chahte hain? Mujhe message karein!</p>

          <div className="contact-content">
            {/* Left Side: Info */}
            <div className="contact-info">
              <h3>Let's Talk</h3>
              <p>Main naye projects aur opportunities ke liye hamesha available hoon.</p>
              <div className="info-details">
                <p>📧 <span>zain@example.com</span></p>
                <p>📍 <span>Pakistan</span></p>
              </div>
            </div>

            {/* Right Side: Form */}
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                  placeholder="Aapka Naam"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  placeholder="Aapka Email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  value={formData.message} 
                  onChange={handleChange} 
                  required 
                  placeholder="Apna message yahan likhein..."
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </section>   
    </>
  );
}