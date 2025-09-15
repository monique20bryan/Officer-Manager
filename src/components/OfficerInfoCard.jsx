import React from "react";
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import ListGroup from 'react-bootstrap/ListGroup';
import { useState } from 'react';
import OfficerProfileUpdate from "./OfficerProfileUpdate";

function OfficerInfoCard() {
  const [showModal, setShowModal] = useState(false);
  const [officer, setOfficer] = useState({
    fullName: 'Kate Applewhite',
    title: 'Foreign Service Officer II',
    gender: 'Female',
    maritalStatus: 'Single',
    dob: '1985-07-27',
    country: 'Barbados',
    nationality: 'Barbadian',
    nationalId: '8507270000',
    address: 'Eastlyne',
    parish: 'St. George',
    email: 'mbryan@foreign.gov.bb',
    phone: '535-6693',
  });
  const handleSave = (update) => {
    console.log('Updated officer:', update);
    setOfficer(update);
  }
  return (
    <>
      <Card className="text-center">
        <Card.Img
          variant="top"
          src="/avatars/avatar-2.jpg"
          className="rounded-circle mx-auto mt-3"
          style={{ width: '120px', height: '120px', objectFit: 'cover' }}
        />
        <Card.Body>
          <Card.Title>Kate Applewhite</Card.Title>
          <Card.Subtitle className="mb-2 text-muted">
            Foreign Service Officer II
          </Card.Subtitle>
          <Button className="custom-Btn" size="sm" onClick={() => setShowModal(true)}>Updated</Button>
          
        </Card.Body>
      </Card>
      

      <Card className="mt-3">
        <Card.Header><strong>Information</strong></Card.Header>
        <ListGroup variant="flush">
          <ListGroup.Item><strong>Gender:</strong> Female</ListGroup.Item>
          <ListGroup.Item><strong>Marital Status:</strong> Single</ListGroup.Item>
          <ListGroup.Item><strong>DOB:</strong> July-27-1985</ListGroup.Item>
          <ListGroup.Item><strong>Country:</strong> Barbados</ListGroup.Item>
          <ListGroup.Item><strong>Nationality:</strong> Barbadian</ListGroup.Item>
          <ListGroup.Item><strong>National ID:</strong> 8507270000</ListGroup.Item>
          <ListGroup.Item><strong>Address:</strong> Eastlyne</ListGroup.Item>
          <ListGroup.Item><strong>Parish:</strong> St. George</ListGroup.Item>
          <ListGroup.Item><strong>Email:</strong> mbryan@foreign.gov.bb</ListGroup.Item>
          <ListGroup.Item><strong>Phone:</strong> 535-6693</ListGroup.Item>
        </ListGroup>
      </Card>

      <OfficerProfileUpdate show={showModal} handleClose={() => setShowModal(false)} officer={officer} onSave={handleSave}/>
    </>
  );
}

export default OfficerInfoCard;