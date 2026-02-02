import React from 'react';
import styled from 'styled-components';

const StyledWrapper = styled.div`
  .card {
    position: relative;
    width: 220px;
    height: 320px;
    background: linear-gradient(135deg, rgba(18, 64, 118, 0.9), rgba(255, 155, 0, 0.4));
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    font-size: 16px;
    font-weight: normal;
    border-radius: 15px;
    cursor: pointer;
    padding: 20px;
    box-sizing: border-box;
    border: 1px solid #ead42dff;
    color: white;
  }

  .card-header {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
  }

  .user-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: #f3f3f3;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    margin-right: 10px;
  }

  .card::before,
  .card::after {
    position: absolute;
    content: "";
    width: 20%;
    height: 20%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 25px;
    font-weight: bold;
    background: linear-gradient(135deg, rgba(255, 155, 0, 0.4), rgba(18, 64, 188, 0.5));
    transition: all 0.5s;
  }

  .card::before {
    top: 0;
    right: 0;
    border-radius: 0 15px 0 100%;
  }

  .card::after {
    bottom: 0;
    left: 0;
    border-radius: 0 100%  0 15px;
  }

  .card:hover::before,
  .card:hover:after {
    width: 100%;
    height: 100%;
    border-radius: 15px;
    transition: all 0.5s;
  }

  .card:hover:after {
    content: "Raziya";
    color: white;
  }
`;

const StyledCard = ({ city, text }) => {
  return (
    <StyledWrapper>
      <div className="card">
        <div className="card-header">
          <div className="user-icon">👤</div>
          <h3 style={{ color: 'white', fontWeight: 'bold', margin: 0 }}>{city},</h3>
        </div>
        <p style={{ color: '#fff', fontSize: '14px' }}>{text}</p>
      </div>
    </StyledWrapper>
  );
};

export default StyledCard;
