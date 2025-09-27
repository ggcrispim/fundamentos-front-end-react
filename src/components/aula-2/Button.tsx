"use client"
import {ButtonHTMLAttributes, FC, MouseEventHandler, useState } from "react";


type ButtonProps = {
    onClick: MouseEventHandler<HTMLButtonElement>;
    children?: React.ReactNode;
}

export const Button: FC<ButtonHTMLAttributes<HTMLButtonElement>> = ({onClick, children, ...props}) => (

            <button className="border border-blue-500 px-4 py-1 rounded cursor-pointer
                                            bg-blue-500 hover:bg-blue-900 text-white" 
                                            onClick={onClick} {...props}> {children} 
            </button>
);

export default Button;