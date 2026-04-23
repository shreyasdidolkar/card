import React from "react";

function Card({ student }) {
  return (
    <div style={styles.card}>
      <img src={student.image} alt={student.name} style={styles.image} />

      <div style={styles.info}>
        <h2>{student.name}</h2>
        <p><strong>ID:</strong> {student.id}</p>
        <p><strong>Age:</strong> {student.age}</p>
        <p><strong>Course:</strong> {student.course}</p>

        <span style={styles.badge}>
          {student.age > 21 ? "Senior Student" : "Junior Student"}
        </span>
      </div>
    </div>
  );
}

const styles = {
  card: {
    width: "250px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "15px",
  textAlign: "center",
  display: "flex",
  flexDirection: "column",   
  gap: "8px"
  },

  image: {
    width: "100%",
    height: "150px",
    objectFit: "contain",
    backgroundColor: "#f0f0f0",
  },
  info: {
    marginTop: "10px",
  },
  badge: {
    display: "inline-block",
    marginTop: "10px",
    padding: "5px 10px",
    backgroundColor: "blue",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Card;

