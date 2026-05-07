import React from 'react';

const SkillCard = ({ skill }) => {
  return (
    <div className="skill-card">
      <div className="skill-card-header">
        <div className="skill-icon">
          {skill.name.charAt(0)}
        </div>
        <div className={`skill-level ${skill.level.toLowerCase()}`}>
          {skill.level}
        </div>
      </div>

      <h3 className="skill-name">{skill.name}</h3>

      <div className="skill-stats">
        <span>👥</span>
        <span>{skill.users} users/mentors</span>
      </div>

      <button className="btn-secondary">
        View Details
      </button>
    </div>
  );
};

export default SkillCard;
