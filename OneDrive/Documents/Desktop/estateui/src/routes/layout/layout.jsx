import Navbar from "../../components/navbar/navbar";
import { Outlet } from "react-router-dom";
import "./layout.scss";
const layout = () => {
  return (
    <div className="layout">
      <div className="navbar">
        <Navbar />
      </div>
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
};

export default layout;
