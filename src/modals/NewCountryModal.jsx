import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function NewCountryModal({show, handleClose, onSubmit}){
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    timezone: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const save = () => {
    onSubmit(formData);
    setFormData({
      name: '',
      code: '',
      timezone: '',
    });
  };

  return(
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton><Modal.Title>Add Country</Modal.Title></Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3"><Form.Label>Country Name</Form.Label>
            <Form.Control type="text" name="name" onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-3"><Form.Label>Country Code (e.g., bb)</Form.Label>
            <Form.Control type="text" name="code" onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-3"><Form.Label>Timezone (e.g., America/Barbados)</Form.Label>
            <Form.Control type="text" name="timezone" onChange={handleChange} />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button className="me-2 custom-Btn-danger" onClick={handleClose}>Cancel</Button>
        <Button className='custom-Btn' onClick={save}>Save</Button>
      </Modal.Footer>
    </Modal>
  );
}

export default NewCountryModal;