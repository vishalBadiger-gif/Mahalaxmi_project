import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Container, Row, Col, Spinner, Button, Badge } from "react-bootstrap";
import { ArrowLeft, MessageCircle } from "lucide-react";
import styles from "./ProductDetail.module.css";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState("");

  const BASE_URL = "http://127.0.0.1:8000";

  const getFullImageUrl = (img) => {
    if (!img) return "";
    return img.startsWith('http') ? img : `${BASE_URL}${img}`;
  };

  // HELPER TO BOLD TEXT BEFORE THE COLON (:)
  const renderDescription = (text) => {
    if (!text) return null;
    return text.split('\n').map((line, index) => {
      if (line.includes(':')) {
        const [label, ...rest] = line.split(':');
        return (
          <p key={index} className="mb-2">
            <strong>{label.trim()} :</strong> {rest.join(':').trim()}
          </p>
        );
      }
      return <p key={index} className="mb-2">{line}</p>;
    });
  };

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${BASE_URL}/api/manage-product/${id}/`);
        if (res.data && !res.data.error) {
          setProduct(res.data);
          const firstImg = res.data.img0 || res.data.img1 || res.data.img2;
          setActiveImg(getFullImageUrl(firstImg));
        }
      } catch (err) {
        console.error("Error loading product:", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProductDetails();
  }, [id]);

  if (loading) return (
    <div className={styles.loader} style={{minHeight: '70vh', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
       <Spinner animation="border" variant="success" />
    </div>
  );

  if (!product) return <Container className="text-center py-5"><h3>Product Not Found</h3></Container>;

  const galleryImages = [
    product.img0, product.img1, product.img2, product.img3, product.img4
  ].filter(img => img).map(img => getFullImageUrl(img));

  return (
    <div className={styles.detailWrapper}>
      <Container className="py-4">
        <Button variant="link" onClick={() => navigate('/product')} className="mb-3 text-success p-0 text-decoration-none">
          <ArrowLeft size={18} /> Back to Products
        </Button>

        <Row>
          <Col lg={7}>
            <div className={styles.galleryContainer} style={{ display: 'flex', gap: '10px' }}>
              {/* Thumbnail List */}
              {galleryImages.length > 1 && (
                <div className={styles.thumbCol} style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '80px' }}>
                  {galleryImages.map((img, index) => (
                    <img 
                      key={index}
                      src={img} 
                      alt="thumbnail"
                      onClick={() => setActiveImg(img)}
                      className={`${styles.thumbItem} ${activeImg === img ? styles.activeThumb : ""}`}
                      style={{ 
                        width: '70px', height: '70px', objectFit: 'cover', 
                        cursor: 'pointer', borderRadius: '5px', 
                        border: activeImg === img ? '2px solid #28a745' : '1px solid #ccc' 
                      }}
                    />
                  ))}
                </div>
              )}
              
              {/* Main Image Holder */}
              <div className={styles.mainImgHolder} style={{ flex: 1, backgroundColor: '#f8f9fa', borderRadius: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
                <img src={activeImg} alt={product.name} style={{ width: '100%', height: 'auto', maxHeight: '500px', objectFit: 'contain' }} />
              </div>
            </div>
          </Col>

          <Col lg={5}>
            <Badge bg="success">Official Mahalaxmi Implement</Badge>
            <h1 className="mt-2" style={{ fontWeight: '700', fontSize: '2.5rem' }}>{product.name}</h1>
            <div style={{ width: '50px', height: '4px', backgroundColor: '#28a745', marginBottom: '20px' }}></div>
            
            <div className="specs mt-4">
              <h5 style={{ fontWeight: 'bold', textTransform: 'uppercase', color: '#333' }}>Technical Specifications</h5>
              <div className="mt-3" style={{ fontSize: '1rem', color: '#555', lineHeight: '1.6' }}>
                {renderDescription(product.description)}
              </div>
            </div>

            <Button 
              className="w-100 mt-4 btn-success d-flex align-items-center justify-content-center" 
              style={{ padding: '12px', borderRadius: '8px', fontWeight: 'bold' }}
              onClick={() => window.open(`https://wa.me/917022362698?text=I am interested in ${product.name}`, '_blank')}
            >
              <MessageCircle size={20} className="me-2" /> Inquiry via WhatsApp
            </Button>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ProductDetail;