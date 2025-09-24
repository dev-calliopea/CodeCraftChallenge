import { Navigate } from 'react-router-dom';
const AuthenticationMiddleware = ({ children }) => {

  const token = localStorage.getItem("token");
  const isAuthenticated = token && token !== 'false' && token.trim() !== '';

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  return children;
};
export default AuthenticationMiddleware;