import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Spinner, Card, Button } from "react-bootstrap";
import { ArrowRight } from "lucide-react";
import styles from "./ProductPage.module.css";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Ensure this matches your Django server address
  const BASE_URL = "http://127.0.0.1:8000";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/manage-product/`);
        // Log data to check if 'id', 'name', 'img0', and 'description' exist
        console.log("Fetched Data:", res.data);
        setProducts(res.data);
      } catch (err) {
        console.error("Fetch error on Product Page:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Helper to ensure image path is always a full URL
  const getFullImageUrl = (img) => {
    if (!img) return "https://via.placeholder.com/400x500?text=No+Image+Available";
    // Checks if the string already has http (from a CDN) or needs the local BASE_URL
    return img.startsWith('http') ? img : `${BASE_URL}${img}`;
  };

  const handleNavigate = (productId) => {
    navigate(`/product/${productId}`);
  };

  if (loading) {
    return (
      <div className={styles.loader}>
        <Spinner animation="border" variant="success" />
        <p>Loading Mahalaxmi Products...</p>
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.pageHeader}>
        <div className={styles.headerOverlay}>
          <Container>
            <h1 className={styles.mainTitle}>Our <span>Products</span></h1>
            <div className={styles.titleLine}></div>
            <p className={styles.headerSubtitle}>Empowering Agriculture Through Innovation</p>
          </Container>
        </div>
      </div>

      <Container className="py-5">
        <Row className="g-4">
          {products.length > 0 ? (
            products.map((product) => (
              <Col key={product.id} lg={4} md={6}>
                <Card className={styles.productCard}>
                  <div 
                    className={styles.imgContainer} 
                    onClick={() => handleNavigate(product.id)}
                  >
                    <img 
                      src={getFullImageUrl(product.img0)} 
                      alt={product.name} 
                      className={styles.cardImg}
                      // Error fallback if the image URL is broken
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src="https://via.placeholder.com/400x500?text=Image+Not+Found";
                      }}
                    />
                  </div>
                  
                  <Card.Body className={styles.cardBody}>
                    <h3 className={styles.cardTitle}>{product.name || "Unnamed Product"}</h3>
                    <p className={styles.cardDesc}>
                      {product.description && product.description.length > 120 
                        ? `${product.description.slice(0, 120)}...` 
                        : product.description || "No description available."}
                    </p>
                    
                    <Button 
                      variant="success" 
                      className="w-100"
                      onClick={() => handleNavigate(product.id)}
                    >
                      View Details <ArrowRight size={16} className="ms-2" />
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col className="text-center py-5">
              <h3>No products found.</h3>
              <p>Please add products via the Admin Panel.</p>
            </Col>
          )}
        </Row>
      </Container>
    </div>
  );
};

export default ProductPage;