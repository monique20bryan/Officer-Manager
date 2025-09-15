import '../styles/ListCard.css';
import React from "react";
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Button from 'react-bootstrap/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faDownload} from '@fortawesome/free-solid-svg-icons';
import {faTrash} from '@fortawesome/free-solid-svg-icons';

function FileListCard() {

  const files = [
    { name: 'sample.pdf', size: '123kb' },
    { name: 'sample2.pdf', size: '321kb' },
  ];

  return (
    <Card className="mb-3">
      <Card.Header><strong>Files</strong></Card.Header>
      <ListGroup variant="flush">
        {files.map((file, idx) => (
          <ListGroup.Item key={idx} className="file-item d-flex justify-content-between align-items-center">
            <div>
              {file.name} <span className="text-muted ms-2">{file.size}</span>
            </div>
            <div className="file-actions">
              <Button size="sm" className="icon-btn custom-action-edit me-2">
                <FontAwesomeIcon icon={faDownload} />
              </Button>
              <Button size="sm" className="icon-btn custom-action-delete">
                <FontAwesomeIcon icon={faTrash} />
              </Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Card>
  );
}

export default FileListCard;
