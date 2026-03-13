import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Badge, Spinner } from 'react-bootstrap';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import axios from 'axios';
import styles from './ContactPage.module.css';

const ContactPage = () => {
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
      await axios.post('http://127.0.0.1:8000/api/manage-contact/', fd);
      alert("Inquiry Sent Successfully!");
      setFormData({ name: '', mobile: '', email: '', subject: '', comment: '' });
    } catch (err) {
      console.error(err);
      alert("Error sending inquiry. Please check if the backend server is running.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.contactWrapper}>
      <div className={styles.headerSection}>
        <div className={styles.overlay}></div>
        <Container className={styles.headerContent}>
          <Badge bg="warning" text="dark" className="mb-3 px-3 py-2">CONNECT WITH US</Badge>
          <h1 className={styles.mainTitle}>Let's Build the <span className={styles.highlight}>Future of Farming</span></h1>
          <p className={styles.headerDescription}>
            Have technical questions or need a custom quote? Our agricultural experts are ready to assist you.
          </p>
        </Container>
      </div>

      <Container className={styles.contentContainer}>
        <Row className="g-0 shadow-lg overflow-hidden rounded-5 bg-white">
          {/* Info Side */}
          <Col lg={5} className={styles.infoSide}>
            <div className={styles.infoPadding}>
              <h2 className="text-white mb-4">Contact Information</h2>
              <div className={styles.contactDetails}>
                <div className={styles.detailItem}>
                  <div className={styles.iconCircle}><MapPin size={22} /></div>
                  <div><h6>Address</h6><p>W69 Womens Park KIADB, Gamangatti Industrial Area - 580025</p></div>
                </div>
                <div className={styles.detailItem}>
                  <div className={styles.iconCircle}><Phone size={22} /></div>
                  <div><h6>Mobile</h6><p>+91-7022362698, +91-9743246066</p></div>
                </div>
                <div className={styles.detailItem}>
                  <div className={styles.iconCircle}><Mail size={22} /></div>
                  <div><h6>Email</h6><p>hublimahalaxmi@gmail.com</p></div>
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
          <Col lg={7} className="bg-white">
            <div className={styles.formPadding}>
              <h3 className="fw-bold mb-4" style={{color: '#1a3c34'}}>Send us a Message</h3>
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6} className="mb-4">
                    <Form.Group>
                      <Form.Label className="small fw-bold">FULL NAME</Form.Label>
                      <Form.Control className={styles.customInput} required type="text" placeholder="Enter name" value={formData.name} onChange={(e)=>setFormData({...formData, name: e.target.value})} />
                    </Form.Group>
                  </Col>
                  <Col md={6} className="mb-4">
                    <Form.Group>
                      <Form.Label className="small fw-bold">MOBILE NUMBER</Form.Label>
                      <Form.Control className={styles.customInput} required type="tel" maxLength="10" placeholder="10-digit number" value={formData.mobile} onChange={(e)=>setFormData({...formData, mobile: e.target.value.replace(/\D/g, '')})} />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-4">
                  <Form.Label className="small fw-bold">EMAIL ADDRESS</Form.Label>
                  <Form.Control className={styles.customInput} required type="email" placeholder="Enter Email" value={formData.email} onChange={(e)=>setFormData({...formData, email: e.target.value})} />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label className="small fw-bold">SUBJECT</Form.Label>
                  <Form.Control className={styles.customInput} required type="text" placeholder="Subject" value={formData.subject} onChange={(e)=>setFormData({...formData, subject: e.target.value})} />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label className="small fw-bold">YOUR MESSAGE</Form.Label>
                  <Form.Control className={styles.customInput} required as="textarea" rows={4} placeholder="Details..." value={formData.comment} onChange={(e)=>setFormData({...formData, comment: e.target.value})} />
                </Form.Group>
                <div className="d-grid d-md-block">
                  <Button variant="success" type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                    {isSubmitting ? <><Spinner as="span" animation="border" size="sm" role="status" className="me-2"/> Sending...</> : <>{'SEND MESSAGE '} <Send size={18} className="ms-2" /></>}
                  </Button>
                </div>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ContactPage;