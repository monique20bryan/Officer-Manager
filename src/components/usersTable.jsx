import React, { useState } from 'react';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Image from 'react-bootstrap/Image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faTrash} from '@fortawesome/free-solid-svg-icons';
import { faUserLock } from '@fortawesome/free-solid-svg-icons';
import NewUsersModal from '../modals/NewUsersModal';

function UsersTable({users}) {
  const [showNewUserModal, setShowNewUserModal] = useState(false);
 return(
  <>
    <div className='d-flex justify-content-end my-3'>
      <Button className='custom-Btn' onClick={() => setShowNewUserModal(true)}>New Users</Button>
    </div>

    <Table responsive bordered hover className='text-center'>
      <thead>
        <tr>
          <th><input type='checkbox' /></th>
          <th>Image</th>
          <th>Name</th>
          <th>Username</th>
          <th>Email</th>
          <th>Role</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users && users.length > 0 ? (
          users.map((user, idx) => (
            <tr key={idx} className={idx % 2 === 1 ? 'bg-secondary text-white' : ''}>
              <td><input type='checkbox'/></td>
              <td><Image 
                src={`/avatars/avatar-${idx + 1}.jpg`} 
                roundedCircle
                height="50"
                className='me-2'
                alt={`Avatar ${idx + 1}`}
              /></td>
              <td>{user.name}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>
                <Button className='custom-action-edit me-2'><FontAwesomeIcon icon={faUserLock} /></Button>
                <Button className="custom-action-delete"><FontAwesomeIcon icon={faTrash} /></Button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="6" className="text-center">No users available</td>
          </tr>
        )}
      </tbody>
    </Table>
    <NewUsersModal show={showNewUserModal} handleClose={() => setShowNewUserModal(false)} />
  </>
 );
}

export default UsersTable;