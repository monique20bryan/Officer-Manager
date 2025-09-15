import React from 'react';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function NewAssignment({show, handleClose, onSave}){
  const [formData, setFormData] = useState({
    mission: "",
    country: "",
    startDate: "",
    endDate: "",
    position: "",
    remarks: "",
  });

  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData((prev) => ({...prev, [name]: value}));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    handleClose();
    setFormData({
       mission: "",
      country: "",
      startDate: "",
      endDate: "",
      position: "",
      remarks: "",
    });
  };

  return(
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>New Assignment</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Mission</Form.Label>
            <Form.Control
              type="text"
              name="mission"
              value={formData.mission}
              onChange={handleChange}
              required
              placeholder="Enter mission name"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Country</Form.Label>
            <Form.Control
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
              placeholder="Enter country"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Start Date</Form.Label>
            <Form.Control
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>End Date</Form.Label>
            <Form.Control
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Position</Form.Label>
            <Form.Control
              type="text"
              name="position"
              value={formData.position}
              onChange={handleChange}
              placeholder="e.g., Ambassador"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Remarks</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              placeholder="Additional notes (optional)"
            />
          </Form.Group>

          <div className="text-end">
            <Button onClick={handleClose} className="me-2 custom-Btn-danger">
              Cancel
            </Button>
            <Button className='custom-Btn' type="submit">
              Save Assignment
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );

}

export default NewAssignment;
