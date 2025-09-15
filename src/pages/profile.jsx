import React from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import TopNavbar from "../components/TopNavbar";
import OfficerHeader from "../components/OfficerHeader";
import OfficerInfoCard from "../components/OfficerInfoCard";
import CurrentAssignment from "../components/CurrentAssignment";
import PreviousAssignment from "../components/PreviousAssignment";
import FileListCard from "../components/FileListCard";
import NoteListCard from "../components/NoteListCard";

function profile() {
  return (
    <>
      <header>
        <TopNavbar/>
      </header>
      <main>
        <Container className="custom-container">
          <OfficerHeader/>

          <Row>
            <Col md={4}>
              <OfficerInfoCard/>
            </Col>

            <Col md={8}>
              <CurrentAssignment/>
              <PreviousAssignment/>

              <Row>
                <Col md={6}><FileListCard/></Col>
                <Col md={6}><NoteListCard/></Col>
              </Row>

            </Col>

          </Row>

        </Container>
      </main>
    </>
  );
}

export default profile;