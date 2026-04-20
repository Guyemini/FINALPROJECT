import { useState } from "react";
import { Link } from "react-router-dom";
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

// עיצוב תיבת החיפוש העגולה והאלגנטית
const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: '50px',
  backgroundColor: alpha(theme.palette.common.black, 0.05),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.black, 0.08),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: '35ch',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#666',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    fontSize: '0.95rem',
  },
}));

function Navbar() {
  return (
    <nav style={{
      margin: '15px 20px',
      borderRadius: '100px',
      padding: '10px 30px',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: '15px',
      zIndex: 1000,
    }}>
      
      {/* Logo */}
      <Link to="/" style={{ textDecoration: 'none', color: '#333' }}>
        <h2 style={{ margin: 0, fontSize: '1.3rem', fontWeight: 'bold' }}>🎧 Vinyl Store</h2>
      </Link>

      {/* Modern Search */}
      <Search>
        <SearchIconWrapper>
          <SearchIcon />
        </SearchIconWrapper>
        <StyledInputBase
          placeholder="חפש תקליט או אמן..."
          inputProps={{ 'aria-label': 'search' }}
        />
      </Search>

      {/* Navigation Links */}
      <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
        <Link to="/" style={linkStyle}>דף הבית</Link>
        <Link to="/products" style={linkStyle}>מוצרים</Link>
        
        {/* עגלת קניות Font Awesome */}
        <Link to="/cart" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          color: '#333',
          position: 'relative',
          textDecoration: 'none',
          transition: 'transform 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <i className="fa-solid fa-cart-shopping" style={{ fontSize: '1.3rem' }}></i>
          {/* בועת מספר פריטים */}
          <span style={{
            position: 'absolute',
            top: '-10px',
            right: '-12px',
            backgroundColor: '#ff5722',
            color: 'white',
            borderRadius: '50%',
            padding: '2px 6px',
            fontSize: '0.65rem',
            fontWeight: 'bold',
            border: '2px solid white'
          }}>
            0
          </span>
        </Link>
      </div>
    </nav>
  );
}

const linkStyle = {
  textDecoration: 'none',
  color: '#555',
  fontSize: '0.95rem',
  fontWeight: '500',
  transition: 'color 0.2s',
};

export default Navbar;