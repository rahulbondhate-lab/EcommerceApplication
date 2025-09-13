import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],

    theme: {
    // extend: {
    //   screens: {
        // 'sm': '640px', // Overrides default 'sm'
        // 'tablet': '768px', // New custom breakpoint
        // 'laptop': '1024px', // New custom breakpoint
        // 'desktop': '1280px', // New custom breakpoint
        // '3xl': '1600px', // New custom breakpoint


 
 
  
 
 
   xs2 : '340px',
   xs: '480px',
   sm: '576px',
   md: '768px',
   mg_lg: '991px',
   lg: '1080px',
   xl: '1200px',



    //   },
    // },
  },
  

 


  

})



