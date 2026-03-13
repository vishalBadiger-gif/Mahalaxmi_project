import React, { useState } from 'react';
import { Container, Card, Form, Button, InputGroup, Alert } from 'react-bootstrap';
import { User, Lock, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from './Admin.module.css';

const AdminLogin = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await axios.post('http://127.0.0.1:8000/api/login/', credentials);
            // Save token as adminToken to match AdminPanel's expectations
            localStorage.setItem('adminToken', res.data.access);
            navigate('/admin');
        } catch (err) {
            setError(err.response?.data?.error || 'Invalid Credentials');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.loginBg}>
            <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
                <Card className="border-0 shadow-lg p-4" style={{ maxWidth: '400px', width: '100%' }}>
                    <div className="text-center mb-4">
                        <ShieldCheck size={50} className="text-success mb-2" />
                        <h3>Admin Login</h3>
                    </div>
                    {error && <Alert variant="danger">{error}</Alert>}
                    <Form onSubmit={handleLogin}>
                        <Form.Group className="mb-3">
                            <InputGroup>
                                <InputGroup.Text><User size={18}/></InputGroup.Text>
                                <Form.Control 
                                    placeholder="Username" 
                                    onChange={e => setCredentials({...credentials, username: e.target.value})}
                                    required
                                />
                            </InputGroup>
                        </Form.Group>
                        <Form.Group className="mb-4">
                            <InputGroup>
                                <InputGroup.Text><Lock size={18}/></InputGroup.Text>
                                <Form.Control 
                                    type={showPassword ? "text" : "password"} 
                                    placeholder="Password"
                                    onChange={e => setCredentials({...credentials, password: e.target.value})}
                                    required
                                />
                                <Button variant="outline-secondary" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                                </Button>
                            </InputGroup>
                        </Form.Group>
                        <Button variant="success" type="submit" className="w-100 fw-bold" disabled={loading}>
                            {loading ? 'Authenticating...' : 'LOGIN'}
                        </Button>
                    </Form>
                </Card>
            </Container>
        </div>
    );
};

export default AdminLogin;