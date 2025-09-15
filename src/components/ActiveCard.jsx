import '../styles/ActiveCard.css';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Image from 'react-bootstrap/Image';

const activities =[
   "Allen Headley has joined Permanent Mission of the United Nations - Geneva, Switzerland",
  "Mellisa St.John was reassigned form High Commission of Barbados in Canada, Ottawa to the Embassy of Barbados, Panama",
  "Ashley Hinds has joined Embassy of Barbados - Washington, DC",
  "David Alleyne has joined Consulate-General of Barbados - Miami, Florida, United States"
];

function ActiveCard() {
  return (
    <Container>
      <Row className="g-4 justify-content-center">
        {activities.map((text, idx) => (
          <Col md={6} lg={3} key={idx}>
            <Card className='shadow-md h-100 p-2'>
              <Card.Body className="d-flex align-items-center gap-3 p-2">
                <div className="d-flex align-items-center gap-3">
                  <Image
                    src={`/avatars/avatar-${idx + 1}.jpg`}
                    roundedCircle
                    height="50"
                    className='me-2'
                    alt={`Avatar ${idx + 1}`}
                  />
                  <span className='small flex-grow-1'>{text}</span>
                </div>                
              </Card.Body>
              <small className='text-muted ms-2 mt-2 align-self-end'>30 mins ago</small>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
    
  );
}

export default ActiveCard;