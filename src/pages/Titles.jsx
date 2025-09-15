import React from 'react';
import AdminTopNav from '../components/adminTopNav';
import TitleTable from '../components/titleTable';
import Container from 'react-bootstrap/Container';

function Titles() {
  const titles = [
    {
      name: "Ambassador",
      description: "Top diplomatic representative of a country, usually in charge of an embassy."
    },
    {
      name: "High Commissioner",
      description: "Ambassador-level representative to Commonwealth countries."
    },
    {
      name: "Consul General",
      description: "Senior consular officer managing consulate operations and citizen services."
    },
    {
      name: "Deputy Chief of Mission",
      description: "Second-in-command at an embassy, supporting the ambassador."
    },
    {
      name: "Attaché",
      description: "Specialist diplomat (e.g., military attaché, cultural attaché)."
    },
    {
      name: "First Secretary",
      description: "Mid-level diplomatic officer responsible for specific areas like politics or economics."
    },
    {
      name: "Second Secretary",
      description: "Junior diplomatic officer assisting in various embassy functions."
    },
    {
      name: "Chargé d'Affaires",
      description: "Acting head of a mission in the absence of the ambassador."
    },
    {
      name: "Permanent Representative",
      description: "Head of mission to an international organization like the United Nations."
    },
    {
      name: "Honorary Consul",
      description: "Part-time consular officer who often resides in the host country."
    }
  ];

  return(
    <>
      <header>
        <AdminTopNav/>
      </header>
      <main>
        <Container className="custom-container">
           <TitleTable titles={titles}/>
        </Container>
      </main>
    </>
  );
}

export default Titles;