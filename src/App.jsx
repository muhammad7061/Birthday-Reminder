import React, { useState } from "react";

function BirthdayReminder() {
  const initialData = [
    { id: 1, name: "Guled gacal ", age: 29, image: "https://i.pinimg.com/1200x/cd/1a/57/cd1a57c44e4cf975baf3cb0dbf2e7487.jpg" },
    { id: 2, name: "Deqo xassan ", age: 32, image: "https://randomuser.me/api/portraits/women/65.jpg" },
    { id: 3, name: "liban jamac", age: 36, image: "https://i.pinimg.com/736x/f0/2b/b7/f02bb7f1358ac79dc923fd9a7d131a80.jpg" },
    { id: 4, name: "Salim siyad", age: 34, image: "https://i.pinimg.com/736x/47/ca/5b/47ca5b2566495789d421e53a6b9da389.jpg" },
    { id: 5, name: "Qadro salah ", age: 29, image: "https://i.pinimg.com/736x/d0/dd/ad/d0ddad98a03dc1cafcda7c727491d3d4.jpg" },
  ];

  const [people, setPeople] = useState(initialData);

  const handleToggle = () => {
    if (people.length > 0) {
      setPeople([]); 
    } else {
      setPeople(initialData); 
    }
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h2 style={styles.title}>{people.length} Birthdays Today</h2>
        {people.map((person) => (
          <div key={person.id} style={styles.person}>
            <img src={person.image} alt={person.name} style={styles.image} />
            <div>
              <h4 style={styles.name}>{person.name}</h4>
              <p style={styles.age}>{person.age} years</p>
            </div>
          </div>
        ))}
        <button style={styles.button} onClick={handleToggle}>
          {people.length > 0 ? "Clear All" : "Show All"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  body: {
    background: "#e7caf3ff", 
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    background: "#fff",
    width: "350px",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    marginBottom: "20px",
    fontSize: "20px",
    fontWeight: "600",
    color: "#222",
  },
  person: {
    display: "flex",
    alignItems: "center",
    marginBottom: "15px",
  },
  image: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    marginRight: "15px",
    objectFit: "cover",
  },
  name: {
    margin: 0,
    fontSize: "16px",
    fontWeight: "bold",
  },
  age: {
    margin: 0,
    color: "#555",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(to right, #d633ff, #ff66cc)",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "15px",
  },
};

export default BirthdayReminder;
