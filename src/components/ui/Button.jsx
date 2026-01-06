import { Loader2 } from "lucide-react";
import React from "react";  

const themeSet = {
    primary:'flex gap-2 bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-600 text-white active:scale-80 duration-300 active:scale-80 duration-300',
    danger:'flex gap-2 bg-gradient-to-r from-rose-600 via-rose-500 to-rose-600 text-white active:scale-80 duration-300 active:scale-80 duration-300',
    secondary:'flex gap-2 bg-gray-500 px-12 py-8',
    success:'flex gap-2 bg-gradient-to-r from-green-600 via-green-500 to-green-600 text-white active:scale-80 duration-300 active:shadow',
}

const sizeSet = {
    sm:"px-4 py-1.5 rounded text-xs",
    lg:'px-8 py-2.5 rounded text-base',
    md:'px-6 py-2 rounded text-sm',
    xl:'px-10 py-4 rounded text-xl',
}

const Button = ({children,type="primary",size="md",onClick=()=>null,loading=false})=>{

    return (
        <button className={`${themeSet[type]} ${sizeSet[size]}`}
        onClick={onClick}
        disabled={loading}
        >
            {
             loading &&   
            <Loader2 className="animate-spin"/>
            }
            {children}
        </button>
    )

}
export default Button