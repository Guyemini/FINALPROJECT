import Grid from '@mui/material/Grid'; // שינינו מ-Grid2 ל-Grid הרגיל
import ProductCard from '../components/ProductCard';

function Home() {
  const mockProducts = [
    { id: 1, name: "Abbey Road - The Beatles", price: 159 },
    { id: 2, name: "Dark Side of the Moon", price: 189 },
    { id: 3, name: "Thriller - Michael Jackson", price: 145 },
    { id: 4, name: "Rumours - Fleetwood Mac", price: 165 },
    { id: 5, name: "Back to Black - Amy Winehouse", price: 139 },
    { id: 6, name: "Kind of Blue - Miles Davis", price: 175 },
  ];

  return (
    <div style={{ 
      padding: "40px 0", 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center",
      minHeight: "100vh"
    }}>
      <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '30px' }}>
        אוסף וינטאג’ של תקליטים ואווירה של מוזיקה קלאסית
      </p>

      <div
        style={{
          width: "95%",
          maxWidth: "1100px",
          padding: "50px 20px",
          background: "linear-gradient(135deg, #fff8f1 0%, #fceede 100%)",
          borderRadius: "40px",
          boxShadow: "0 10px 40px rgba(0,0,0,0.04)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}
      >
        <h2 style={{ fontSize: '2.5rem', color: '#333', marginBottom: '10px' }}>
          🔥 New Arrivals
        </h2>
        <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '50px' }}>
          התקליטים הכי חמים שנחתו אצלנו
        </p>

        {/* שימוש בסינטקס היציב של Grid */}
        <Grid container spacing={4} style={{ width: '100%', justifyContent: 'center' }}>
          {mockProducts.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={4} style={{ 
              display: 'flex', 
              justifyContent: 'center' 
            }}>
              <div style={{ width: '100%', maxWidth: '300px' }}>
                <ProductCard 
                  name={product.name} 
                  price={product.price} 
                />
              </div>
            </Grid>
          ))}
        </Grid>
      </div>
    </div>
  );
}

export default Home;