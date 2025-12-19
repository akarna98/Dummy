import { useState } from 'react';
import PersonalInfo from './components/FormSteps/PersonalInfo';
import FamilyInfo from './components/FormSteps/FamilyInfo';
import ContactInfo from './components/FormSteps/ContactInfo';
import TemplateSelector from './components/TemplateSelector';
import Preview from './components/Preview';

function App() {
  const [step, setStep] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState('template1');
  const [formData, setFormData] = useState({
    personal: {
      name: '',
      dob: '',
      birthTime: '',
      birthPlace: '',
      height: '',
      bloodGroup: '',
      complexion: '',
      religion: '',
      caste: '',
      subcaste: '',
      gotra: '',
      rashi: '',
      nakshatra: '',
      education: '',
      occupation: '',
      income: '',
      photo: null
    },
    family: {
      fatherName: '',
      fatherOccupation: '',
      motherName: '',
      motherOccupation: '',
      brothers: '',
      marriedBrothers: '',
      sisters: '',
      marriedSisters: '',
      familyType: '',
      familyValues: ''
    },
    contact: {
      address: '',
      city: '',
      state: '',
      phone: '',
      whatsapp: '',
      email: ''
    }
  });

  const updateFormData = (section, data) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data }
    }));
  };

  const steps = [
    { title: 'Choose Template', component: TemplateSelector },
    { title: 'Personal Info', component: PersonalInfo },
    { title: 'Family Info', component: FamilyInfo },
    { title: 'Contact Info', component: ContactInfo },
    { title: 'Preview & Download', component: Preview }
  ];

  const CurrentStepComponent = steps[step].component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            ✨ Modern Biodata Maker
          </h1>
          <p className="text-gray-600 mt-1">Create beautiful marriage biodata in minutes</p>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 no-print">
        <div className="flex items-center justify-between mb-8">
          {steps.map((s, idx) => (
            <div key={idx} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    idx <= step
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {idx + 1}
                </div>
                <span className="text-xs mt-2 text-gray-600 hidden sm:block">{s.title}</span>
              </div>
              {idx < steps.length - 1 && (
                <div
                  className={`h-1 flex-1 mx-2 transition-all ${
                    idx < step ? 'bg-purple-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
          <CurrentStepComponent
            formData={formData}
            updateFormData={updateFormData}
            selectedTemplate={selectedTemplate}
            setSelectedTemplate={setSelectedTemplate}
            onNext={() => setStep(prev => Math.min(prev + 1, steps.length - 1))}
            onPrev={() => setStep(prev => Math.max(prev - 1, 0))}
            isFirstStep={step === 0}
            isLastStep={step === steps.length - 1}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
