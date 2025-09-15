import React from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';

function UploadOrNote({show, handleClose, onsubmit}) {
  const [type, setType] = useState('file');
  const [selectedFile, setSelectedFile] =useState(null);
  const [note, setNote] = useState('');

  const handleTypeChange = (e) => setType(e.target.value);
  const handleFileChange = (e) => setSelectedFile(e.target.filed[0]);
  const handleNoteChange = (e) => setNote(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (type === 'file' && selectedFile){
      onsubmit({ type: 'file', file: selectedFile});
    } else if (type === 'note' && note.trim()){
      onsubmit({type:'note', note});
    }

    //Reset state and close
    setSelectedFile(null);
    setNote('');
    setType('file');
    handleClose();

  };

  return(
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Upload File or Add Note</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Type</Form.Label>
            <Form.Select value={type} onChange={handleTypeChange}>
              <option value="file">File</option>
              <option value="note">Note</option>
            </Form.Select>
          </Form.Group>

          {type === 'file' ? (
            <Form.Group className="mb-3">
              <Form.Label>Choose File</Form.Label>
              <Form.Control type="file" onChange={handleFileChange} />
            </Form.Group>
          ) : (
            <Form.Group className="mb-3">
              <Form.Label>Note</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={note}
                onChange={handleNoteChange}
                placeholder="Enter your note"
              />
            </Form.Group>
          )}

          <div className="d-flex justify-content-end">
            <Button onClick={handleClose} className="me-2 custom-Btn-danger">
              Cancel
            </Button>
            <Button type="submit" className='custom-Btn'>
              Submit
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );

}

export default UploadOrNote;