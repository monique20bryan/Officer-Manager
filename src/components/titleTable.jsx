import React, { useState } from 'react';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faPen} from '@fortawesome/free-solid-svg-icons';
import {faTrash} from '@fortawesome/free-solid-svg-icons';
import NewTitleModal from '../modals/NewTitleModal';

function TitleTable({titles = []}){
  const [showNewTitleModal, setShowNewTitleModal] = useState(false);

  return (
    <>
      <div className='d-flex justify-content-end my-3'>
        <Button className='custom-Btn' onClick={() => setShowNewTitleModal(true)}>Add New Title</Button>
      </div>

      <Table bordered hover responsive>
        <thead>
          <tr>
            <th><input type='checkbox'/></th>
            <th>Title</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {titles.map((title, idx) => (
            <tr key={idx} className={idx % 2 === 0 ? 'bg-secondary text-white' : ''}>
              <td><input type='checkbox'/></td>
              <td>{title.name}</td>
              <td>{title.description}</td>
              <td>
                <Button className='custom-action-edit me-2'><FontAwesomeIcon icon={faPen} /></Button>
                <Button className="custom-action-delete"><FontAwesomeIcon icon={faTrash} /></Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <NewTitleModal show={showNewTitleModal} handleClose={() => setShowNewTitleModal(false)} />
    </>
  );
}

export default TitleTable;