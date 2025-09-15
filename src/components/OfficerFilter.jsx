import React from 'react';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function OfficerFilter({show, handleClose, missions, countries, titles, filters, onFilterChange, onApply}){
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Filter Officers</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Mission</Form.Label>
                <Form.Select name="mission" value={filters.mission} onChange={onFilterChange}>
                  <option value="">All Missions</option>
                  {missions.map((m, i) => (
                    <option key={i} value={m}>{m}</option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Country</Form.Label>
                <Form.Select name="country" value={filters.country} onChange={onFilterChange}>
                  <option value="">All Countries</option>
                  {countries.map((c, i) => (
                    <option key={i} value={c}>{c}</option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Title</Form.Label>
                <Form.Select name="title" value={filters.title} onChange={onFilterChange}>
                  <option value="">All Titles</option>
                  {titles.map((t, i) => (
                    <option key={i} value={t}>{t}</option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Start Date</Form.Label>
                <Form.Control
                  type="date"
                  name="startDate"
                  value={filters.startDate}
                  onChange={onFilterChange}
                />
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Search by name"
                  name="name"
                  value={filters.name}
                  onChange={onFilterChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <div className="text-end">
            <Button variant="secondary" onClick={handleClose} className="me-2">
              Cancel
            </Button>
            <Button variant="primary" onClick={onApply}>
              Apply Filter
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}


export default OfficerFilter;
