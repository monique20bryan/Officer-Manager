import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function NewTitleModal({show, handleClose, onSubmit}){
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });

  const handleChange = (e) => {
    const {name, value} = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const save = () => {
    onSubmit(formData);
    setFormData({
      title: '',
      description: '',
    });
  };

  return(
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton><Modal.Title>New Title</Modal.Title></Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3"><Form.Label>Title Name</Form.Label>
            <Form.Control type="text" name="name" onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-3"><Form.Label>Description</Form.Label>
            <Form.Control as="textarea" rows={3} name="description" onChange={handleChange} />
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

export default NewTitleModal;