import { useRouteError } from 'react-router-dom'

const ErrorBoundary = () => {
  const error = useRouteError();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Something went wrong</h2>
      <p style={{ color: "red" }}>
        {error?.message || "Unknown error"}
      </p>
    </div>
  );
};

export default ErrorBoundary;