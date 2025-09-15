import React from 'react';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Image from 'react-bootstrap/Image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faPen} from '@fortawesome/free-solid-svg-icons';
import {faTrash} from '@fortawesome/free-solid-svg-icons';
import {useState} from 'react';
import NewCountryModal from '../modals/NewCountryModal';

function CountriesTable({countries}) {
  const [showNewCountryModal, setShowNewCountryModal] = useState(false);

  return (
    <>
      <div className='d-flex justify-content-end my-3'>
        <Button className='custom-Btn' onClick={() => setShowNewCountryModal(true)}>Add Country</Button>
      </div>

      <Table bordered responsive>
        <thead>
          <tr>
            <th>Flag</th>
            <th>Country</th>
            <th>Code</th>
            <th>TimeZone</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {countries.map((country, idx) =>(
            <tr key={idx} className={idx % 2 === 1 ? 'bg-secondary text-white' : ''}>
              <td><Image 
                src={`/flags/${country.code}.svg`}
                height={30}
                alt={country.name}
              /></td>
              <td>{country.name}</td>
              <td>{country.code}</td>
              <td>{country.timezone}</td>
              <td>
                <Button className='custom-action-edit me-2'><FontAwesomeIcon icon={faPen} /></Button>
                <Button className="custom-action-delete"><FontAwesomeIcon icon={faTrash} /></Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <NewCountryModal show={showNewCountryModal} handleClose={() => setShowNewCountryModal(false)}/>
    </>
  );
}

export default CountriesTable;
