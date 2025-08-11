import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { UserContext } from '../context/userConText';

function AuthWrapper({ children }) {
  const navigate = useNavigate();
  const { LoggedUser, setLoggedUser } = useContext(UserContext);

  useEffect(() => {
    const storedUser = localStorage.getItem("hello");

    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);

      if (!LoggedUser || LoggedUser.id !== parsedUser.id) {
        setLoggedUser(parsedUser);
      }
    } else {
      navigate("/login");
    }
  }, [LoggedUser, navigate, setLoggedUser]);
  return children;
}

export default AuthWrapper;
