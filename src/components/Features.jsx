import React from 'react';

const Features = () => {
  const features = [
    {
      icon: '🚀',
      title: 'Rápido y Eficiente',
      description: 'Procesamiento ultrarrápido con la última tecnología'
    },
    {
      icon: '🔒',
      title: 'Seguro',
      description: 'Protección de datos de nivel empresarial'
    },
    {
      icon: '📱',
      title: 'Mobile First',
      description: 'Diseñado específicamente para dispositivos móviles'
    },
    {
      icon: '💡',
      title: 'Intuitivo',
      description: 'Interfaz fácil de usar para todos los usuarios'
    }
  ];

  return (
    <section className="py-12 px-4 bg-white">
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
          ¿Por qué elegirnos?
        </h2>
        
        <div className="space-y-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl">{feature.icon}</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
