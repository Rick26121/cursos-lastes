// app/components/Header.jsx
import React from 'react';
import Link from "next/link";
import Search from "./Search";
import { FaRegHeart } from "react-icons/fa";

const Header = () => {
    return (
        <header>
            <div className="container flex items-center justify-between">
                <div className="logo">
                    <Link href={"/"}>
                        <img src={"/image/logo.png"} width={243} height={73} alt="Logo" />
                    </Link>
                </div>
                
                <div className="flex items-center gap-8">
                    <Search />
                    <div className="flex items-center gap-3">
                        <Link href={"/login"} className="hover:text-primary"> Iniciar Sesión </Link>
                        <span className="text-[#333] text-sm font-medium">|</span>
                        <Link href={"/register"} className="hover:text-primary">Registrarse</Link>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link href={"/wishlist"} className="relative flex items-center">
                            <FaRegHeart size={25} className="text-gray-700"/>
                            <span className="bg-[#dc2626] w-5 h-5 text-xs text-white rounded-full flex items-center justify-center absolute -top-2 -right-3">
                                3
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;