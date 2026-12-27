import Accordion from "react-bootstrap/Accordion";
import "../CSS/Faq.css";
const Faq = () => {
  return (
    <div>
      <div className="container color-1 mt-5">
        <p>Home / FAQ</p>
        <h1>Frequently asked questions</h1>
        <Accordion className="mt-3" defaultActiveKey="0">
          <Accordion.Item eventKey="0">
            <Accordion.Header>How long does shipping take?</Accordion.Header>
            <Accordion.Body>
              Standard shipping takes 3–5 business days and is free over $150.
              Express takes 1–2 days.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="1">
            <Accordion.Header>Can I return an item?</Accordion.Header>
            <Accordion.Body>
              Yes. Returns are free within 30 days if the item is unused.
              Refunds arrive within 5 business days.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="2">
            <Accordion.Header>
              Which payment methods do you accept?
            </Accordion.Header>
            <Accordion.Body>
              Credit and debit cards, PayPal, and cash on delivery in selected
              cities.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="3">
            <Accordion.Header>How do I track my order?</Accordion.Header>
            <Accordion.Body>
              Open your account, choose Orders, then Details.
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </div>
    </div>
  );
};

export default Faq;
