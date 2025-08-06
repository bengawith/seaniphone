const Button = ({ children, onClick, className = '' }) => (
  <button
    onClick={onClick}
    className={`bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 ${className}`}
  >
    {children}
  </button>
);

export default Button;