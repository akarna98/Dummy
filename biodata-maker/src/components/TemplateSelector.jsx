const TemplateSelector = ({ selectedTemplate, setSelectedTemplate, onNext }) => {
  const templates = [
    {
      id: 'royal',
      name: 'Royal Heritage 👑',
      description: 'Vibrant festive design with decorative borders',
      preview: '🌸',
      color: 'from-rose-200 via-amber-200 to-purple-200',
      badge: 'PREMIUM'
    },
    {
      id: 'prestige',
      name: 'Prestige',
      description: 'Premium luxury design with modern aesthetics',
      preview: '✦',
      color: 'from-amber-100 via-rose-100 to-blue-100'
    },
    {
      id: 'template1',
      name: 'Traditional',
      description: 'Classic design with ornate borders',
      preview: '🕉️',
      color: 'from-orange-100 to-red-100'
    },
    {
      id: 'template2',
      name: 'Modern',
      description: 'Clean and minimal professional look',
      preview: '✨',
      color: 'from-blue-100 to-purple-100'
    },
    {
      id: 'template3',
      name: 'Elegant',
      description: 'Balanced design with subtle decorations',
      preview: '💐',
      color: 'from-pink-100 to-purple-100'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Template</h2>
        <p className="text-gray-600">Select a design that represents your style</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => setSelectedTemplate(template.id)}
            className={`relative p-6 rounded-lg border-2 transition-all text-left ${
              selectedTemplate === template.id
                ? 'border-purple-600 shadow-lg scale-105'
                : 'border-gray-200 hover:border-purple-300 hover:shadow-md'
            }`}
          >
            {template.badge && (
              <span className="absolute top-2 right-2 px-2 py-1 bg-gradient-to-r from-amber-500 to-rose-500 text-white text-xs font-bold rounded-full shadow-lg">
                {template.badge}
              </span>
            )}
            <div className={`w-full h-40 rounded-lg bg-gradient-to-br ${template.color} flex items-center justify-center text-6xl mb-4`}>
              {template.preview}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{template.name}</h3>
            <p className="text-gray-600 text-sm">{template.description}</p>
            {selectedTemplate === template.id && (
              <div className="mt-3 text-purple-600 font-semibold flex items-center">
                <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Selected
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="flex justify-end pt-6">
        <button
          onClick={onNext}
          className="px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
        >
          Continue →
        </button>
      </div>
    </div>
  );
};

export default TemplateSelector;
