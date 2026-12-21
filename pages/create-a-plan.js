import React from "react";
import AppLayout from "../layouts/AppLayout";
import Banner from "../components/Banner";
import Seo from "../components/Seo";
import NextStep from "../components/NextStep";
import SmallWrapper from "../components/SmallWrapper";
import bannerfive from "../assets/images/bannerfive.png";
import { Col, Row, Radio, Input } from "antd";
import Button from "../components/Button";
import Modal from "../components/Modal";
import Link from "next/link";
import * as gtag from '../lib/gtag'
import ContactDetails from "../components/ContactDetails";
import { cta, contact } from "../constants/site";

const { TextArea } = Input;

const checkmark = <svg width="87" height="87" viewBox="0 0 97 101" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M94.344 50.4629C94.344 77.1193 73.661 98.5543 48.3577 98.5543C23.0544 98.5543 2.37146 77.1193 2.37146 50.4629C2.37146 23.8065 23.0544 2.37146 48.3577 2.37146C73.661 2.37146 94.344 23.8065 94.344 50.4629Z" fill="#13C39C" stroke="#25FFAE" strokeWidth="4.74292"/>
<path fillRule="evenodd" clipRule="evenodd" d="M70.8088 34.9353L45.1535 68.4099L25 50.8821L28.8025 46.1204L44.2979 59.5933L66.1744 31.0664L70.8088 34.9353V34.9353Z" fill="white"/>
</svg>


const ContactUs = () => {
  const [value, setValue] = React.useState(1)
  const [done, setDone] = React.useState(false)
  const [message, setMessage] = React.useState('')


  const handleInput = (e) => {
    setMessage(e.target.value)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    gtag.event({
      action: 'submit_form',
      category: 'Contact',
      label: this.state.message,
    })

    setMessage('')
  }

  const onChange = (e) => {
    console.log("radio checked", e.target.value);
    setValue(e.target.value);
  };


  return (
    <div>
      {/* <form onSubmit={this.handleSubmit}>
          <label>
            <span>Message:</span>
            <textarea onChange={this.handleInput} value={this.state.message} />
          </label>
          <button type="submit">submit</button>
        </form> */}
      {
        done && (
          
      <Modal width="398px" openModal={done} closeModal={()=>setDone(!done)}>
        <div className="bg-white rounded-2xl text-center justify-center p-10 relative shadow-lg">
          <div className="absolute rounded-[50%] -top-[23%] left-[35%]">
            {checkmark}
          </div>
        <div>
        <h1 className="text-[#2A2F33] font-bold text-[28px] mt-6 font-inter">Success</h1>
        </div>
        <div className=" font-bold text-[20px] mt-5 font-raleway">
          <Link href="/" className="text-[#DE9A5B]">
            
          Click here to return home
            
          </Link>
        </div>
        </div>
      </Modal>
        )
      }
      <Seo page="createAPlan" />
      <AppLayout>
        <Banner
          image={bannerfive}
          headline="LET'S CREATE A PLAN TOGETHER"
          desc={contact.bannerText}
        />
        <SmallWrapper>
          <Row gutter={{ xs: 8, sm: 16, md: 24, lg: 96 }}>
            <Col xs={24} sm={24} md={24} lg={16}>
              <div className="text-[#16130F] text-base leading-[1.8rem] font-inter">
              Do you want to achieve your goals faster and easier? Do you want to track your progress and celebrate your successes?<br/> 
              <br/>
              If yes is your answer to any of these questions, then you need a plan and our advisors are only an email or call away to help create a unique financial plan for you. <br/>
              <br/>
              Don’t wait any longer. Start living your best life now
              </div>

              {/* <h1  className="my-5 font-bold text-[#050504] text-[26px]">Drop A Line</h1> */}
              <h1 id="frame" className="my-5 font-bold text-[#050504] text-[22px]">Send us a message to get started</h1>
              
              <Row>
                <Col span={24}>
                   <div className="my-5">
                  <Row gutter={16}>
                   <Col xs={24} lg={12}>
                    <Input type="text" placeholder="Enter your name" className="py-3" />
                    </Col>
                    <Col xs={24} lg={12} className="mt-5 lg:mt-0">
                    <Input type="email" placeholder="Enter your email address" className="py-3" />
                    </Col>
                  </Row>
                   </div>
                  
                  
                </Col>
                
                {/* <Col span={24}>
                <div className="my-2">
                  <Radio.Group onChange={onChange} value={value}>
                    <Radio value={1}>Enquiries</Radio>
                    <Radio value={2}>Partnerships</Radio>
                    <Radio value={3}>Others</Radio>
                  </Radio.Group>
                  </div>
                </Col> */}

                <Col span={24}>
                <div className="my-5">
                  <TextArea
                    rows={8}
                    placeholder="Share a summary of your investment objective here"
                    maxLength={6}
                  />
                  </div>
                </Col>
                
                <Col span={24}>
                  <div className="mt-10">

                  <Button
                    shape="round"
                    size="large"
                    text="send message"
                    className="mybtn highlighted_btn rounded-xl uppercase"
                    style={{borderRadius: '2rem'}}
                    onClick={()=>setDone(!done)}
                    />
                    </div>
                </Col>
              </Row>
            </Col>
            <Col xs={24} sm={24} md={24} lg={8} className="mt-10 lg:mt-0">
              <ContactDetails />
            </Col>
          </Row>
        </SmallWrapper>
        <NextStep
          {...cta.nextStep}
          height="406px"
        />
      </AppLayout>
    </div>
  );
};

export default ContactUs;
