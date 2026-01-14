// src/pages/TheTeam.js

import React from 'react';
import './AboutPage.css'; // Reusing the styling from aboutpage.css

function TheTeam() {
    const teamMembers = [
        {
            id: 1,
            name: 'Amy',
            role: 'Founder & CEO',
            imgSrc: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeSUX1vtRW0JUyOschA__DnQbAJdko1lCJQQ&s',
            description: 'Amy founded Floralis to share her love for natural beauty with the world, focusing on sustainability and quality.'
        },
        {
            id: 2,
            name: 'Leah',
            role: 'Head of Product Development',
            imgSrc: 'https://images.ctfassets.net/g8qtv9gzg47d/image_post_78217/ea16b80500b2307de97fd40acf5c5398/Slider_1_-_Meet_The_Team__Annie_Kreighbaum__Executive_Editor?fl=progressive&fm=jpg&q=80',
            description: 'Leah ensures every product meets our high standards, overseeing our formulation team with dedication and care.'
        },
        {
            id: 3,
            name: 'Sarah',
            role: 'Marketing Director',
            imgSrc: 'https://goop-img.com/wp-content/uploads/2023/03/img-10.jpg',
            description: 'Sarah’s creativity connects us with customers who value clean beauty and natural skincare solutions.'
        }
    ];

    return (
        <div className="team-page">
            <div className="team-header">
                <h1>The Team</h1>
                <p>Meet the people behind Floralis. Each team member brings passion, expertise, and a commitment to quality that drives our mission forward.</p>
            </div>
            <div className="team-grid">
                {teamMembers.map((member) => (
                    <div key={member.id} className="team-card">
                        <img src={member.imgSrc} alt={`${member.name}`} className="team-card-image" />
                        <div className="team-card-info">
                            <h3 className="team-card-name">{member.name}</h3>
                            <p className="team-card-role">{member.role}</p>
                            <p className="team-card-description">{member.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TheTeam;
