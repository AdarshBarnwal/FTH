import React from "react";
import "./Team.css";
import { FaLinkedin, FaEnvelope, FaGlobe } from "react-icons/fa";

const stats = [
    { icon: "👥", value: "25+", label: "Number Of WorkStream" },
    { icon: "🔬", value: "15", label: "Report Published" },
    { icon: "🌐", value: "50+", label: "Knowledge Partners" }
];

const leadershipTeam = [
    {
        image: "https://media.licdn.com/dms/image/v2/D5603AQEdbFZ1RDRDxQ/profile-displayphoto-shrink_200_200/B56Zc2jo2uGsAY-/0/1748967002946?e=1756944000&v=beta&t=D3shWBW45CX3qfSsz-88w26a_B8Aywo-7w0L5rt7KyI", 
        name: "Debjani Ghosh",
        role: "Distinguished Fellow, Frontier Tech Hub",
        description: "Leading digital transformation initiatives with 20+ years of experience in technology policy and implementation.",
        expertise: ["Digital Policy", "AI Strategy", "Innovation Management"],
        education: "President of NASSCOM, MBA (SPJIMR SP Jain Institute of Management & Research)",
        social: { linkedin: "#", email: "#", website: "#" }
    },
    {
        image: "https://media.licdn.com/dms/image/v2/C4E03AQG9rbqBDV6sKQ/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1517660247649?e=1756944000&v=beta&t=DR8XjBMOMYHVAJ6rfJ2-MbGVSJmxS9mGTvLkuprw0jw",
        name: "Neeraj Huddar",
        role: "Resident Fellow, Frontier Tech Hub",
        description: "Pioneering research in artificial intelligence and quantum computing applications for government and industry.",
        expertise: ["Artificial Intelligence", "Quantum Computing", "Research Strategy"],
        education: "IIT Bombay, IIM Ahmedabad",
        social: { linkedin: "#", email: "#", website: "#" }
    },
    {
        image: "https://media.licdn.com/dms/image/v2/C5603AQHotQcJRdGrTg/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1517626521293?e=1756944000&v=beta&t=PVq8id_psy5-BJxUkHMJmj7bgaEffnOjweNiWvemco8",
        name: "Rajender Bedi",
        role: "Resident Fellow, Frontier Tech Hub",
        description: "Driving MSME digitization and enterprise technology adoption across India.",
        expertise: ["Digital Transformation", "Enterprise Solutions", "Public-Private Partnerships"],
        education: "MBA Technology Management, IIM Bangalore",
        social: { linkedin: "#", email: "#", website: "#" }
    }
];

function TeamCard({ member }) {
    return (
        <div className="team-card">
            <div className="team-avatar">
                <img src={member.image} alt={member.name} />
            </div>
            <div className="team-details">
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                {member.description && <p className="desc">{member.description}</p>}
                <div className="tags">
                    {member.expertise.map((tag, i) => (
                        <span key={i} className="tag">{tag}</span>
                    ))}
                </div>
                <p className="edu">{member.education}</p>
                {member.social && (
                    <div className="social-icons">
                        <a href={member.social.linkedin}><FaLinkedin /></a>
                        <a href={`mailto:${member.social.email}`}><FaEnvelope /></a>
                        <a href={member.social.website}><FaGlobe /></a>
                    </div>
                )}
            </div>
        </div>
    );
}

function Team() {
    return (
        <div className="team-page">
            <h1 className="page-title">Our Leadership Team</h1>
            <p className="subtitle">
                Meet the visionary leaders driving India's frontier technology initiatives and shaping the future of digital governance.
            </p>

            <div className="stats-container">
                {stats.map((item, i) => (
                    <div key={i} className="stat-card">
                        <div className="stat-icon">{item.icon}</div>
                        <h2>{item.value}</h2>
                        <p>{item.label}</p>
                    </div>
                ))}
            </div>

            <h2 className="leader">Who's Who</h2>
            <div className="team-grid">
                {leadershipTeam.map((member, i) => <TeamCard key={i} member={member} />)}
            </div>
        </div>
    );
}

export default Team;
