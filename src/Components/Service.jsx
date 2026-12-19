import React from "react";
import "../App.css";
import { fadeIn } from "../animation";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const services = [
  {
    name: "Front End Web Developer",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, fugiat ex nemo eius optio provident, tempore repudiandae dicta veniam officia",
    links: "Learn More",
  },
  {
    name: "Back End Web Developer",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, fugiat ex nemo eius optio provident, tempore repudiandae dicta veniam officia",
    links: "Learn More",
  },
  {
    name: "UI/UX Developer",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, fugiat ex nemo eius optio provident, tempore repudiandae dicta veniam officia",
    links: "Learn More",
  },
];

export const Service = () => {
  return (
    <section className="section" id="service">
      <div className="container mx-xuto">
        <div className="d-flex flex-1 flex-column flex-lg-row mx-5">
          <motion.div
            variants={fadeIn("right", 0.5)}
            initial="hidden"
            whileInView="show"
          >
            <p className="h2 fw-bold mb-md-4 text-cl">What I Do</p>
            <p className="h3 mb-md-4">
              I'm a Freelancer, Designer, Full Stack Web Developer with 2 year
              of Experience
            </p>

            <button className="btn btn-sm mb-md-5">See My Work</button>
          </motion.div>
          <div>
            {services.map((service, index) => {
              const { name, description, links } = service;
              return (
                <motion.div
                  variants={fadeIn("left", 0.5)}
                  initial="hidden"
                  whileInView="show"
                  className="border-bottom border-white-50 h-146 mb-2 mb-md-4 d-flex mx-lg-5 "
                  key={index}
                >
                  <div class="max-w-476">
                    <h4 class="fw-bold fs-5  mb-2 mb-md-4">{name}</h4>
                    <p class=" lh-base">{description}</p>
                  </div>
                  {/* <div>{links}</div> */}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;
