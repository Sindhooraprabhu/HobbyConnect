import React from "react";
import { Container } from "react-bootstrap";

const People = () => {
    return (
        <Container className="py-5 text-center">
            <h2 className="fw-bold mb-4 text-primary">People</h2>
            <p className="lead text-muted">
                Discover fellow hobbyists and connect with mentors, coaches, and enthusiasts near you!
            </p>
        </Container>
    );
};

export default People;
