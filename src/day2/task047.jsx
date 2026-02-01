import React, { useState } from "react";

const FeedbackForm = () => {
  const [rating, setRating] = useState(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const emojis = [
    { name: "Unhappy", emoji: "😞", value: 1 },
    { name: "Neutral", emoji: "😐", value: 2 },
    { name: "Happy", emoji: "😊", value: 3 },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating && feedbackText.trim()) {
      console.log("Feedback Submitted:", {
        rating: rating.name,
        text: feedbackText,
      });
      setIsSubmitted(true);
    } else {
      alert("Please select an emoji and provide feedback.");
    }
  };

  if (isSubmitted) {
    return (
      <div className="feedback-container submitted">
        <h2>Thank You For Your Feedback!</h2>
        <p>We appreciate your input. 😊</p>
      </div>
    );
  }

  return (
    <div className="feedback-container">
      <h2>How was your experience?</h2>
      <form onSubmit={handleSubmit}>
        {/* Emoji Selector */}
        <div className="emoji-selector">
          {emojis.map((e) => (
            <button
              key={e.value}
              type="button" // Important: Prevents button from submitting the form
              onClick={() => setRating(e)}
              className={`emoji-button ${rating?.value === e.value ? "active" : ""}`}
              aria-label={`Select ${e.name} emoji`}
            >
              <span role="img" aria-label={e.name}>
                {e.emoji}
              </span>
            </button>
          ))}
        </div>

        {/* Text Area */}
        <textarea
          placeholder="Tell us more about your experience..."
          value={feedbackText}
          onChange={(e) => setFeedbackText(e.target.value)}
          rows={4}
          required
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="submit-btn"
          disabled={!rating || !feedbackText.trim()}
        >
          Submit Feedback
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
