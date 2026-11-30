import { Link } from 'react-router-dom'
import { SquareMenu, SquareX } from 'lucide-react'
import { useState } from 'react'

const NavBar = () => {
     const [isMenuOpen, setIsMenuOpen] = useState(false)


    return (
        <header className="bg-[#C6C5B5] sticky top-0 left-0 right-0 py-4 shadow-md">
            <nav className="flex justify-between items-center px-6">

                <div className="flex items-center gap-2 cursor-pointer">
                    <div className="grid grid-cols-2 gap-0.5 w-6 h-6 p-1 bg-slate-900 rounded-md">
                        <div className="bg-indigo-400 rounded-xs"></div>
                        <div className="bg-slate-700 rounded-xs"></div>
                        <div className="bg-slate-700 rounded-xs"></div>
                        <div className="bg-indigo-400 rounded-xs"></div>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Desk<span className="text-indigo-600 dark:text-indigo-400">Pulse</span>
                    </span>
                </div>
            
                <div className="hidden md:flex gap-4">
                     <Link to="/" className="text-md text-slate-700 font-medium hover:text-indigo-400 border-b-2 border-transparent hover:border-indigo-400 pb-1 transition-all duration-200">Home</Link>
                     <Link to="/demo" className="text-md text-slate-700 font-medium hover:text-indigo-400 border-b-2 border-transparent hover:border-indigo-400 pb-1 transition-all duration-200">Demo</Link>
                     <Link to="/launch" className="text-md text-slate-700 font-medium hover:text-indigo-400 border-b-2 border-transparent hover:border-indigo-400 pb-1 transition-all duration-200">Launch</Link>
                </div>

            
                <button className="md:hidden p-3" onClick = {() => setIsMenuOpen((prev)=> !prev)} >
                 {isMenuOpen ? <SquareX size={35} className="text-slate-700" /> : <SquareMenu size={35} className="text-slate-700" />}
                </button>
            </nav>

            
             
               {isMenuOpen && ( <div className="md:hidden bg-[#C6C5B5] shadow-lg">
                    <div className="py-4 px-6 flex flex-col gap-2 items-start">
                        <Link 
                to="/" 
                 onClick={() => setIsMenuOpen(false)}
                className="text-xl text-slate-700 font-medium hover:text-indigo-400 pb-2 transition-all duration-200"
            >
                Home
            </Link>
            <Link 
                to="/demo" 
                  onClick={() => setIsMenuOpen(false)}
                className="text-xl text-slate-700 font-medium hover:text-indigo-400 pb-2 transition-all duration-200"
            >
                Demo
            </Link>
            <Link 
                to="/launch" 
                  onClick={() => setIsMenuOpen(false)}
                className="text-xl text-slate-700 font-medium hover:text-indigo-400 pb-2 transition-all duration-200"
            >
                Launch
            </Link>
                    </div>
                </div>
               )}
        </header>
    )
}

export default NavBar;
