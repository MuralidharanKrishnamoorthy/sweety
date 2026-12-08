const LoadingStatus = ({ children }) => (
  <p className="loading-status" role="status">
    <span className="loading-indicator" aria-hidden="true" />
    {children}
  </p>
);

export default LoadingStatus;
