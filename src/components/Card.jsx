const Card = ({ className, children }) => (
  <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 ${className}`}>
    {children}
  </div>
);

export default Card;