import React, { useState } from "react";
import "./Research.css";
import Footer from "../Home/Footer";
import Navbar from "../Navbar/Navbar";

const allPublicationsData = [
    {
        type: "Discussion Paper",
        category: "Healthcare",
        title: "Digital Transformation in Healthcare: A Comprehensive Analysis",
        description: "Exploring the rapid digitization of healthcare systems and its impact on patient outcomes and operational efficiency.",
        tags: ["Digital Health", "Technology", "Innovation"]
    },
    {
        type: "Article",
        category: "Technology",
        title: "The Future of Work: Remote, Hybrid, and Beyond",
        description: "Analyzing evolving workplace dynamics and their implications for organizational culture and productivity.",
        tags: ["Future of Work", "Remote Work", "Culture"],
    },
    {
        type: "Discussion Paper",
        category: "Finance",
        title: "AI Ethics Framework for Financial Services",
        description: "Establishing ethical guidelines for artificial intelligence implementation in financial institutions.",
        tags: ["AI Ethics", "Financial Services", "Regulation"],
    },
    {
        type: "Report",
        category: "Finance",
        title: "Sustainable Finance: Bridging the Gap Between ESG and Performance",
        description: "An in-depth look at how environmental, social, and governance factors are reshaping financial markets.",
        tags: ["ESG", "Sustainability", "Finance"],
    },
    {
        type: "Report",
        category: "Environment",
        title: "Climate Tech Investment Trends: Q4 2023 Analysis",
        description: "Comprehensive analysis of climate technology investments and emerging trends in the environmental sector.",
        tags: ["Climate Tech", "Investment", "Environment"],
    },
    {
        type: "Article",
        category: "Manufacturing",
        title: "Supply Chain Resilience in a Post-Pandemic World",
        description: "Strategies for building robust supply chains that can withstand future global disruptions.",
        tags: ["Supply Chain", "Resilience", "Manufacturing"],
    }
];

function PublicationCard({ pub }) {
    return (
        <div className="pub-card">
            <div className="pub-header">
                <span className="pub-type">{pub.type}</span>
                <span className="pub-category">{pub.category}</span>
            </div>
            <h3>{pub.title}</h3>
            <p>{pub.description}</p>
            <div className="tags">
                {pub.tags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
                ))}
            </div>
        </div>
    );
}

function ResearchInsights() {
    const [searchTerm, setSearchTerm] = useState("");

    // Filter publications based on search term
    const filteredPublications = allPublicationsData.filter((pub) => {
        const searchLower = searchTerm.toLowerCase();
        return (
            pub.title.toLowerCase().includes(searchLower) ||
            pub.description.toLowerCase().includes(searchLower) ||
            pub.category.toLowerCase().includes(searchLower) ||
            pub.tags.some(tag => tag.toLowerCase().includes(searchLower))
        );
    });

    return (
        <>
        <Navbar/>
                    <section className="research-section">
            <h1 className="page-title">FTH Research & Insights</h1>
            <p className="subtitle">All publications in one place</p>

            {/* Search Bar */}
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Search publications, topics, or keywords..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Publications Grid */}
            <div className="pub-grid">
                {filteredPublications.length > 0 ? (
                    filteredPublications.map((pub, index) => (
                        <PublicationCard key={index} pub={pub} />
                    ))
                ) : (
                    <p>No publications found.</p>
                )}
            </div>
        </section>
        <Footer/>
        </>
    );
}

export default ResearchInsights;
