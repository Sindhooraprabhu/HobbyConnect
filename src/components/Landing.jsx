import React, { useState } from "react";
import { Card, Button, Form, Spinner } from "react-bootstrap";
import {
    FaGoogle,
    FaFacebook,
    FaUsers,
    FaMapMarkerAlt,
    FaBoxOpen,
    FaCalendarAlt,
    FaPlus,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom"; // ✅ Added for navigation

const Landing = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate(); // ✅ Hook to navigate between pages

    // 🔗 Connect frontend login to backend
    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();
            setLoading(false);

            if (res.ok) {
                alert("Login successful!");
                localStorage.setItem("userToken", data.token);
            } else {
                alert(data.message || "Login failed");
            }
        } catch (error) {
            console.error(error);
            setLoading(false);
            alert("Something went wrong. Please try again.");
        }
    };

    return (
        <div className="container py-5">
            {/* ---------- HERO SECTION ---------- */}
            <div className="row align-items-center my-5">
                <div className="col-md-6" data-aos="fade-right">
                    <h1 className="fw-bold mb-3">
                        Explore your <span className="text-primary">hobby</span> or{" "}
                        <span className="text-danger">passion</span>
                    </h1>
                    <p className="lead text-muted">
                        Sign in to interact with a community of fellow hobbyists and experts.
                        Connect, learn, and share experiences about cooking, gardening,
                        sports, art, and more.
                    </p>
                    <p className="text-muted">
                        Add your listings and promote yourself, your services, products, or
                        events. Join HobbyConnect and enjoy the ride!
                    </p>

                    {/* 🖼️ ADD YOUR LOGO IMAGE BELOW TEXT */}
                    <img
                        src="/images/landing-banner.png"
                        alt="HobbyConnect Illustration"
                        className="img-fluid rounded mt-4 shadow-sm"
                        style={{ maxWidth: "90%", borderRadius: "15px" }}
                    />
                </div>

                {/* ---------- SIGN-IN SECTION ---------- */}
                <div className="col-md-6" data-aos="fade-left">
                    <div className="p-4 shadow rounded bg-white">
                        <h4 className="mb-3 fw-bold">Sign In</h4>
                        <p className="text-muted small mb-4">
                            Join or continue with your favorite platform
                        </p>

                        <div className="d-grid gap-2 mb-3">
                            <Button variant="outline-danger">
                                <FaGoogle className="me-2" /> Continue with Google
                            </Button>
                            <Button variant="outline-primary">
                                <FaFacebook className="me-2" /> Continue with Facebook
                            </Button>
                        </div>

                        <hr />

                        <Form onSubmit={handleLogin}>
                            <Form.Group className="mb-3" controlId="formEmail">
                                <Form.Control
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </Form.Group>
                            <Form.Group className="mb-3" controlId="formPassword">
                                <Form.Control
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </Form.Group>

                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <Form.Check label="Remember me" />
                                <a href="/" className="small text-decoration-none text-primary">
                                    Forgot password?
                                </a>
                            </div>

                            <Button variant="primary" className="w-100" type="submit" disabled={loading}>
                                {loading ? <Spinner animation="border" size="sm" /> : "Continue"}
                            </Button>
                        </Form>

                        <p className="mt-3 text-center small">
                            New here?{" "}
                            <a href="/signup" className="text-primary text-decoration-none">
                                Join In
                            </a>
                        </p>
                    </div>
                </div>
            </div>

            {/* ---------- CATEGORY CARDS ---------- */}
            <div className="row g-4 mt-5">
                <div className="col-md-6 col-lg-3" data-aos="fade-up">
                    <Card className="h-100 text-center shadow-sm p-3 border-0">
                        <FaUsers className="fs-1 text-primary mb-3" />
                        <Card.Title>People</Card.Title>
                        <Card.Text>
                            Find a teacher, coach, or expert for your hobby interest in your locality.
                        </Card.Text>
                        <Button variant="outline-primary" onClick={() => navigate("/people")}>
                            Connect
                        </Button>
                    </Card>
                </div>

                <div className="col-md-6 col-lg-3" data-aos="fade-up">
                    <Card className="h-100 text-center shadow-sm p-3 border-0">
                        <FaMapMarkerAlt className="fs-1 text-success mb-3" />
                        <Card.Title>Place</Card.Title>
                        <Card.Text>
                            Find a class, school, or event venue that suits your hobby.
                        </Card.Text>
                        <Button variant="outline-success" onClick={() => navigate("/place")}>
                            Meet Up
                        </Button>
                    </Card>
                </div>

                <div className="col-md-6 col-lg-3" data-aos="fade-up">
                    <Card className="h-100 text-center shadow-sm p-3 border-0">
                        <FaBoxOpen className="fs-1 text-warning mb-3" />
                        <Card.Title>Product</Card.Title>
                        <Card.Text>
                            Buy or borrow hobby-related supplies or tools from the community.
                        </Card.Text>
                        <Button variant="outline-warning" onClick={() => navigate("/product")}>
                            Get It
                        </Button>
                    </Card>
                </div>

                <div className="col-md-6 col-lg-3" data-aos="fade-up">
                    <Card className="h-100 text-center shadow-sm p-3 border-0">
                        <FaCalendarAlt className="fs-1 text-danger mb-3" />
                        <Card.Title>Program</Card.Title>
                        <Card.Text>
                            Attend workshops, meetups, and training sessions on your hobby.
                        </Card.Text>
                        <Button variant="outline-danger" onClick={() => navigate("/program")}>
                            Attend
                        </Button>
                    </Card>
                </div>
            </div>

            {/* ---------- ADD YOUR OWN ---------- */}
            <div className="mt-5" data-aos="fade-up">
                <Card className="shadow-sm border-0 p-4">
                    <div className="d-flex align-items-center">
                        <FaPlus className="fs-3 text-primary me-3" />
                        <div>
                            <h5 className="fw-bold">Add your own</h5>
                            <p className="mb-2 text-muted">
                                Are you a teacher or expert? Do you sell or rent out equipment, venues, or event tickets?
                                Go ahead and add your own page on HobbyConnect!
                            </p>
                            <Button variant="primary" onClick={() => navigate("/add")}>
                                Add Now
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Landing;
