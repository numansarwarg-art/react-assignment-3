import { useEffect, useState } from "react";
import { Space } from "antd";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isAuth, setIsAuth] = useState(false);

  const [user, setUser] = useState({});

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      setUser(JSON.parse(user));
      setIsAuth(true);
    }
  }, []);

  const handleLogout = () => {
    setIsAuth(false);
    setUser({});
    localStorage.removeItem("user");
  };
  return (
    <header>
      <nav className="navbar navbar-expand-lg bg-primary navbar-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Assignment 3
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>
            <div className="d-flex">
              <Space>
                {!isAuth ? (
                  <>
                    <Link className="btn btn-success" to="/auth/login">
                      Login
                    </Link>
                    <Link className="btn btn-info" to="/auth/register">
                      Register
                    </Link>
                  </>
                ) : (
                  <>
                    <button className="btn btn-danger" onClick={handleLogout}>
                      Logout
                    </button>
                  </>
                )}
              </Space>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
export default Navbar;
