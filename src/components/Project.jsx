import React from "react";
import p1 from "../assets/Project.png";
import p2 from "../assets/Project1.png";
import p3 from "../assets/Project2.png";
import p4 from "../assets/Project3.png";
import Title from "./Title";
import Card from "./Card";

const Project = () => {
  const projects = [
    {
      image: p1,
      github: "https://github.com",
      url: "...",
      title: "P1 Personal Portfolio",
      description: "My First Portfolio with my details.",
    },
    {
      image: p2,
      github: "https://github.com",
      url: "...",
      title: "P2 Rental Website",
      description: "You can buy/sell house, land, flat.",
    },
    {
      image: p3,
      github: "https://github.com",
      url: "...",
      title: "P3 Finance Tracker",
      description: "Track your expenses and salary.",
    },
    {
      image: p4,
      github: "https://github.com",
      url: "...",
      title: "P4 Tours and Travel",
      description: "You can book you trip plan in Nepal.",
    },
  ];
  return (
    <section className="projects container" id="projects">
      <Title title={"My Projects"} />

      <div className="grid project-container">
        {projects.map((project, i) => (
          <Card key={i} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Project;
