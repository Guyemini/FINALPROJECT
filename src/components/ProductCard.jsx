import { styled } from '@mui/material/styles';

const CardContainer = styled('div')({
  backgroundColor: '#fff',
  borderRadius: '25px',
  padding: '25px',
  boxShadow: '0 6px 20px rgba(0,0,0,0.05)',
  transition: 'all 0.3s ease-in-out',
  textAlign: 'center',
  
  // גודל קבוע וסימטרי
  width: '100%',
  height: '420px', 
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  boxSizing: 'border-box',
  cursor: 'pointer',

  '&:hover': {
    transform: 'translateY(-10px)',
    boxShadow: '0 15px 35px rgba(0,0,0,0.12)',
  },
});

function ProductCard({ name, price }) {
  return (
    <CardContainer>
      {/* אזור התמונה */}
      <div style={{ 
        width: '100%', 
        height: '180px', 
        backgroundColor: '#f8f8f8', 
        borderRadius: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }}>
        <i className="fa-solid fa-compact-disc" style={{ fontSize: '4.5rem', color: '#e0e0e0' }}></i>
      </div>
      
      {/* אזור שם המוצר - ממורכז אנכית */}
      <div style={{ 
        flexGrow: 1, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '15px 0'
      }}>
        <h3 style={{ 
          fontSize: '1.1rem', 
          margin: 0, 
          color: '#222',
          lineHeight: '1.4',
          fontWeight: '700',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {name}
        </h3>
      </div>

      {/* אזור מחיר וכפתור */}
      <div style={{ flexShrink: 0 }}>
        <p style={{ 
          fontWeight: '900', 
          color: '#ff5722', 
          fontSize: '1.4rem', 
          margin: '5px 0' 
        }}>
          {price} ₪
        </p>
        
        <button style={{
          width: '100%',
          marginTop: '10px',
          padding: '14px',
          borderRadius: '15px',
          border: 'none',
          backgroundColor: '#1a1a1a',
          color: 'white',
          cursor: 'pointer',
          fontSize: '0.95rem',
          fontWeight: 'bold',
          transition: 'background 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#444'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1a1a1a'}
        >
          הוסף לעגלה
        </button>
      </div>
    </CardContainer>
  );
}

export default ProductCard;