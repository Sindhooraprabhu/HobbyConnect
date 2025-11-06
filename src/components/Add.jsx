import React from "react";
import { Container, Button, Form } from "react-bootstrap";

const Add = () => {
    return (
        <Container className="py-5">
            <h2 className="fw-bold text-center mb-4 text-primary">Add Your Hobby Page</h2>
            <Form className="mx-auto" style={{ maxWidth: "500px" }}>
                <Form.Group className="mb-3">
                    <Form.Label>Title</Form.Label>
                    <Form.Control type="text" placeholder="Enter your page title" />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Description</Form.Label>
                    <Form.Control as="textarea" rows={3} placeholder="Write about your service or event" />
                </Form.Group>
                <Button variant="primary" type="submit" className="w-100">
                    Submit
                </Button>
            </Form>
        </Container>
    );
};

export default Add;
