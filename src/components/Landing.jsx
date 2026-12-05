import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { projects } from '../data/projects.js';
import { SiteFooter } from './Common.jsx';

export default function Landing() {
  return (
    <div className="theme-landing">
      <header className="landing-hero text-center text-white">
        <Container>
          <div className="eyebrow text-accent-soft">Premium residential projects in Bengaluru</div>
          <h1 className="display-4 fw-semibold mb-3">Two homes. <em className="text-accent-soft fw-normal">Two landmarks.</em></h1>
          <p className="lead text-soft mx-auto" style={{ maxWidth: 620 }}>
            Explore each project: floor plans, amenities, specifications, location and direct enquiry.
          </p>
        </Container>
      </header>

      <main className="landing-main">
        <Container>
          <Row className="g-4">
            {projects.map((p) => (
              <Col md={6} key={p.slug}>
                <Card as="a" href={`${p.slug}/`} className="project-card h-100 border-0 shadow-lg text-decoration-none text-reset">
                  <div className="project-ph" style={{ backgroundImage: `url(${p.heroImage})` }} role="img" aria-label={p.name} />
                  <Card.Body className="p-4 p-lg-5">
                    <div className="eyebrow">{p.builder}</div>
                    <h2 className="font-serif mb-2">{p.name}</h2>
                    <p className="text-secondary mb-3">{p.intro}</p>
                    <div className="d-flex flex-wrap gap-2 mb-4">
                      {p.badges.slice(0, 4).map((b) => <Badge key={b} bg="light" text="dark" className="fw-normal rounded-pill px-3 py-2">{b}</Badge>)}
                    </div>
                    <span className="fw-semibold text-accent">View project <i className="bi bi-arrow-right" /></span>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </main>

      <SiteFooter brand="Sri Nandana Paradise & Platinum Landmark" note="Images are artist's impressions. Information is subject to change without prior notice. This website is for information only and is not a legal offer." backHref={null} />
    </div>
  );
}
