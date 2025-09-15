import React from 'react';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/esm/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from "react-router-dom";
import UploadOrNote from './UploadOrNote';
import { useState } from 'react';
import NewAssignment from './NewAssignment';

function OfficerHeader() {
  const navigate = useNavigate();
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const handleUpload = (data) => {
    console.log('Uploaded:', data);
  };

  const handleSaveAssignment = (assignment) => {
    console.log('Assignment saved:', assignment);
  };

  return (
    <>
    <Row className="mb-3">
      <Col><Button className='custom-action-edit me-2'onClick={() => navigate('/Officer')}><FontAwesomeIcon icon={faArrowLeft} />Back</Button></Col>
      <Col className="text-end">
        <Button className="custom-action-edit me-2" onClick={() => setShowAssignmentModal(true)}>New Assignment</Button>
        <Button className="custom-action-edit me-2" onClick={() => setShowUploadModal(true)}>Add File or Note</Button>
        <Button className="custom-Btn me-2">Print</Button>
        <Button className="custom-Btn-danger">Delete</Button>
      </Col>
    </Row>

    <UploadOrNote show={showUploadModal} handleClose={() => setShowUploadModal(false)} onSubmit={handleUpload}/>
    <NewAssignment show={showAssignmentModal} handleClose={() => setShowAssignmentModal(false)} onSave={handleSaveAssignment}/>
  </>
  );
}

export default OfficerHeader;
