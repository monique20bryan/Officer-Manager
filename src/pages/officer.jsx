import React, { useState } from "react";
import TopNavbar from '../components/TopNavbar';
import OfficerTable from "../components/OfficerTable";
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import OfficerFilter from "../components/OfficerFilter";
import NewOfficer from "../components/NewOfficer";

function Officer() {
  const [officers] = useState([
    { name: 'John Doe', title: 'Ambassador', mission: 'Embassy of Barbados, Havana', country: 'Cuba', startDate: '2022-01-10' },
    { name: 'Jane Smith', title: 'Consul', mission: 'Consulate General of Barbados, Miami', country: 'USA', startDate: '2023-05-20' },
    { name: 'Maria Lopez', title: 'Consul', mission: 'Consulate General of Barbados, Miami', country: 'United States', startDate: '2023-05-20' },
    { name: 'Akira Tanaka', title: 'FSO', mission: 'Embassy of Barbados, Beijing', country: 'China', startDate: '2023-05-20' },
    { name: 'Samuel Jones', title: 'FSO', mission: 'High Commission of Barbados to Ghana', country: 'Ghana', startDate: '2023-05-20' }
  ]);

  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showNewOfficerModal, setShowNewOfficerModal] = useState(false);

  const [filters, setFilters] = useState({
    mission: "",
    country: "",
    title: "",
    startDate: "",
    name: "",
  });

  const missions = [...new Set(officers.map(o => o.mission))];
  const countries = [...new Set(officers.map(o => o.country))];
  const titles = [...new Set(officers.map(o => o.title))];

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const filteredOfficers = officers.filter(o =>
    (!filters.mission || o.mission === filters.mission) &&
    (!filters.country || o.country === filters.country) &&
    (!filters.title || o.title === filters.title) &&
    (!filters.startDate || new Date(o.startDate) >= new Date(filters.startDate)) &&
    (!filters.name || o.name.toLowerCase().includes(filters.name.toLowerCase()))
  );

  const handleAddOfficer = (data) => {
    console.log('New Officer:', data);
  };

  return (
    <>
      <header>
        <TopNavbar/>
      </header>
      <main>
        <Container className="custom-container">
          <Row className="d-flex align-items-center mb-3">
            <h5>All Officers</h5>
            <div className="d-flex justify-content-end gap-2">
              <Button className="custom-Btn" onClick={() => setShowFilterModal(true)}>Filter</Button>
              <Button className="custom-Btn" onClick={() => setShowNewOfficerModal(true)}>New Officer</Button>
            </div>
          </Row>
          <OfficerTable data={filteredOfficers} />
          <div className="d-flex justify-content-center gap-2 mt-3">
            {[1, 2, 3, 4, 5].map((page) => (
              <Button key={page} className="custom-Btn">{page}</Button>
            ))}
          </div>
          <OfficerFilter
            show={showFilterModal}
            handleClose={() => setShowFilterModal(false)}
            missions={missions}
            countries={countries}
            titles={titles}
            filters={filters}
            onFilterChange={handleFilterChange}
            onApply={() => setShowFilterModal(false)}
          />

          <NewOfficer show={showNewOfficerModal} handleClose={() => setShowNewOfficerModal(false)} onSubmit={handleAddOfficer}/>
        </Container>
      </main>
    </>
  );
}

export default Officer;
// ...existing code...
