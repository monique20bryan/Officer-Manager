import React from "react";
import Card from 'react-bootstrap/Card';
import Table from 'react-bootstrap/Table';

function PreviousAssignment () {

  const previousAssignments = [
    {
      mission: 'Headquarter',
      country: 'Barbados',
      section: 'Information Unit',
      startDate: 'Sep-01-2022',
      endDate: 'Sep-01-2022',
    },
    {
      mission: 'Embassy',
      country: 'Jamaica',
      section: 'Public Affairs',
      startDate: 'Jan-15-2021',
      endDate: 'Aug-30-2022',
    },
    // Add more assignments here...
  ];

  return(
    <Card className="mb-3">
      <Card.Header><strong>Previous Assignment</strong></Card.Header>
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
            {previousAssignments.map((assignment, idx) => (
              <tr key={idx}>
                <td>{assignment.mission}</td>
                <td>{assignment.country}</td>
                <td>{assignment.section}</td>
                <td>{assignment.startDate}</td>
                <td>{assignment.endDate}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
}

export default PreviousAssignment;