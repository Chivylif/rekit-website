import { Col, Row } from "antd";
import React from "react";
import { company, contact } from "../../constants/site";

const headingStyle = "font-bold font-raleway text-base uppercase";

const EmailLink = ({ email }) => (
  <a rel="noopener noreferrer" href={`mailto:${email}`} className="underline">
    {email}
  </a>
);

const ContactDetails = ({ showAbout = false }) => {
  return (
    <>
      <Row>
        <Col span={24}>
          <div className="flex w-9/12 flex-col">
            <h2 className={headingStyle}>our location</h2>
            <address className="my-1">{contact.address}</address>
            {contact.phones.map((phone) => (
              <div key={phone} className="font-bold font-inter text-base">
                {phone}
              </div>
            ))}
          </div>
        </Col>
        <Col span={24}>
          <div className="my-10">
            <h2 className={headingStyle}>CAREERS</h2>
            <EmailLink email={contact.careersEmail} />
          </div>
        </Col>
      </Row>
      {showAbout && (
        <Row>
          <Col>
            <h2 className={headingStyle}>SAY HELLO!</h2>
            <div className="py-1">{company.about}</div>
            <EmailLink email={contact.email} />
          </Col>
        </Row>
      )}
    </>
  );
};

export default ContactDetails;
