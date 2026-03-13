import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Spinner } from 'react-bootstrap';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import axios from 'axios';
import styles from './HomeContact.module.css';

const HomeContact = () => {
  const [formData, setFormData] = useState({
    name: '', mobile: '', email: '', subject: '', comment: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const mobileRegex = /^[0-9]{10}$/; 
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

    if (!mobileRegex.test(formData.mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
      return false;
    }
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    const fd = new FormData();
    Object.keys(formData).forEach(key => fd.append(key, formData[key]));

    try {
      // Hits your existing manage_contact view
      await axios.post('http://127.0.0.1:8000/api/manage-contact/', fd);
      alert("Inquiry Sent Successfully!");
      setFormData({ name: '', mobile: '', email: '', subject: '', comment: '' });
    } catch (err) {
      console.error(err);
      alert("Error sending inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.homeContactWrapper}>
      <Container>
        <div className="text-center mb-5">
           <h2 className={styles.sectionHeading}>Get In Touch</h2>
           <div className={styles.underline}></div>
        </div>

        <Row className="g-0 shadow-lg rounded-4 overflow-hidden bg-white">
          {/* Information Side (Dark Green Theme) */}
          <Col lg={5} className={styles.infoSide}>
            <div className={styles.infoContent}>
              <h3 className="text-white mb-4">Contact Info</h3>
              
              <div className={styles.detailList}>
                <div className={styles.detailItem}>
                  <MapPin className={styles.icon} size={24} />
                  <div>
                      
                    <p className={styles.label}>Location</p>
                    <p className={styles.text}>W69 Womens Park KIADB, Gamangatti Industrial Area - 580025</p>
                  </div>
                </div>

                <div className={styles.detailItem}>
                  <Phone className={styles.icon} size={24} />
                  <div>
                    <p className={styles.label}>Call Us</p>
                    <p className={styles.text}>+91-7022362698, +91-9743246066</p>
                  </div>
                </div>

                <div className={styles.detailItem}>
                  <Mail className={styles.icon} size={24} />
                  <div>
                    <p className={styles.label}>Email</p>
                    <p className={styles.text}>hublimahalaxmi@gmail.com</p>
                  </div>
                </div>
              </div>
               <div className={styles.mapFrame}>
                              <iframe 
                                title="Google Map Location"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.4116223592185!2d75.12282!3d15.35243!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDIxJzA4LjgiTiA3NcKwMDcnMjIuMiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                                width="100%" height="250" style={{ border: 0 }} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                              ></iframe>
                </div>
            </div>
          </Col>

          {/* Form Side */}
          <Col lg={7}>
            <div className={styles.formContent}>
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Label className="fw-bold small">NAME</Form.Label>
                    <Form.Control 
                      className={styles.input} 
                      required 
                      type="text" 
                      placeholder="Your Name" 
                      value={formData.name} 
                      onChange={(e)=>setFormData({...formData, name: e.target.value})} 
                    />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Label className="fw-bold small">MOBILE</Form.Label>
                    <Form.Control 
                      className={styles.input} 
                      required 
                      type="tel" 
                      maxLength="10" 
                      placeholder="Mobile No" 
                      value={formData.mobile} 
                      onChange={(e)=>setFormData({...formData, mobile: e.target.value.replace(/\D/g, '')})} 
                    />
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold small">EMAIL</Form.Label>
                  <Form.Control 
                    className={styles.input} 
                    required 
                    type="email" 
                    placeholder="Email Address" 
                    value={formData.email} 
                    onChange={(e)=>setFormData({...formData, email: e.target.value})} 
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold small">SUBJECT</Form.Label>
                  <Form.Control 
                    className={styles.input} 
                    required 
                    type="text" 
                    placeholder="Inquiry Topic" 
                    value={formData.subject} 
                    onChange={(e)=>setFormData({...formData, subject: e.target.value})} 
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold small">MESSAGE</Form.Label>
                  <Form.Control 
                    className={styles.input} 
                    required 
                    as="textarea" 
                    rows={3} 
                    placeholder="How can we help?" 
                    value={formData.comment} 
                    onChange={(e)=>setFormData({...formData, comment: e.target.value})} 
                  />
                </Form.Group>

                <Button variant="success" type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                  {isSubmitting ? <Spinner animation="border" size="sm" /> : <>Send Message <Send size={18} className="ms-2"/></>}
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HomeContact;