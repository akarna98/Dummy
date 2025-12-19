const Template3 = ({ formData }) => {
  return (
    <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-8 rounded-lg shadow-xl max-w-3xl mx-auto">
      {/* Elegant Header with Floral Design */}
      <div className="text-center mb-8 relative">
        <div className="text-4xl mb-2">💐</div>
        <h1 className="text-3xl font-serif font-bold text-purple-900 mb-1">
          {formData.personal.name || 'Marriage Biodata'}
        </h1>
        <div className="w-32 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
      </div>

      {/* Photo and Basic Info */}
      <div className="flex flex-col md:flex-row gap-6 mb-6">
        {formData.personal.photo && (
          <div className="flex-shrink-0">
            <img
              src={formData.personal.photo}
              alt="Profile"
              className="w-48 h-56 object-cover rounded-lg border-4 border-purple-200 shadow-lg mx-auto"
            />
          </div>
        )}
        
        <div className="flex-1 space-y-4">
          <div className="bg-white/70 rounded-lg p-4 shadow">
            <h2 className="text-lg font-serif font-bold text-purple-900 mb-3 flex items-center">
              <span className="mr-2">👤</span> Personal Information
            </h2>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {formData.personal.dob && (
                <div>
                  <span className="text-purple-700 font-medium">Date of Birth:</span>
                  <p className="text-gray-800">{formData.personal.dob}</p>
                </div>
              )}
              {formData.personal.birthPlace && (
                <div>
                  <span className="text-purple-700 font-medium">Birth Place:</span>
                  <p className="text-gray-800">{formData.personal.birthPlace}</p>
                </div>
              )}
              {formData.personal.height && (
                <div>
                  <span className="text-purple-700 font-medium">Height:</span>
                  <p className="text-gray-800">{formData.personal.height}</p>
                </div>
              )}
              {formData.personal.bloodGroup && (
                <div>
                  <span className="text-purple-700 font-medium">Blood Group:</span>
                  <p className="text-gray-800">{formData.personal.bloodGroup}</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white/70 rounded-lg p-4 shadow">
            <h2 className="text-lg font-serif font-bold text-purple-900 mb-3 flex items-center">
              <span className="mr-2">🎓</span> Education & Career
            </h2>
            <div className="space-y-2 text-sm">
              {formData.personal.education && (
                <div>
                  <span className="text-purple-700 font-medium">Education:</span>
                  <p className="text-gray-800">{formData.personal.education}</p>
                </div>
              )}
              {formData.personal.occupation && (
                <div>
                  <span className="text-purple-700 font-medium">Occupation:</span>
                  <p className="text-gray-800">{formData.personal.occupation}</p>
                </div>
              )}
              {formData.personal.income && (
                <div>
                  <span className="text-purple-700 font-medium">Income:</span>
                  <p className="text-gray-800">{formData.personal.income}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Religious Information */}
      {(formData.personal.religion || formData.personal.caste) && (
        <div className="bg-white/70 rounded-lg p-4 shadow mb-4">
          <h2 className="text-lg font-serif font-bold text-purple-900 mb-3 flex items-center">
            <span className="mr-2">🙏</span> Religious Background
          </h2>
          <div className="grid grid-cols-3 gap-4 text-sm">
            {formData.personal.religion && (
              <div>
                <span className="text-purple-700 font-medium">Religion:</span>
                <p className="text-gray-800">{formData.personal.religion}</p>
              </div>
            )}
            {formData.personal.caste && (
              <div>
                <span className="text-purple-700 font-medium">Caste:</span>
                <p className="text-gray-800">{formData.personal.caste}</p>
              </div>
            )}
            {formData.personal.gotra && (
              <div>
                <span className="text-purple-700 font-medium">Gotra:</span>
                <p className="text-gray-800">{formData.personal.gotra}</p>
              </div>
            )}
            {formData.personal.rashi && (
              <div>
                <span className="text-purple-700 font-medium">Rashi:</span>
                <p className="text-gray-800">{formData.personal.rashi}</p>
              </div>
            )}
            {formData.personal.nakshatra && (
              <div>
                <span className="text-purple-700 font-medium">Nakshatra:</span>
                <p className="text-gray-800">{formData.personal.nakshatra}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Family Information */}
      <div className="bg-white/70 rounded-lg p-4 shadow mb-4">
        <h2 className="text-lg font-serif font-bold text-purple-900 mb-3 flex items-center">
          <span className="mr-2">👨‍👩‍👧‍👦</span> Family Details
        </h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          {formData.family.fatherName && (
            <div>
              <span className="text-purple-700 font-medium">Father:</span>
              <p className="text-gray-800">{formData.family.fatherName}</p>
              {formData.family.fatherOccupation && (
                <p className="text-xs text-gray-600">{formData.family.fatherOccupation}</p>
              )}
            </div>
          )}
          {formData.family.motherName && (
            <div>
              <span className="text-purple-700 font-medium">Mother:</span>
              <p className="text-gray-800">{formData.family.motherName}</p>
              {formData.family.motherOccupation && (
                <p className="text-xs text-gray-600">{formData.family.motherOccupation}</p>
              )}
            </div>
          )}
          {formData.family.brothers && (
            <div>
              <span className="text-purple-700 font-medium">Brothers:</span>
              <p className="text-gray-800">{formData.family.brothers} ({formData.family.marriedBrothers || 0} Married)</p>
            </div>
          )}
          {formData.family.sisters && (
            <div>
              <span className="text-purple-700 font-medium">Sisters:</span>
              <p className="text-gray-800">{formData.family.sisters} ({formData.family.marriedSisters || 0} Married)</p>
            </div>
          )}
          {formData.family.familyType && (
            <div>
              <span className="text-purple-700 font-medium">Family Type:</span>
              <p className="text-gray-800">{formData.family.familyType}</p>
            </div>
          )}
          {formData.family.familyValues && (
            <div>
              <span className="text-purple-700 font-medium">Values:</span>
              <p className="text-gray-800">{formData.family.familyValues}</p>
            </div>
          )}
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white/70 rounded-lg p-4 shadow">
        <h2 className="text-lg font-serif font-bold text-purple-900 mb-3 flex items-center">
          <span className="mr-2">📞</span> Contact Details
        </h2>
        <div className="space-y-2 text-sm">
          {formData.contact.address && (
            <div>
              <span className="text-purple-700 font-medium">Address:</span>
              <p className="text-gray-800">{formData.contact.address}, {formData.contact.city}, {formData.contact.state}</p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            {formData.contact.phone && (
              <div>
                <span className="text-purple-700 font-medium">Phone:</span>
                <p className="text-gray-800">{formData.contact.phone}</p>
              </div>
            )}
            {formData.contact.whatsapp && (
              <div>
                <span className="text-purple-700 font-medium">WhatsApp:</span>
                <p className="text-gray-800">{formData.contact.whatsapp}</p>
              </div>
            )}
          </div>
          {formData.contact.email && (
            <div>
              <span className="text-purple-700 font-medium">Email:</span>
              <p className="text-gray-800">{formData.contact.email}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Template3;
