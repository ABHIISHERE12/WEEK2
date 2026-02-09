import { useState } from "react";

function CatFactCard() {
  const [fact, setFact] = useState(
    "Most cats had short hair until about 100 years ago, when it became fashionable to own cats and experiment with breeding.",
  );

  const getNewFact = () => {
    // Static for now (can be replaced with API later)
    setFact(
      "Cats have five toes on their front paws, but only four on the back ones.",
    );
  };

  return (
    <div
      style={{
        width: "380px",
        padding: "24px",
        borderRadius: "10px",
        backgroundColor: "#ffffff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
      }}
    >
      <h3
        style={{
          margin: "0 0 12px",
          fontSize: "18px",
          fontWeight: "600",
        }}
      >
        🐱 Random Cat Fact
      </h3>

      <p
        style={{
          fontSize: "14px",
          color: "#555",
          lineHeight: "1.5",
          marginBottom: "20px",
        }}
      >
        {fact}
      </p>

      <button
        onClick={getNewFact}
        style={{
          backgroundColor: "#3b82f6",
          color: "#fff",
          border: "none",
          padding: "10px 16px",
          borderRadius: "6px",
          fontSize: "14px",
          cursor: "pointer",
        }}
      >
        Get New Fact
      </button>
    </div>
  );
}

export default CatFactCard;
