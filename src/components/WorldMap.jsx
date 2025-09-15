import '../styles/WorldMap.css';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { useEffect } from 'react';
import { useState } from 'react';
import { useRef } from 'react';
import Image from 'react-bootstrap/Image';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';
import { ReactComponent as MapSVG } from '.././asset/world 1.svg';
import Modal from 'react-bootstrap/Modal';

const dotIds = [
    {id: 'Ghana', label: 'Ghana'},
    {id: 'Caracas-Venezuela', label: 'Caracas, Venezuela'},
    {id: 'Brasilia-Brazil', label: 'Brasilia, Brazil'},
    {id: 'Barbados', label: 'Barbados'},
    {id: 'Havana-Cuba', label: 'Havana, Cuba'},
    {id: 'Miami-Florida', label: 'Miami, Florida'},
    {id: 'Washington-DC', label: 'Washington, DC'},
    {id: 'Toronto', label: 'Toronto, Canada'},
    {id: 'New-York', label: 'New York, USA'},
    {id: 'Ottawa', label: 'Ottawa, Canada'},
    {id: 'Panama', label: 'Panama'},
    {id: 'Kenya', label: 'Kenya'},
    {id: 'UAE', label: 'United Arab Emirates'},
    {id: 'China', label: 'China, Beijing'},
    {id: 'Geneva-Switzerland', label: 'Geneva, Switzerland'},
    {id: 'London-UK', label: 'London, UK'},
    {id: 'Brussels-Belgium', label: 'Brussels, Belgium'},
    {id: 'Dublin-Ireland', label: 'Dublin, Ireland'}
  ];

  const countries = [
    { name: 'Barbados', code: 'bb' },
    { name: 'Belgium', code: 'be' },
    { name: 'Brazil', code: 'br' },
    { name: 'Canada', code: 'ca' },
    { name: 'China', code: 'cn' },
    { name: 'Cuba', code: 'cu' },
    { name: 'Ghana', code: 'gh' },
    { name: 'Ireland', code: 'ie' },
    { name: 'Kenya', code: 'ke' },
    { name: 'Panama', code: 'pa' },
    { name: 'Switzerland', code: 'ch' },
    { name: 'United Arab Emirates', code: 'ae' },
    { name: 'United Kingdom', code: 'gb' },
    { name: 'United States', code: 'us' },
    { name: 'Venezuela', code: 've' }
  ];

function WorldMap() {

  const svgWrapperRef = useRef(null);
  const [dotPositions, setDotPositions] = useState([]);

  useEffect(() => {
    const updateDotPositions = () => {
      const newPositions = dotIds.map(({id, label}) => {
        const el = svgWrapperRef.current?.querySelector(`#${id}`);
        if (!el) return null;
          const bbox = el.getBoundingClientRect();
          const parentBox = svgWrapperRef.current.getBoundingClientRect();
          const top = ((bbox.top + bbox.height / 2 - parentBox.top) / parentBox.height) * 100;
          const left = ((bbox.left + bbox.width / 2 - parentBox.left) / parentBox.width) * 100;
          return { top: `${top}%`, left: `${left}%`, label };
        }).filter(Boolean);
      setDotPositions(newPositions);
    };

    updateDotPositions();
    window.addEventListener('resize', updateDotPositions);
    return () => window.removeEventListener('resize', updateDotPositions);
  }, []);

  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Container className='worldMap-container'>
        <Row className='g-4 justify-content-center'>
          <Col sm={8}>
            <Card className="custom-map-card shadow-md position-relative w-100 h-100">
              <Card.Body className='p-0 position-relative custom-map' style={{cursor: 'pointer'}} onClick={() => setShowModal(true)}>
                <div className='w-100 position-relative' ref={svgWrapperRef}>
                  <MapSVG style={{width: '100%', height: '100%'}} />
                  {dotPositions.map((pos, idx) => (
                    <OverlayTrigger key={idx} placement="top" overlay={<Tooltip>{pos.label}</Tooltip>}>
                      <div className='pulse-dot position-absolute' style={{top: pos.top, left:pos.left}}></div>
                    </OverlayTrigger>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col sm={4} xs={12}>
            <Card className="shadow-md custom-card-country w-100 h-100">
              <Card.Body className='custom-country'>
                <Row xs={2} sm={3} md={3} className='g-3'>
                  {countries.map((country, index) => (
                    <Col key={index} className='text-center'>
                      <div key={index} className='d-flex flex-column align-items-center'>
                        <Image src={`/flags/${country.code}.svg`} height="32" className='mb-1' alt={country.name}/>
                        <span>{country.name}</span>
                      </div>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Modal show={showModal} onHide={() => setShowModal(false)} centered size="xl" contentClassName="map-modal-content">
          <Modal.Body style={{padding:0, background: 'transparent'}}>
            <div className='w-100 position-relative' ref={svgWrapperRef}>
                  <MapSVG style={{width: '100%', height: '100%'}} />
                  {dotPositions.map((pos, idx) => (
                    <OverlayTrigger key={idx} placement="top" overlay={<Tooltip>{pos.label}</Tooltip>}>
                      <div className='pulse-dot position-absolute' style={{top: pos.top, left:pos.left}}></div>
                    </OverlayTrigger>
                  ))}
                </div>
          </Modal.Body>
        </Modal>
        
      </Container>   
      
      
    </>
  );
}

export default WorldMap;