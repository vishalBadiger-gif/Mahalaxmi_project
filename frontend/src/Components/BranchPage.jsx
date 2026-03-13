import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Spinner, Badge, Form, InputGroup } from 'react-bootstrap';
import { Phone, Building2, Search } from 'lucide-react';
import axios from 'axios';
import styles from './BranchPage.module.css';

const BranchPage = () => {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/api/manage-branch/');
        setBranches(res.data);
      } catch (err) {
        console.error("Error fetching branches:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBranches();
  }, []);

  const filteredBranches = branches.filter(branch =>
    branch.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className={styles.loader}>
        <Spinner animation="border" variant="success" />
        <p className="mt-3 fw-bold text-success">CONNECTING TO NETWORK...</p>
      </div>
    );
  }

  return (
    <div className={styles.branchWrapper}>
      <div className={styles.headerSection}>
        <div className={styles.overlay}></div>
        <Container className={styles.headerContent}>
          <Badge bg="warning" text="dark" className="mb-3 px-3 py-2 fw-bold text-uppercase">
            Our Network
          </Badge>
          <h1 className={styles.mainTitle}>
            Mahalaxmi <span className={styles.highlight}>Branch Locations</span>
          </h1>
          <p className={styles.headerDescription}>
            Find authorized sales and service centers near you for genuine implements and expert support.
          </p>
          
          {/* <div className={styles.searchBox}>
            <InputGroup>
              <InputGroup.Text className={styles.searchIcon}>
                <Search size={18} />
              </InputGroup.Text>
              <Form.Control
                placeholder="Search by city or branch name..."
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchInput}
              />
            </InputGroup>
          </div> */}
        </Container>
      </div>

      <Container className={styles.contentContainer}>
        {filteredBranches.length === 0 ? (
          <div className="text-center py-5">
            <h3 className="text-muted">No branches found matching your search.</h3>
          </div>
        ) : (
          <Row className="g-4 justify-content-center">
            {filteredBranches.map((branch) => (
              <Col key={branch.id} xl={4} lg={4} md={6} sm={12}>
                <Card className={styles.modernCard}>
                  <Card.Body className="p-4">
                    <div className="d-flex align-items-center mb-3">
                      <div className={styles.iconCircle}>
                        <Building2 size={22} />
                      </div>
                      <h5 className={styles.branchName}>{branch.name}</h5>
                    </div>
                    
                    <div className={styles.contactDetails}>
                      <div className={styles.detailItem}>
                        <Phone size={18} className="me-2 text-success" />
                        <a href={`tel:${branch.mobile}`} className={styles.phoneLink}>
                          {branch.mobile}
                        </a>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default BranchPage;