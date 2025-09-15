import '../styles/login.css';
import React from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Image from 'react-bootstrap/Image';
import crest from '.././asset/Coat_of_arms_of_Barbados_(2).svg 1 2.png';
import sideimg from '.././asset/yellow globe 1.svg';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  return (
    <div className="login-page">
      <Container>
        <Row className="min-vh-100 align-items-center">
          <Col md={6} className="d-flex justify-content-center">
            <Card className="login-card p-4">
              <div className="text-center">
                <Image src={crest} alt="Crest" className="crest mb-3" />
                <h3>Officer Deployment</h3>
                <h4 className="mb-4">Login</h4>
              </div>

              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Username</Form.Label>
                  <Form.Control type="text" placeholder="Username" />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" placeholder="Password" />
                </Form.Group>

                <div className="text-center">
                  <Button className="px-4 rounded-pill me-2 custom-Btn" onClick={() => navigate('/dashboard')}>
                    User
                  </Button>
                  <Button className="px-4 rounded-pill custom-Btn" onClick={() => navigate('/users')}>
                    Admin
                  </Button>
                </div>
              </Form>
            </Card>
          </Col>

          <Col md={6} className="d-none d-md-block globe-side">
            <Image src={sideimg} alt="Globe Plane" className="img-fluid" />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Login;