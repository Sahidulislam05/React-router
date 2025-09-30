import { NavLink } from "react-router";
import "./Header.css";
const Header = () => {
  return (
    <div className="flex flex-col items-center ">
      <h3 className="text-5xl font-bold text-center">This is header/Root </h3>
      <nav className="mt-10 font-semibold text-3xl text-cyan-500">
        <NavLink to="/"> Home </NavLink>
        <NavLink to="/mobiles"> Mobiles </NavLink>
        <NavLink to="/laptops"> Laptops </NavLink>
        <NavLink to="/users"> Users </NavLink>
        <NavLink to="/users2"> Users2 </NavLink>
        <NavLink to="/posts"> Posts </NavLink>
      </nav>
    </div>
  );
};

export default Header;
