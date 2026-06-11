// src/components/Search.jsx
import { IconButton } from '@mui/material';  // ✅ Cambiado a IconButton (y era 'emui/material' ❌)
import React from 'react';
import { IoSearchOutline } from "react-icons/io5";

const Search = () => {
  return (
    <div className="search bg-[#E6E6E6] w-[600px] h-[50px] rounded-md px-4 relative">
      <input 
        type="text" 
        className="w-full h-full outline-none border-0 bg-transparent" 
        placeholder="Buscar..."
      />
      <IconButton 
        className="absolute top-3 right-2 z-50"
        sx={{ position: 'absolute', top: '8px', right: '8px' }}
      >
        <IoSearchOutline size={25} />
      </IconButton>
    </div>
  );
};

export default Search;