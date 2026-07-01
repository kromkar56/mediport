import { useState } from "react";
import { Container, Row, Col, Card, Button, Form, InputGroup, ListGroup } from "react-bootstrap";
import { Search, Upload, Camera } from "react-bootstrap-icons";

export default function MediPortDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  const handleSearch = () => {
    // TODO: integrate search API
    console.log("Searching for:", searchTerm);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    setUploadedFile(file);
    // TODO: send file to OCR backend API
    console.log("Uploaded file:", file);
  };

  const handleFindAlternatives = () => {
    // TODO: integrate backend API for alternatives
    setSuggestions(["Paracetamol 500mg", "Crocin Advance", "Calpol 650"]);
  };

  return (
    <Container fluid className="py-5 bg-light min-vh-100">
      <h1 className="text-center mb-5 fw-bold text-primary">
         MediPort – Smart Medicine Portal
      </h1>

      {/* Smart Search */}
      <Row className="justify-content-center mb-4">
        <Col md={8} lg={6}>
          <Card className="shadow-sm border-0">
            <Card.Header className="bg-primary text-white fw-semibold">
              <Search className="me-2" />
              Smart Search
            </Card.Header>
            <Card.Body>
              <InputGroup>
                <Form.Control
                  type="text"
                  placeholder="Search by name, brand, or scan barcode..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Button variant="primary" onClick={handleSearch}>
                  Search
                </Button>
                <Button variant="outline-secondary">
                  <Camera />
                </Button>
              </InputGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Prescription Upload with OCR */}
      <Row className="justify-content-center mb-4">
        <Col md={8} lg={6}>
          <Card className="shadow-sm border-0">
            <Card.Header className="bg-success text-white fw-semibold">
              <Upload className="me-2" />
              Upload Prescription (OCR)
            </Card.Header>
            <Card.Body className="text-center">
              <Form.Group controlId="formFile" className="mb-3">
                <Form.Control
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={handleFileUpload}
                />
              </Form.Group>
              {uploadedFile && (
                <p className="text-muted">
                  Uploaded: <strong>{uploadedFile.name}</strong>
                </p>
              )}
              <Button variant="success">Auto Add to Cart</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Alternative Medicine Suggestions */}
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow-sm border-0">
            <Card.Header className="bg-warning fw-semibold">
               Alternative Medicine Suggestions
            </Card.Header>
            <Card.Body>
              <div className="d-flex flex-column align-items-start">
                <Button variant="warning" className="mb-3" onClick={handleFindAlternatives}>
                  Find Alternatives
                </Button>
                {suggestions.length > 0 && (
                  <ListGroup>
                    {suggestions.map((item, idx) => (
                      <ListGroup.Item key={idx}>{item}</ListGroup.Item>
                    ))}
                  </ListGroup>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
