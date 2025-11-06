import React from "react";
import { Container } from "react-bootstrap";

const Place = () => {
    return (
        <Container className="py-5 text-center">
            <h2 className="fw-bold mb-4 text-success">Place</h2>
            <p className="lead text-muted">
                Find the best venues, studios, or event locations for your hobby sessions.
            </p>
        </Container>
    );
};

export default Place;
