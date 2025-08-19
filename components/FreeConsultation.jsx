// Free Consultation Section
import React from "react";
import styled from 'styled-components';

const StyledForm = styled.div`
  .form_area {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    background-color: #124076;
    height: auto;
    width: auto;
    
    border-radius: 20px;
    box-shadow: 3px 4px 0px 1px #E99F4C;
    padding: 30px 35px;
    max-width: 520px;
    margin: 0 auto;
  }

  .title {
    color: white;
    font-weight: 900;
    font-size: 1.8em;
    margin-top: 0;
    margin-bottom: 12px;
    text-align: center;
  }

  .sub_title {
    font-weight: 600;
    margin: 4px 0 6px 0;
    color: white;
    font-size: 14px;
  }

  .form_group {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin: 8px 0;
    width: 100%;
  }

  .form_group_row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    width: 100%;
    margin: 8px 0;
  }

  .form_style {
    outline: none;
    
    box-shadow: 3px 4px 0px 1px #E99F4C;
    width: 100%;
    padding: 12px;
    border-radius: 4px;
    font-size: 14px;
    background-color: white;
  }

  .form_style:focus {
    transform: translateY(4px);
    box-shadow: 1px 2px 0px 0px #E99F4C;
  }

  .btn {
    padding: 15px;
    margin: 20px 0 10px 0;
    width: 100%;
    font-size: 16px;
    background: #FF9B00;
    border-radius: 10px;
    font-weight: 800;
    box-shadow: 3px 3px 0px 0px #E99F4C;
    
    color: white;
    cursor: pointer;
  }

  .btn:hover {
    opacity: .9;
  }

  .btn:focus {
    transform: translateY(4px);
    box-shadow: 1px 2px 0px 0px #E99F4C;
  }

  .orange_line {
    width: 70px;
    height: 4px;
    background: #E99F4C;
    margin: 8px auto 18px auto;
    border-radius: 2px;
  }
`;

export default function FreeConsultationSection() {
  return (
    <section className="relative h-[600px] overflow-hidden">
      {/* Background Image */}
      <img
        src="/contact_bg.jpg"
        alt="gavel"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Form Content */}
      <div className="relative z-20 flex justify-center items-center w-full h-full py-8">
        <StyledForm>
          <div className="form_area">
            <p className="title">Free Consultation</p>
            <div className="orange_line"></div>

            <form>
              <div className="form_group_row">
                <div className="form_group">
                  <label className="sub_title" htmlFor="name">Name</label>
                  <input 
                    placeholder="Enter your name" 
                    className="form_style" 
                    type="text" 
                    id="name"
                  />
                </div>
                <div className="form_group">
                  <label className="sub_title" htmlFor="phone">Phone</label>
                  <input 
                    placeholder="Enter your phone" 
                    className="form_style" 
                    type="text" 
                    id="phone"
                  />
                </div>
              </div>

              <div className="form_group_row">
                <div className="form_group">
                  <label className="sub_title" htmlFor="category">Category</label>
                  <select className="form_style" id="category">
                    <option>Health Law</option>
                    <option>Criminal Law</option>
                    <option>Family Law</option>
                    <option>Corporate Law</option>
                  </select>
                </div>
                <div className="form_group">
                  <label className="sub_title" htmlFor="email">Email</label>
                  <input 
                    placeholder="Enter your email" 
                    className="form_style" 
                    type="email" 
                    id="email"
                  />
                </div>
              </div>

              <div className="form_group">
                <label className="sub_title" htmlFor="message">Your Message</label>
                <textarea
                  placeholder="Enter your message"
                  className="form_style"
                  id="message"
                  rows="2"
                ></textarea>
              </div>

              <button type="submit" className="btn">
                Submit Now
              </button>
            </form>
          </div>
        </StyledForm>
      </div>
    </section>
  );
}
