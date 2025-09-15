import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

function NewUsersModal({ show, handleClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    role: 'user',
    password: '',
    repassword: '',
    image: null,
  });
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image' && files && files[0]) {
      setFormData((prev) => ({ ...prev, image: files[0] }));
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const save = () => {
    onSubmit(formData);
    setFormData({
      name: '',
      username: '',
      email: '',
      role: 'user',
      password: '',
      repassword: '',
      image: null,
    });
    setPreview(null);
  };

  return (
    <Modal show={show} onHide={handleClose} size='lg' centered>
      <Modal.Header closeButton>
        <Modal.Title>New User</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control type="text" name="username" value={formData.username} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Role</Form.Label>
            <Form.Select name="role" value={formData.role} onChange={handleChange}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" name="password" value={formData.password} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Confirm Password</Form.Label>
            <Form.Control type="password" name="repassword" value={formData.repassword} onChange={handleChange} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Profile Image</Form.Label>
            <Form.Control type="file" name="image" accept="image/*" onChange={handleChange} />
            {preview && (
              <div className="mt-2">
                <img src={preview} alt="Preview" height={80} style={{ borderRadius: '8px' }} />
              </div>
            )}
          </Form.Group>
          <div className="text-end">
            <Button onClick={handleClose} className="me-2 custom-Btn-danger">
              Cancel
            </Button>
            <Button className='custom-Btn' onClick={save}>
              Save Assignment
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default NewUsersModal;