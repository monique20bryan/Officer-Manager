import React from 'react';
import AdminTopNav from '../components/adminTopNav';
import CountriesTable from '../components/countriesTable';
import Container from 'react-bootstrap/Container';

function Users(){
  const countries = [
    { name: "Barbados", code: "bb", timezone: "America/Barbados" },
    { name: "Canada", code: "ca", timezone: "America/Toronto" },
    { name: "Japan", code: "jp", timezone: "Asia/Tokyo" },
  ];

    return(
    <>
      <header>
        <AdminTopNav/>
      </header>
      <main>
        <Container className="custom-container">
           <CountriesTable countries={countries}/>
        </Container>
       
      </main>
    </>
  );
}

export default Users;