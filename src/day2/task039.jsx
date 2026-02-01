import React, { useState } from "react";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqData = [
    {
      question: "What is React?",
      answer: "A JavaScript library for building UIs.",
    },
    {
      question: "Why use an accordion?",
      answer: "To save space and reduce clutter.",
    },
    {
      question: "How do I style it?",
      answer: "Use CSS transitions for smooth opening.",
    },
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="accordion-container">
      {faqData.map((item, index) => (
        <div key={index} className="accordion-item">
          <button
            className="accordion-question"
            onClick={() => toggleAccordion(index)}
          >
            {item.question}
            <span>{activeIndex === index ? "-" : "+"}</span>
          </button>

          <div
            className={`accordion-answer ${activeIndex === index ? "show" : ""}`}
          >
            <p>{item.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQ;
