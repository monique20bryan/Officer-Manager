import React from 'react';
import { useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

function NewMission({onClose}){
  const [form, setForm] = useState({
    title: '',
    location: '',
    officers: '',
    type: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted Mission:', form);
    onClose();
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group controlId="missionTitle" className="mb-3">
        <Form.Label>Title</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter mission title"
          name="title"
          value={form.title}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group controlId="missionLocation" className="mb-3">
        <Form.Label>Location</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter location"
          name="location"
          value={form.location}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group controlId="missionOfficers" className="mb-3">
        <Form.Label>Number of Officers</Form.Label>
        <Form.Control
          type="number"
          name="officers"
          value={form.officers}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group controlId="missionType" className="mb-3">
        <Form.Label>Mission Type</Form.Label>
        <Form.Select
          name="type"
          value={form.type}
          onChange={handleChange}
        >
          <option>Headquarter</option>
          <option>Embassy</option>
          <option>Consulate General</option>
          <option>High Commission</option>
          <option>Permanent Mission of the United Nation</option>
        </Form.Select>
      </Form.Group>

      <div className="d-flex justify-content-end gap-2">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="warning">Save Mission</Button>
      </div>
    </Form>
  );
}

export default NewMission;