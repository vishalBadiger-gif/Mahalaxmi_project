import React, { useState } from 'react';
import { Container, Card, Form, Button, InputGroup, Row, Col, Table } from 'react-bootstrap';
import { Search, Printer } from 'lucide-react';
import styles from './PaymentTracking.module.css';
import axios from 'axios';

import logo from '../assets/Mahalaxmi Images/Logo2.png';

const PaymentTracking = () => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [transactions, setTransactions] = useState([]);

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!query) return;
    setIsSearching(true);
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/api/search-transactions/?search=${query}`
      );
      setTransactions(res.data);
    } catch (err) {
      console.error(err);
    }
    setIsSearching(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.pageWrapper}>
      {/* --- UI ELEMENTS (Hidden during print via CSS) --- */}
      <div className="no-print">
        <div className={styles.headerBg}>
          <div className={styles.overlay}></div>
          <Container className="text-center position-relative pt-5">
            {/* <h1 className={styles.heroTitle}>Rooted in a legacy of trust</h1> */}
            <h2 className={styles.heroSubtitle}>Mahalaxmi Implements</h2>
          </Container>
        </div>

        <Container className={styles.contentContainer}>
          <Card className={styles.trackingCard}>
            <Card.Body className="p-4 p-md-5">
              <div className="text-center mb-4">
                <h3 className={styles.cardHeading}>Payment Tracking</h3>
                <p className="text-muted">Track Transaction</p>
              </div>
              <Form onSubmit={handleTrack}>
                <Row className="justify-content-center">
                  <Col lg={10}>
                    <InputGroup className={styles.customInputGroup}>
                      <Form.Control
                        className={styles.trackInput}
                        placeholder="Enter Name / NEFT / UTR"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                      <Button variant="success" type="submit" className={styles.searchBtn}>
                        <Search size={18} className="me-2" />
                        {isSearching ? "Searching..." : "Track Now"}
                      </Button>
                    </InputGroup>
                  </Col>
                </Row>
              </Form>
            </Card.Body>
          </Card>

          {transactions.length > 0 && (
            <Card className="mt-4 shadow border-0">
              <Card.Body>
                <div className="d-flex justify-content-between mb-3 align-items-center">
                  <h5 className="mb-0">Transaction Preview</h5>
                  <Button variant="primary" onClick={handlePrint}>
                    <Printer size={16} className="me-2" />
                    Print Official Receipt
                  </Button>
                </div>
                {/* On-screen preview table */}
                <Table responsive hover className="align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Date</th>
                      <th>Particulars</th>
                      <th>Type</th>
                      <th className="text-end">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((t, i) => (
                      <tr key={i}>
                        <td>{t.date}</td>
                        <td>{t.particulars}</td>
                        <td><span className="badge bg-info text-dark">{t.type}</span></td>
                        <td className="text-end fw-bold">₹{parseFloat(t.amount).toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          )}
        </Container>
      </div>

      {/* --- ACTUAL PRINTABLE RECEIPT (Hidden on screen, shown on print) --- */}
      {transactions.length > 0 && (
        <div className={styles.printOnlyContainer}>
          <div className={styles.receiptPaper}>
            <div className={styles.receiptHeader}>
              <div className={styles.companyInfo}>
                <h2 className={styles.companyName}>MAHALAXMI IMPLEMENTS</h2>
                {/* <p className={styles.companyTagline}>Quality Seeds & Agricultural Solutions</p>
                <p className={styles.companyDetails}>Plot No. 45, Industrial Area, Karnataka, India</p> */}
              </div>
              <img src={logo} alt="Logo" className={styles.receiptLogo} />
            </div>

            <div className={styles.greenDivider}></div>

            <div className="d-flex justify-content-between align-items-end mb-4">
              <div>
                <h4 className={styles.receiptTitleText}>PAYMENT RECEIPT</h4>
                <p className="text-muted small mb-0">Official Transaction Record</p>
              </div>
              <div className="text-end">
                <p className="mb-1"><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
                <p className="mb-0"><strong>Receipt No:</strong> #TXN-{Math.floor(1000 + Math.random() * 9000)}</p>
              </div>
            </div>

            <Table bordered className={styles.printTable}>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Particulars / Description</th>
                  <th className="text-center">Type</th>
                  <th className="text-end">Amount</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t, index) => (
                  <tr key={index}>
                    <td style={{ width: '15%' }}>{t.date}</td>
                    <td style={{ width: '55%' }}>{t.particulars}</td>
                    <td className="text-center" style={{ width: '10%' }}>{t.type}</td>
                    <td className="text-end" style={{ width: '20%' }}>
                      ₹{parseFloat(t.amount).toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="3" className="text-end fw-bold">Total Payable Amount:</td>
                  <td className="text-end fw-bold" style={{ fontSize: '1.2rem', color: '#1b5e20' }}>
                    ₹{transactions.reduce((acc, curr) => acc + parseFloat(curr.amount), 0).toLocaleString('en-IN')}
                  </td>
                </tr>
              </tfoot>
            </Table>

            <div className={styles.receiptFooter}>
              {/* <p className={styles.declaration}>
                <strong>Note:</strong> This is a computer-generated document. It confirms the transaction as per our records and does not require a physical signature.
              </p> */}
              <div className={styles.footerBranding}>
                © {new Date().getFullYear()} MahaLaxmi Implements| All Rights Reserved.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentTracking;