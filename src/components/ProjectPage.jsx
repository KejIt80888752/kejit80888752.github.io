import { Container, Row, Col, Card, Button, Badge, ListGroup } from 'react-bootstrap';
import { SectionHead, SiteNav, SiteFooter, FloatingWhatsApp, ImageGrid, EnquiryForm } from './Common.jsx';

// One template renders both project sites; the data file supplies all content.
export default function ProjectPage({ p }) {
  const anchors = [
    ['#homes', 'Homes'],
    ['#plans', 'Floor plans'],
    ['#amenities', 'Amenities'],
    ['#specs', 'Specs'],
    ['#location', 'Location'],
  ];

  return (
    <div className={`theme-${p.theme}`}>
      <SiteNav brand={p.shortName} waNumber={p.contact.whatsapp} anchors={anchors} />

      {/* HERO */}
      <header id="top" className="hero d-flex align-items-end" style={{ backgroundImage: `url(${p.heroImage})` }}>
        <Container className="hero-inner pb-5">
          <div className="eyebrow text-accent-soft">{p.builder}</div>
          <h1 className="display-3 fw-semibold text-white mb-2">{p.name}</h1>
          <p className="fs-4 text-hero-gold mb-3 font-serif">{p.tagline}</p>
          <p className="lead text-soft mb-4 hero-sub">{p.intro}</p>
          <div className="hero-cta d-flex flex-wrap gap-2 mb-4 mb-lg-5">
            <Button href="#enquire" variant="accent" size="lg" className="rounded-pill px-4 fw-semibold">Book a site visit</Button>
            <Button href={`https://wa.me/${p.contact.whatsapp}`} target="_blank" rel="noopener" variant="wa" size="lg" className="rounded-pill px-4 fw-semibold">
              <i className="bi bi-whatsapp me-2" />WhatsApp us
            </Button>
            <Button href="#plans" variant="outline-light" size="lg" className="rounded-pill px-4">View floor plans</Button>
          </div>
          <div className="d-flex flex-wrap gap-2">
            {p.badges.map((b) => (
              <Badge key={b} bg="transparent" className="badge-gold fw-normal px-3 py-2 rounded-pill">{b}</Badge>
            ))}
          </div>
        </Container>
      </header>

      {/* STATS */}
      <section className="stats-bar">
        <Container>
          <Row className="g-0 text-center">
            {p.stats.map((s, i) => (
              <Col key={s.label} xs={6} lg={3} className={`stat py-4 ${i % 2 === 0 ? 'border-end-stat' : ''} ${i < 2 ? 'border-bottom-stat-sm' : ''} ${i < 3 ? 'border-end-lg' : ''}`}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <SectionHead eyebrow={p.about.eyebrow} title={p.about.title} text={p.about.text} />
              <Row className="g-2 mt-1">
                {p.about.checks.map((c) => (
                  <Col sm={6} key={c}>
                    <div className="check-item"><i className="bi bi-check2-circle text-accent me-2" />{c}</div>
                  </Col>
                ))}
              </Row>
            </Col>
            <Col lg={6}>
              <div className="rounded-4 overflow-hidden shadow-soft photo-frame">
                <img src={p.about.image} alt={p.about.imageAlt} className="w-100 h-100 object-fit-cover" loading="lazy" />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* HOMES */}
      <section className="section section-alt" id="homes">
        <Container>
          <SectionHead eyebrow={p.homes.eyebrow} title={p.homes.title} text={p.homes.text} />
          <Row className="g-4">
            {p.homes.items.map((h) => (
              <Col md={6} lg={p.homes.items.length === 4 ? 3 : 4} key={h.type}>
                <Card className="unit-card h-100 border-0 shadow-soft">
                  <Card.Body className="p-4">
                    <div className="unit-icon mb-3"><i className={`bi ${h.icon}`} /></div>
                    <Card.Title className="font-serif fs-2 mb-1">{h.type}</Card.Title>
                    <div className="unit-area mb-3">{h.area}</div>
                    <ListGroup variant="flush" className="small">
                      {h.points.map((pt) => (
                        <ListGroup.Item key={pt} className="px-0 py-2 bg-transparent text-secondary">{pt}</ListGroup.Item>
                      ))}
                    </ListGroup>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
          <p className="small text-secondary mt-4 mb-0">Areas are approximate super built-up sizes as stated in the project brochure.</p>
        </Container>
      </section>

      {/* PLANS */}
      <section className="section" id="plans">
        <Container>
          <SectionHead eyebrow={p.plans.eyebrow} title={p.plans.title} text="Tap any plan to view it full size." center />
          <ImageGrid variant="plans" items={p.plans.items} />
        </Container>
      </section>

      {/* GALLERY */}
      <section className="section section-dark" id="gallery">
        <Container>
          <SectionHead eyebrow={p.gallery.eyebrow} title={p.gallery.title} text={p.gallery.text} light />
          <ImageGrid items={p.gallery.items.map((g) => ({ ...g, alt: g.alt }))} />
        </Container>
      </section>

      {/* AMENITIES */}
      <section className="section" id="amenities">
        <Container>
          <SectionHead eyebrow={p.amenities.eyebrow} title={p.amenities.title} text={p.amenities.text} />
          <Row className="g-3">
            {p.amenities.items.map(([icon, label]) => (
              <Col xs={6} md={4} lg={3} key={label}>
                <div className="amenity h-100">
                  <span className="amenity-icon"><i className={`bi ${icon}`} /></span>
                  <span className="fw-medium">{label}</span>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* SPECS */}
      <section className="section section-dark" id="specs">
        <Container>
          <SectionHead eyebrow={p.specs.eyebrow} title={p.specs.title} light />
          <Row className="g-4">
            {p.specs.items.map(([title, text]) => (
              <Col md={6} lg={4} key={title}>
                <div className="spec h-100">
                  <h3 className="h5 text-accent-soft fw-semibold mb-2">{title}</h3>
                  <p className="mb-0 text-soft">{text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* LOCATION */}
      <section className="section section-alt" id="location">
        <Container>
          <Row className="g-5 align-items-start">
            <Col lg={6}>
              <SectionHead eyebrow={p.location.eyebrow} title={p.location.title} text={p.location.text} />
              <ListGroup className="shadow-soft rounded-4 overflow-hidden">
                {p.location.distances.map(([place, dist]) => (
                  <ListGroup.Item key={place} className="d-flex justify-content-between gap-3 py-3 border-0 border-bottom">
                    <span className="fw-medium">{place}</span>
                    <span className="text-accent fw-bold text-nowrap">{dist}</span>
                  </ListGroup.Item>
                ))}
              </ListGroup>
              <p className="small text-secondary mt-2">Distances are approximate, as stated in the project brochure.</p>
            </Col>
            <Col lg={6}>
              <Card className="map-card border-0 rounded-4 shadow-soft text-white p-4 p-lg-5">
                <div className="eyebrow text-accent-soft">Project address</div>
                <h3 className="font-serif mb-3">{p.name}</h3>
                <p className="text-soft">{p.location.address}</p>
                <Row className="g-3 mt-1 mb-4">
                  {p.location.near.map(([k, v]) => (
                    <Col xs={6} key={k}>
                      <div className="near-tile h-100">
                        <div className="near-k">{k}</div>
                        <div className="small">{v}</div>
                      </div>
                    </Col>
                  ))}
                </Row>
                <Button href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.location.mapQuery)}`} target="_blank" rel="noopener" variant="accent" className="rounded-pill px-4 fw-semibold">
                  <i className="bi bi-geo-alt me-2" />Open in Google Maps
                </Button>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ENQUIRE + CONTACT */}
      <section className="section section-dark" id="enquire">
        <Container>
          <Row className="g-5 align-items-start">
            <Col lg={6}>
              <SectionHead eyebrow="Get in touch" title="Book your site visit" text={`Talk to our sales team for pricing, availability, payment plans and the latest offers.`} light />
              <a href={`tel:${p.contact.phone}`} className="contact-phone d-inline-block mb-3">
                <i className="bi bi-telephone me-2" />{p.contact.phoneDisplay}
              </a>
              <div className="d-flex flex-wrap gap-2 mb-4">
                <Button href={`https://wa.me/${p.contact.whatsapp}`} target="_blank" rel="noopener" variant="wa" className="rounded-pill px-4 fw-semibold">
                  <i className="bi bi-whatsapp me-2" />WhatsApp
                </Button>
                <Button href={`mailto:${p.contact.email}`} variant="outline-light" className="rounded-pill px-4">
                  <i className="bi bi-envelope me-2" />Email
                </Button>
              </div>
              <dl className="contact-dl mb-0">
                {p.contact.details.map(([k, v]) => (
                  <div key={k} className="mb-3">
                    <dt className="text-accent-soft small text-uppercase fw-bold">{k}</dt>
                    <dd className="text-soft mb-0">{v}</dd>
                  </div>
                ))}
              </dl>
            </Col>
            <Col lg={6}>
              <EnquiryForm waNumber={p.contact.whatsapp} projectName={p.name} configs={p.contact.configs} />
            </Col>
          </Row>
        </Container>
      </section>

      <SiteFooter brand={p.name} note={`${p.footerNote} RERA: ${p.contact.rera}.`} />
      <FloatingWhatsApp waNumber={p.contact.whatsapp} />
    </div>
  );
}
