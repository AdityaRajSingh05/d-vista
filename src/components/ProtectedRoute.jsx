import { Navigate } from 'react-router-dom';

// Protected Route Component
function ProtectedRoute({ children }) {
    // const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

    // if (!isAuthenticated) {
    //     // Redirect to login if not authenticated
    //     return <Navigate to="/login" replace />;
    // }

    // return children;

    const token = localStorage.getItem('token'); return token ? children : <Navigate to="/login" replace />;

}

export default ProtectedRoute;
