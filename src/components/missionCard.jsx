import '../styles/missionCard.css';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Container from 'react-bootstrap/Container';

const cardData =[
  "Headquarters",
  "Permanent Mission of the United Nations",
  "Consulate General",
  "High Commission",
  "Embassy"
];

function missionCard() {
  return (
    <Container className="custom-container">
      <Row  className="g-4 justify-content-center">
        {cardData.map((title, idx) => (
          <Col xs={12} sm={6} md={4} lg={3} xl={2} key={idx}>
            <Card className="custom-card shadow-md h-100">
              <Card.Body>
                <div>
                  <Card.Title className='fw-semibold custom-title'>{title}</Card.Title>
                  <Card.Text className='text-muted small custom-sub'>
                    {idx === 0 ? "12 Sections" : `${idx + 2} Missions`}
                  </Card.Text>
                </div>
                <div className='text-muted small mt-3 custom-text'>Last updated 3 mins ago</div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>    
  );
}

export default missionCard;