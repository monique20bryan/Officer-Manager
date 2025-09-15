import React from "react";
import Card from 'react-bootstrap/Card';
import Table from 'react-bootstrap/Table';

function CurrentAssignment() {

  const currentAssignment = {
    mission: 'Headquarter',
    country: 'Barbados',
    section: 'Information Unit',
    startDate: 'Sep-01-2022',
    endDate: 'Sep-30-2022',
  };

  return (
    <Card className="mb-3">
      <Card.Header><strong>Current Assignment</strong></Card.Header>
      <Card.Body className="p-0">
        <Table striped bordered hover responsive className="mb-0">
          <thead>
            <tr>
              <th>Mission</th>
              <th>Country</th>
              <th>Section</th>
              <th>Start Date</th>
              <th>End Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{currentAssignment.mission}</td>
              <td>{currentAssignment.country}</td>
              <td>{currentAssignment.section}</td>
              <td>{currentAssignment.startDate}</td>
              <td>{currentAssignment.endDate}</td>
            </tr>
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
}

export default CurrentAssignment;