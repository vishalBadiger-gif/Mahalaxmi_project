import React, { useState, useEffect } from 'react';
import { Nav, Container, Table, Button, Form, Row, Col, Card } from 'react-bootstrap';
import { Trash2, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styles from './Admin.module.css';
import axios from 'axios';

const AdminPanel = () => {
  const [view, setView] = useState('Home');
  const navigate = useNavigate();

  // ================= SESSION TIMEOUT INTERCEPTOR =================
  useEffect(() => {
    // This interceptor catches any 401 error globally in this component
    const interceptor = axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response && error.response.status === 401) {
          alert("Session Expired or Unauthorized. Please login again.");
          localStorage.removeItem('adminToken');
          navigate('/admin-login');
        }
        return Promise.reject(error);
      }
    );

    // Cleanup interceptor on unmount
    return () => axios.interceptors.response.eject(interceptor);
  }, [navigate]);

  // ================= SECURITY INITIAL CHECK =================
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin-login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin-login');
  };

  // ================= STATES =================
  const [homeData, setHomeData] = useState({ title: '', subtitle: '', image: null });
  const [aboutData, setAboutData] = useState({ journey: '', capacity: '', mission: '', vision: '', image: null });
  const [productData, setProductData] = useState({ name: '', desc: '', images: [] });
  const [branchData, setBranchData] = useState({ name: '', mobile: '' });
  const [contacts, setContacts] = useState([]);
  const [branches, setBranches] = useState([]);
  const [transactionFile, setTransactionFile] = useState(null);

  const menuItems = ['Home', 'About us', 'Product', 'Contact', 'Our Branch', 'Transactions'];

  const getAuthHeader = () => {
    const token = localStorage.getItem("adminToken");
    return { headers: { Authorization: token ? `Bearer ${token}` : "" } };
  };

  // ================= FETCH DATA =================
  useEffect(() => {
    if (view === 'Contact') fetchContacts();
    if (view === 'Our Branch') fetchBranches();
  }, [view]);

  const fetchContacts = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:8000/api/manage-contact/', getAuthHeader());
      setContacts(res.data);
    } catch (error) { console.error(error); }
  };

  const fetchBranches = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:8000/api/manage-branch/', getAuthHeader());
      setBranches(res.data);
    } catch (error) { console.error(error); }
  };

  const handleDeleteContact = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/manage-contact/${id}/`, getAuthHeader());
      fetchContacts();
    } catch (error) { console.error(error); }
  };

  // ================= COMMON SUBMIT =================
  const handleSubmit = async (e, type) => {
    e.preventDefault();
    const fd = new FormData();
    let endpoint = '';

    if (type === 'Home') {
      endpoint = 'home';
      fd.append('title', homeData.title);
      fd.append('subtitle', homeData.subtitle);
      if (homeData.image) fd.append('image', homeData.image);
    } 
    else if (type === 'About') {
      endpoint = 'about-us';
      fd.append('journey', aboutData.journey);
      fd.append('capacity', aboutData.capacity);
      fd.append('mission', aboutData.mission);
      fd.append('vision', aboutData.vision);
      if (aboutData.image) fd.append('image', aboutData.image);
    } 
    else if (type === 'Product') {
      endpoint = 'product';
      fd.append('name', productData.name);
      fd.append('description', productData.desc);
      productData.images.forEach((img, i) => {
        fd.append(`img${i}`, img);
      });
    } 
    else if (type === 'Branch') {
      endpoint = 'branch';
      fd.append('name', branchData.name);
      fd.append('mobile', branchData.mobile);
    }

    try {
      await axios.post(`http://127.0.0.1:8000/api/manage-${endpoint}/`, fd, getAuthHeader());
      alert(`${type} Updated Successfully`);
      if (type === 'Branch') fetchBranches();
      if (type === 'Product') setProductData({ name: '', desc: '', images: [] });
    } catch (error) {
      console.error(error);
      // Only alert "Error" if it's not a 401 (401 is handled by the interceptor)
      if (error.response?.status !== 401) {
        alert("Error updating data. Please check your inputs.");
      }
    }
  };

  // ================= TRANSACTION UPLOAD =================
  const uploadTransactions = async () => {
    if (!transactionFile) { alert("Select Excel File"); return; }
    try {
      const fd = new FormData();
      fd.append("file", transactionFile);
      await axios.post("http://127.0.0.1:8000/api/upload-transactions/", fd, getAuthHeader());
      alert("Transactions Uploaded Successfully");
    } catch (error) {
      console.error(error);
      if (error.response?.status !== 401) alert("Upload Failed");
    }
  };

  // ================= UI SECTIONS =================
  const renderHomeForm = () => (
    <Card className="p-4 shadow-sm border-0">
      <h3>Manage Home</h3>
      <Form onSubmit={(e) => handleSubmit(e, 'Home')}>
        <Form.Control placeholder="Title" className="mb-3" onChange={e => setHomeData({ ...homeData, title: e.target.value })} />
        <Form.Control placeholder="Subtitle" className="mb-3" onChange={e => setHomeData({ ...homeData, subtitle: e.target.value })} />
        <Form.Control type="file" className="mb-3" onChange={e => setHomeData({ ...homeData, image: e.target.files[0] })} />
        <Button type="submit">Update</Button>
      </Form>
    </Card>
  );

  const renderAboutForm = () => (
    <Card className="p-4 shadow-sm border-0">
      <h3>Manage About</h3>
      <Form onSubmit={(e) => handleSubmit(e, 'About')}>
        <Form.Control placeholder="Journey" className="mb-3" onChange={e => setAboutData({ ...aboutData, journey: e.target.value })} />
        <Form.Control placeholder="Capacity" className="mb-3" onChange={e => setAboutData({ ...aboutData, capacity: e.target.value })} />
        <Form.Control placeholder="Mission" className="mb-3" onChange={e => setAboutData({ ...aboutData, mission: e.target.value })} />
        <Form.Control placeholder="Vision" className="mb-3" onChange={e => setAboutData({ ...aboutData, vision: e.target.value })} />
        <Form.Control type="file" className="mb-3" onChange={e => setAboutData({ ...aboutData, image: e.target.files[0] })} />
        <Button type="submit">Update</Button>
      </Form>
    </Card>
  );

  const renderProductForm = () => (
    <Card className="p-4 shadow-sm border-0">
      <h3>Add Product</h3>
      <Form onSubmit={(e) => handleSubmit(e, 'Product')}>
        <Form.Control placeholder="Product Name" className="mb-3" value={productData.name} onChange={e => setProductData({ ...productData, name: e.target.value })} />
        <Form.Control as="textarea" className="mb-3" placeholder="Description" value={productData.desc} onChange={e => setProductData({ ...productData, desc: e.target.value })} />
        <Form.Control type="file" multiple className="mb-3" onChange={e => setProductData({ ...productData, images: Array.from(e.target.files).slice(0, 5) })} />
        <Button type="submit" variant="success">Upload Product</Button>
      </Form>
    </Card>
  );

  const renderContactTable = () => (
    <Card className="p-4 shadow-sm">
      <h3>Contact Inquiries</h3>
      <Table hover responsive>
        <thead><tr><th>Name</th><th>Mobile</th><th>Comment</th><th>Action</th></tr></thead>
        <tbody>
          {contacts.map(c => (
            <tr key={c.id}>
              <td>{c.name}</td><td>{c.mobile}</td><td>{c.comment}</td>
              <td><Button size="sm" variant="danger" onClick={() => handleDeleteContact(c.id)}><Trash2 size={16} /></Button></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );

  const renderBranchForm = () => (
    <Card className="p-4 shadow-sm">
      <h3>Add Branch</h3>
      <Form onSubmit={(e) => handleSubmit(e, 'Branch')}>
        <Row className="mb-4">
          <Col><Form.Control placeholder="Branch" onChange={e => setBranchData({ ...branchData, name: e.target.value })} /></Col>
          <Col><Form.Control placeholder="Mobile" onChange={e => setBranchData({ ...branchData, mobile: e.target.value })} /></Col>
          <Col><Button type="submit">Add</Button></Col>
        </Row>
      </Form>
      <Table hover responsive>
        <thead><tr><th>Branch</th><th>Mobile</th></tr></thead>
        <tbody>
          {branches.map(b => (
            <tr key={b.id}><td>{b.name}</td><td>{b.mobile}</td></tr>
          ))}
        </tbody>
      </Table>
    </Card>
  );

  const renderTransactionUpload = () => (
    <Card className="p-4 shadow-sm border-0">
      <h3>Upload Transactions Excel</h3>
      <Form.Control type="file" accept=".xlsx,.xls" className="mb-3" onChange={(e) => setTransactionFile(e.target.files[0])} />
      <Button variant="success" onClick={uploadTransactions}>Upload Transactions</Button>
    </Card>
  );

  return (
    <div className={styles.adminWrapper}>
      <div className={styles.sidebar}>
        <Nav className="flex-column">
          {menuItems.map(item => (
            <Nav.Link key={item} onClick={() => setView(item)}>{item}</Nav.Link>
          ))}
          <Button variant="outline-danger" className="mt-4" onClick={handleLogout}><LogOut size={18} /> Logout</Button>
        </Nav>
      </div>
      <div className={styles.mainContent}>
        <Container fluid>
          {view === 'Home' && renderHomeForm()}
          {view === 'About us' && renderAboutForm()}
          {view === 'Product' && renderProductForm()}
          {view === 'Contact' && renderContactTable()}
          {view === 'Our Branch' && renderBranchForm()}
          {view === 'Transactions' && renderTransactionUpload()}
        </Container>
      </div>
    </div>
  );
};

export default AdminPanel;