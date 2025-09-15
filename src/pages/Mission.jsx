import '../styles/mission.css';
import React from "react";
import TopNavbar from '../components/TopNavbar';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { useState } from 'react';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import NewMission from '../components/NewMission';

const mockData = {
  Headquarter: [
    { title: 'HR and Administration', location: 'Barbados', officers: 7 },
    { title: 'Protocol and Conferences', location: 'Barbados', officers: 8 },
    { title: 'Human Rights and Multilateral Relations', location: 'Barbados', officers: 3 },
    { title: 'Europe, Asia, Africa', location: 'Barbados', officers: 5 },
    { title: 'Hemispheric Relations', location: 'Barbados', officers: 7 },
    { title: 'CARICOM Relations', location: 'Barbados', officers: 2 },
    { title: 'Consular/Barbados Network', location: 'Barbados', officers: 3 },
    { title: 'Information Systems Unit', location: 'Barbados', officers: 4 },
    { title: 'Financial Management', location: 'Barbados', officers: 8 },
    { title: 'Foreign Trade', location: 'Barbados', officers: 14 },
    { title: 'Grace Adams Suite', location: 'Barbados', officers: 6 },
    { title: 'Baobab Towers', location: 'Barbados', officers: 6 },
  ],
  Embassy: [
    { title: 'Embassy of Barbados, Brussels', location: 'Belgium', officers: 7 },
    { title: 'Embassy of Barbados, Brasilia', location: 'Brazil', officers: 8 },
    { title: 'Embassy of Barbados, Havana', location: 'Cuba', officers: 3 },
    { title: 'Embassy of Barbados, Caracas', location: 'Venezuela', officers: 5 },
    { title: 'Embassy of Barbados, Washington', location: 'DC, United States', officers: 7 },
    { title: 'Embassy of Barbados, Beijing', location: 'China', officers: 2 },
    { title: 'Embassy of Barbados', location: 'United Arab Emirates', officers: 3 },
    { title: 'Embassy of Barbados', location: 'Ireland', officers: 4 },
    { title: 'Embassy of Barbados', location: 'Panama', officers: 8 }
  ],
  'Consulate General': [
    { title: 'Consulate General of Barbados at Toronto', location: 'Canada', officers: 7 },
    { title: 'Consulate General of Barbados, Miami, Florida', location: 'United States', officers: 8 },
    { title: 'Consulate General of Barbados, New York', location: 'United States', officers: 3 },
  ],
  'High Commission': [
    { title: 'High Commission for Barbados in the United Kingdom', location: 'London, UK', officers: 7 },
    { title: 'High Commission for Barbados in Ottawa', location: 'Canada', officers: 8 },
    { title: 'High Commission of Barbados to Ghana', location: 'Ghana', officers: 3 },
    { title: 'High Commission of Barbados to Kenya', location: 'Kenya', officers: 3 }
  ],
  'Permanent Mission of the United Nation': [
    { title: 'Permanent Mission to the United Nations, New York', location: 'United States', officers: 7 },
    { title: 'Permanent Mission to the United Nations at Geneva', location: 'Switzerland', officers: 8 },
    { title: 'Permanent Mission to the United Nations at Nairobi', location: 'Kenya', officers: 3 }
  ]
};

function Mission() {

  const [key, setKey] = useState('Headquarter');

  const [showForm, setShowForm] = useState(false);

  const navigate = useNavigate();

  return (
    <>
      <header>
        <TopNavbar/>
      </header>
      <main>
        <Container className="custom-container">
          <div className="d-flex justify-content-end mb-3">
            <Button className="custom-Btn" onClick={() => setShowForm(true)}>New Mission</Button>
          </div>
          <Tabs activeKey={key} onSelect={(k) => setKey(k)} id="justify-tab-example" className="mb-3 custom-tabs" fill>
            {Object.keys(mockData).map((tab) => (           
              <Tab eventKey={tab} title={tab} key={tab}>
                <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                  {mockData[tab].length === 0 ? (
                    <p className="text-center w-100"> No missions available.</p>
                  ) : (
                    mockData[tab].map((mission, index) => (
                      <Col key={index} className='h-100'>
                        <Card className="h-100 shadow-md custom-card">
                          <Card.Body className="d-flex flex-column justify-content-between h-100">
                            <Card.Title className='custom-title'>{mission.title}</Card.Title>
                            <Card.Text className='custom-sub'> {mission.location} <br/> No. of Officer: {mission.officers}</Card.Text>
                            <div className="d-flex gap-2 justify-content-end custom-BTn-card">
                              <Button size="sm" className="custom-Btn" onClick={() => navigate('/officer')}>View</Button>
                              <Button size="sm" className="custom-Btn-danger">Delete</Button>
                            </div>
                          </Card.Body>
                        </Card>
                      </Col>
                    ))
                  )}
                </Row>
              </Tab>           
            ))}            
          </Tabs>

          <Modal show={showForm} onHide={() => setShowForm(false)} centered>
            <Modal.Header closeButton>
              <Modal.Title>Add New Mission</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <NewMission onClose={() => setShowForm(false)}/>
            </Modal.Body>
          </Modal>

        </Container>
      </main>
    </>
    
  );
}

export default Mission;