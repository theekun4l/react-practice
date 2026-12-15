import Nav_btn_1 from "./nav_btn_1";
import Nav_btn_2 from "./nav_btn_2";

const Navbar = () => {
    return(
        <nav className=" w-screen h-50 mt-10 pl-10">
            <Nav_btn_1/>
            <Nav_btn_2/>
        </nav>
    );
}

export default Navbar;