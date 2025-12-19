const Template2 = ({ formData }) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-xl max-w-3xl mx-auto border-t-4 border-blue-600">
      {/* Modern Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">{formData.personal.name || 'Name'}</h1>
          <p className="text-gray-600 mt-1">{formData.personal.occupation || 'Occupation'}</p>
        </div>
        {formData.personal.photo && (
          <img
            src={formData.personal.photo}
            alt="Profile"
            className="w-32 h-32 object-cover rounded-full border-4 border-blue-200"
          />
        )}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-blue-900 mb-3 uppercase tracking-wide">
              Personal Details
            </h2>
            <div className="space-y-2 text-sm">
              {formData.personal.dob && (
                <div>
                  <span className="text-gray-500">Date of Birth</span>
                  <p className="font-medium">{formData.personal.dob}</p>
                </div>
              )}
              {formData.personal.height && (
                <div>
                  <span className="text-gray-500">Height</span>
                  <p className="font-medium">{formData.personal.height}</p>
                </div>
              )}
              {formData.personal.bloodGroup && (
                <div>
                  <span className="text-gray-500">Blood Group</span>
                  <p className="font-medium">{formData.personal.bloodGroup}</p>
                </div>
              )}
              {formData.personal.complexion && (
                <div>
                  <span className="text-gray-500">Complexion</span>
                  <p className="font-medium">{formData.personal.complexion}</p>
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold text-blue-900 mb-3 uppercase tracking-wide">
              Education & Career
            </h2>
            <div className="space-y-2 text-sm">
              {formData.personal.education && (
                <div>
                  <span className="text-gray-500">Education</span>
                  <p className="font-medium">{formData.personal.education}</p>
                </div>
              )}
              {formData.personal.occupation && (
                <div>
                  <span className="text-gray-500">Occupation</span>
                  <p className="font-medium">{formData.personal.occupation}</p>
                </div>
              )}
              {formData.personal.income && (
                <div>
                  <span className="text-gray-500">Annual Income</span>
                  <p className="font-medium">{formData.personal.income}</p>
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold text-blue-900 mb-3 uppercase tracking-wide">
              Religious Background
            </h2>
            <div className="space-y-2 text-sm">
              {formData.personal.religion && (
                <div>
                  <span className="text-gray-500">Religion</span>
                  <p className="font-medium">{formData.personal.religion}</p>
                </div>
              )}
              {formData.personal.caste && (
                <div>
                  <span className="text-gray-500">Caste</span>
                  <p className="font-medium">{formData.personal.caste}</p>
                </div>
              )}
              {formData.personal.rashi && (
                <div>
                  <span className="text-gray-500">Rashi</span>
                  <p className="font-medium">{formData.personal.rashi}</p>
                </div>
              )}
              {formData.personal.nakshatra && (
                <div>
                  <span className="text-gray-500">Nakshatra</span>
                  <p className="font-medium">{formData.personal.nakshatra}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-blue-900 mb-3 uppercase tracking-wide">
              Family Details
            </h2>
            <div className="space-y-2 text-sm">
              {formData.family.fatherName && (
                <div>
                  <span className="text-gray-500">Father</span>
                  <p className="font-medium">{formData.family.fatherName}</p>
                  {formData.family.fatherOccupation && (
                    <p className="text-xs text-gray-600">{formData.family.fatherOccupation}</p>
                  )}
                </div>
              )}
              {formData.family.motherName && (
                <div>
                  <span className="text-gray-500">Mother</span>
                  <p className="font-medium">{formData.family.motherName}</p>
                  {formData.family.motherOccupation && (
                    <p className="text-xs text-gray-600">{formData.family.motherOccupation}</p>
                  )}
                </div>
              )}
              {formData.family.brothers && (
                <div>
                  <span className="text-gray-500">Siblings</span>
                  <p className="font-medium">
                    {formData.family.brothers} Brother(s), {formData.family.sisters} Sister(s)
                  </p>
                </div>
              )}
              {formData.family.familyType && (
                <div>
                  <span className="text-gray-500">Family Type</span>
                  <p className="font-medium">{formData.family.familyType}</p>
                </div>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold text-blue-900 mb-3 uppercase tracking-wide">
              Contact Information
            </h2>
            <div className="space-y-2 text-sm">
              {formData.contact.address && (
                <div>
                  <span className="text-gray-500">Address</span>
                  <p className="font-medium">{formData.contact.address}</p>
                  <p className="text-xs text-gray-600">{formData.contact.city}, {formData.contact.state}</p>
                </div>
              )}
              {formData.contact.phone && (
                <div>
                  <span className="text-gray-500">Phone</span>
                  <p className="font-medium">{formData.contact.phone}</p>
                </div>
              )}
              {formData.contact.whatsapp && (
                <div>
                  <span className="text-gray-500">WhatsApp</span>
                  <p className="font-medium">{formData.contact.whatsapp}</p>
                </div>
              )}
              {formData.contact.email && (
                <div>
                  <span className="text-gray-500">Email</span>
                  <p className="font-medium">{formData.contact.email}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Template2;
