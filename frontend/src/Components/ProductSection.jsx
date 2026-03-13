import React, { useState, useEffect } from "react";
import axios from "axios";
import { Container, Row, Col, Spinner, Modal } from "react-bootstrap";
import { MoveRight, X, Maximize2 } from "lucide-react";
import styles from "./ProductSection.module.css";

const ProductSection = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewImg, setPreviewImg] = useState(null);

  // Ensure this matches your Django server address
  const BASE_URL = "http://127.0.0.1:8000";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/manage-product/`);
        // Limit to 4 products for the home section
        setProducts(res.data.slice(0, 4));
        
        // DEBUG: Check the console to see the image path Django is sending
        console.log("Product Data:", res.data.slice(0, 4));
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Helper to ensure image path is always a full URL
  const getFullImageUrl = (img) => {
    if (!img) return "https://via.placeholder.com/400x500?text=No+Image";
    
    // If Django sends "/media/products/img.jpg", this makes it "http://127.0.0.1:8000/media/products/img.jpg"
    if (img.startsWith('http')) return img;
    
    // Ensure there is a slash between BASE_URL and img path
    const cleanPath = img.startsWith('/') ? img : `/${img}`;
    return `${BASE_URL}${cleanPath}`;
  };

  if (loading) return (
    <div className="text-center py-5">
      <Spinner animation="border" variant="success" />
    </div>
  );

  return (
    <section className={styles.productWrapper}>
      <Container fluid className="px-lg-5">
        <div className={styles.sectionHeader}>
          <h2 className={styles.mainHeading}>Our Products</h2>
          <div className={styles.centerLine}></div>
        </div>

        <Row className="g-4">
          {products.map((product, index) => {
            const currentImg = getFullImageUrl(product.img0);
            return (
              <Col key={index} lg={3} md={6} sm={12}>
                <div className={styles.productCard}>
                  <div 
                    className={styles.imgHolder} 
                    onClick={() => setPreviewImg(currentImg)}
                  >
                    <div className={styles.hoverOverlay}>
                      <Maximize2 color="white" size={30} />
                    </div>
                    <img 
                      src={currentImg} 
                      alt={product.name} 
                      className={styles.cardImg}
                      // Fallback for broken images
                      onError={(e) => { e.target.src = "https://via.placeholder.com/400x500?text=Media+Error"; }}
                    />
                  </div>
                  <div className={styles.cardContent}>
                    <h3 className={styles.cardTitle}>{product.name}</h3>
                  </div>
                </div>
              </Col>
            );
          })}
        </Row>

        <div className="text-center mt-5">
          <button 
            className={styles.viewMoreBtn} 
            onClick={() => window.location.href = '/product'}
          >
            View All Products <MoveRight size={20} />
          </button>
        </div>
      </Container>

      <Modal 
        show={!!previewImg} 
        onHide={() => setPreviewImg(null)} 
        centered 
        size="lg"
        backdropClassName={styles.customBackdrop}
        contentClassName={styles.previewContent}
      >
        <div className={styles.modalBodyCustom}>
          <button className={styles.closeBtn} onClick={() => setPreviewImg(null)}>
            <X size={32} />
          </button>
          <img src={previewImg} alt="Preview" className={styles.fullPreviewImg} />
        </div>
      </Modal>
    </section>
  );
};

export default ProductSection;