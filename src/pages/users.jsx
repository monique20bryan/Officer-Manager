import React from 'react';
import AdminTopNav from '../components/adminTopNav';
import UsersTable from '../components/usersTable';
import Container from 'react-bootstrap/Container';

function Users(){
  const users = [
    { name: 'Jane Doe', username: 'jdoe', email: 'jdoe@example.com', image: '/avatars/jane.jpg', role:"admin" },
    { name: 'Mary Smith', username: 'msmith', email: 'msmith@example.com', image: '/avatars/john.jpg', role:"user" },
  ];

  return(
    <>
      <header>
        <AdminTopNav/>
      </header>
      <main>
        <Container className="custom-container">
          <UsersTable users={users}/>
        </Container>
       
      </main>
    </>
  );
}

export default Users;