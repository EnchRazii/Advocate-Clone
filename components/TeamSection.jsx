import React from "react";
import styled from 'styled-components';

const teamMembers = [
  {
    name: "Jhon Smith",
    role: "Senior Lawyer",
    img: "https://themewagon.github.io/justlaw/assets/img/team/team_1.jpg",
    description: "Experienced lawyer with 10+ years in corporate law",
  },
  {
    name: "Emma Bunton",
    role: "Professional Lawyer",
    img: "https://themewagon.github.io/justlaw/assets/img/team/team_2.jpg",
    description: "Specializes in criminal defense and civil litigation",
  },
  {
    name: "Bunton Jonathon",
    role: "Top Rated Lawyer",
    img: "https://themewagon.github.io/justlaw/assets/img/team/team_3.jpg",
    description: "Expert in family law and personal injury cases",
  },
];

const TeamCard = ({ member }) => {
  return (
    <StyledWrapper>
      <div className="book">
        <img src={member.img} alt={member.name} className="background-image" />
        <div className="cover">
          <h3>{member.name}</h3>
          <p className="role">{member.role}</p>
          <p className="description">{member.description}</p>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .book {
    position: relative;
    border-radius: 15px;
    width: 280px;
    height: 350px;
    background: #000;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    transform: preserve-3d;
    perspective: 2000px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    margin: 0 auto;
    overflow: hidden;
  }

  .background-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 15px;
    z-index: 0;
  }

  .cover {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, rgba(18, 64, 118, 0.5), rgba(255, 155, 0, 0.4));
    border-radius: 15px;
    cursor: pointer;
    transition: all 0.6s ease;
    transform-origin: left;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 20px;
    z-index: 1;
  }

  .cover h3 {
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 10px;
    color: white;
  }

  .cover .role {
    font-size: 16px;
    font-weight: 600;
    color: #FFD700;
    margin-bottom: 15px;
  }

  .cover .description {
    font-size: 14px;
    line-height: 1.5;
    color: rgba(255, 255, 255, 0.9);
    font-weight: normal;
  }

  .book:hover .cover {
    transition: all 0.6s ease;
    transform: rotateY(-120deg);
  }

  @media (max-width: 768px) {
    .book {
      width: 250px;
      height: 320px;
    }
  }
`;

export default function TeamSection() {
  return (
    <section className="py-16 bg-gray-50 mb-20 mt-15">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-900">Team Mates</h2>

        {/* Red Double Underline */}
        <div className="mb-10">
          {/* Red line */}
          <div className="w-20 h-[3px] bg-[#FF9B00] mx-auto relative mt-7 overflow-hidden">
            {/* Sliding white bar */}
            <span className="absolute top-0 left-0 h-full w-3 bg-white animate-slide-stop"></span>
          </div>
        </div>

        {/* Team Grid */}
     <div 
  className="
    grid 
    grid-cols-3        /* 📱 Mobile: 1 column */
    sm:grid-cols-2     /* 📱 Tablet: 2 column */
    md:grid-cols-3     /* 💻 Desktop: 3 column */
    gap-8 
    max-w-6xl mx-auto px-4
    place-items-center
  "
>
  {teamMembers.map((member, index) => (
    <div className="w-full max-w-sm">   {/* 📱 Mobile width control */}
      <TeamCard key={index} member={member} />
    </div>
  ))}
</div>
</div>
    </section>
  );
}
