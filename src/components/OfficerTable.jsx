import '../styles/officerTable.css';
import React from "react";
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faPen} from '@fortawesome/free-solid-svg-icons';
import {faTrash} from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from "react-router-dom";


function OfficerTable({data}) {

  const navigate = useNavigate();

  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th><input type="checkbox"/></th>
          <th>Name</th>
          <th>Title</th>
          <th>Mission</th>
          <th>Country</th>
          <th>Start Date</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {data.map((officer, index) => (
          <tr key={index} className={index % 2 !==0 ? 'bg-dark text-white' : ''}>
            <td><input type="checkbox"/></td>
            <td>{officer.name}</td>
            <td>{officer.title}</td>
            <td>{officer.mission}</td>
            <td>{officer.country}</td>
            <td>{officer.startDate}</td>
            <td>
              <Button className="custom-action-edit me-2" onClick={() => navigate('/profile')}><FontAwesomeIcon icon={faPen} /></Button>
              <Button className="custom-action-delete"><FontAwesomeIcon icon={faTrash} /></Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default OfficerTable;