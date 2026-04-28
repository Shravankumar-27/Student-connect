const FeatureCard = ({ icon, title, description }) => (
    <div className="bg-white shadow-lg p-6 rounded-lg text-center">
      <i className={`${icon} text-3xl text-blue-500 mb-4`}></i>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
);

export default FeatureCard