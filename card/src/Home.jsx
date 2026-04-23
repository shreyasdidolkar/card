import React from "react";
import Card from "./Card";
import studentsData from "./students.json";
import student1 from "./assets/student1.png";
import student2 from "./assets/student2.jpg";
import student3 from "./assets/student3.png";
import student4 from "./assets/student4.png";

const imageMap = {
  "student1.png": student1,
  "student2.jpg": student2,
  "student3.png": student3,
  "student4.png": student4,
};

function Home() {
  const students = studentsData.map((student) => ({
    ...student,
    image: imageMap[student.image],
  }));

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎓 Student Cards</h1>

      <div style={styles.grid}>
        {students.map((student) => (
          <Card key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
  },
  grid: {
  display: "flex",
  flexDirection: "row",   
  flexWrap: "wrap",       
  justifyContent: "center",
  gap: "20px",
  },
};

export default Home;

