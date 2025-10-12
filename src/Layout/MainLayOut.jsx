import React from 'react';
import Header from './Header';
import { Outlet } from 'react-router';
import Footer from './Footer';

const MainLayOut = () => {
    return (
        <div className='bg-[#f2f2f2]'>
           <Header></Header>
           <div className='min-h-[calc(100vh-220px)] '>
            <Outlet></Outlet> 
           </div>
           <Footer></Footer>
        </div>
    );
};

export default MainLayOut;