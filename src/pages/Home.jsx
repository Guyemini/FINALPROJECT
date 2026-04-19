function Home() {
  return (
    <div>
      <h1>ברוך הבא לחנות התקליטים 🎧</h1>
      <p>אוסף וינטג’ של אלבומים ואביזרים נדירים</p>

      <div className="card" style={{ marginTop: "20px" }}>
        <h3>🔥 מוצר לדוגמה</h3>
        <p>תקליט וינטג’ קלאסי</p>
        <button>הוסף לסל</button>
      </div>

      <div className="card" style={{ marginTop: "20px" }}>
        <h3>🎶 מוצר נוסף</h3>
        <p>תקליט ג’אז נדיר</p>
        <button>הוסף לסל</button>
      </div>
    </div>
  );
}

export default Home;