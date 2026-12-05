import { useEffect, useState } from 'react';
import { Container, Navbar, Nav, Button, Modal, Form, Row, Col } from 'react-bootstrap';

// Section heading used across pages
export function SectionHead({ eyebrow, title, text, center = false, light = false }) {
  return (
    <div className={`section-head mb-4 pb-1 ${center ? 'text-center' : ''}`}>
      <div className="eyebrow">{eyebrow}</div>
      <h2 className={light ? 'text-white' : ''}>{title}</h2>
      {text && <p className={`lead mb-0 mt-2 ${light ? 'text-soft' : 'text-secondary'} ${center ? 'mx-auto' : ''}`} style={{ maxWidth: 680 }}>{text}</p>}
    </div>
  );
}

// Sticky top navbar; collapses to a hamburger menu on phones
export function SiteNav({ brand, waNumber, anchors }) {
  return (
    <Navbar expand="lg" variant="dark" fixed="top" className="site-nav py-2" collapseOnSelect>
      <Container>
        <Navbar.Brand href="#top" className="brand">{brand}</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" className="border-0" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            {anchors.map(([href, label]) => (
              <Nav.Link key={href} href={href} className="px-lg-3">{label}</Nav.Link>
            ))}
            <Nav.Link href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener" className="px-lg-3">
              <i className="bi bi-whatsapp me-1" aria-hidden="true" />WhatsApp
            </Nav.Link>
            <Button href="#enquire" variant="accent" size="sm" className="ms-lg-2 mt-2 mt-lg-0 rounded-pill px-3">
              Enquire now
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export function SiteFooter({ brand, note, backHref = '../', backLabel = 'All projects' }) {
  return (
    <footer className="site-footer py-5">
      <Container>
        <Row className="g-4 align-items-start">
          <Col md={8}>
            <div className="brand fs-4 mb-2">{brand}</div>
            <p className="small mb-2">&copy; 2026 {brand}. All rights reserved.</p>
            <p className="small mb-0 text-footer-muted">{note}</p>
          </Col>
          <Col md={4} className="text-md-end">
            {backHref && <a href={backHref} className="footer-link">&larr; {backLabel}</a>}
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export function FloatingWhatsApp({ waNumber }) {
  return (
    <a
      className="float-wa btn btn-wa rounded-pill shadow"
      href={`https://wa.me/${waNumber}`}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
    >
      <i className="bi bi-whatsapp" aria-hidden="true" /> <span className="d-none d-sm-inline">Chat with us</span>
    </a>
  );
}

// Image grid with a fullscreen viewer (prev/next, keyboard and swipe-friendly buttons)
export function ImageGrid({ items, variant = 'gallery' }) {
  const [index, setIndex] = useState(null);
  const open = index !== null;
  const item = open ? items[index] : null;
  const step = (d) => setIndex((i) => (i + d + items.length) % items.length);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const isPlan = variant === 'plans';

  return (
    <>
      <Row className="g-3 g-lg-4">
        {items.map((it, i) => (
          <Col key={it.src} xs={12} md={it.wide && !isPlan ? 12 : isPlan ? 6 : 6} lg={it.wide && !isPlan ? 12 : isPlan ? 6 : 4}>
            <button type="button" className={`tile ${isPlan ? 'tile-plan' : ''} w-100 p-0 border-0`} onClick={() => setIndex(i)} aria-label={`View ${it.alt}`}>
              <img src={it.src} alt={it.alt} loading="lazy" className={isPlan ? 'tile-plan-img' : ''} />
              <span className="tile-cap">{isPlan ? it.label : it.caption}</span>
            </button>
          </Col>
        ))}
      </Row>

      <Modal show={open} onHide={() => setIndex(null)} fullscreen="sm-down" centered size="xl" contentClassName="lightbox-content border-0">
        <Modal.Body className="p-0 position-relative lightbox-body">
          <Button variant="light" className="lb-btn lb-close" onClick={() => setIndex(null)} aria-label="Close">
            <i className="bi bi-x-lg" />
          </Button>
          {item && <img src={item.src} alt={item.alt} className="lb-img" />}
          {items.length > 1 && (
            <>
              <Button variant="light" className="lb-btn lb-prev" onClick={() => step(-1)} aria-label="Previous image">
                <i className="bi bi-chevron-left" />
              </Button>
              <Button variant="light" className="lb-btn lb-next" onClick={() => step(1)} aria-label="Next image">
                <i className="bi bi-chevron-right" />
              </Button>
            </>
          )}
          {item && <div className="lb-caption">{item.alt}</div>}
        </Modal.Body>
      </Modal>
    </>
  );
}

// Enquiry form: opens WhatsApp with the visitor's own message. Nothing is stored on this site.
export function EnquiryForm({ waNumber, projectName, configs }) {
  const [form, setForm] = useState({ name: '', phone: '', config: configs[0], message: '' });
  const [error, setError] = useState('');
  const [validated, setValidated] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setValidated(true);
    const phoneOk = /^[+0-9 ()-]{10,15}$/.test(form.phone.trim());
    if (!form.name.trim() || !phoneOk) {
      setError('Please enter your name and a valid phone number.');
      return;
    }
    setError('');
    const text =
      `Hi, I am interested in ${projectName}.\n` +
      `Name: ${form.name.trim()}\nPhone: ${form.phone.trim()}\nConfiguration: ${form.config}` +
      (form.message.trim() ? `\nMessage: ${form.message.trim()}` : '');
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  return (
    <Form noValidate validated={validated} onSubmit={onSubmit} className="enquiry-form bg-white text-dark rounded-4 p-4 p-lg-5 shadow-lg">
      <h3 className="h4 fw-bold mb-1">Request a call back</h3>
      <p className="text-secondary small mb-4">Our team will reply on WhatsApp or call you.</p>
      <Row className="g-3">
        <Col sm={6}>
          <Form.Group controlId="enq-name">
            <Form.Label className="small fw-semibold">Full name</Form.Label>
            <Form.Control name="name" value={form.name} onChange={onChange} required placeholder="Your name" autoComplete="name" />
            <Form.Control.Feedback type="invalid">Please enter your name.</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col sm={6}>
          <Form.Group controlId="enq-phone">
            <Form.Label className="small fw-semibold">Phone number</Form.Label>
            <Form.Control name="phone" value={form.phone} onChange={onChange} required placeholder="+91 98765 43210" inputMode="tel" autoComplete="tel" />
            <Form.Control.Feedback type="invalid">Enter a valid phone number.</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col xs={12}>
          <Form.Group controlId="enq-config">
            <Form.Label className="small fw-semibold">Preferred home</Form.Label>
            <Form.Select name="config" value={form.config} onChange={onChange}>
              {configs.map((c) => <option key={c}>{c}</option>)}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col xs={12}>
          <Form.Group controlId="enq-msg">
            <Form.Label className="small fw-semibold">Message <span className="text-secondary fw-normal">(optional)</span></Form.Label>
            <Form.Control as="textarea" rows={3} name="message" value={form.message} onChange={onChange} placeholder="When would you like to visit?" />
          </Form.Group>
        </Col>
      </Row>
      {error && <div className="text-danger small mt-3">{error}</div>}
      <Button type="submit" variant="wa" className="w-100 rounded-pill fw-bold mt-4 py-2">
        <i className="bi bi-whatsapp me-2" />Send enquiry on WhatsApp
      </Button>
      <p className="text-secondary small mt-3 mb-0">
        Your enquiry opens in WhatsApp so you can review it before sending. We do not store it on this website.
      </p>
    </Form>
  );
}

