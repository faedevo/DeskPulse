import {Outlet} from "react-router-dom"
import NavBar from "./NavBar"


const NavbarLayout = () =>{
    return(
                <>
           <NavBar />
        
        <main>
            <Outlet />
        </main>
                </>
    )

}

export default NavbarLayout;