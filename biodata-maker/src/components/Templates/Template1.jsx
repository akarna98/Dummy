const Template1 = ({ formData }) => {
  return (
    <div className="bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-lg shadow-xl max-w-3xl mx-auto">
      {/* Header with Om Symbol */}
      <div className="text-center mb-6 border-b-4 border-orange-600 pb-4">
        <div className="text-5xl mb-2">🕉️</div>
        <h1 className="text-3xl font-bold text-orange-900">Marriage Biodata</h1>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Photo Section */}
        {formData.personal.photo && (
          <div className="col-span-1">
            <img
              src={formData.personal.photo}
              alt="Profile"
              className="w-full h-48 object-cover rounded-lg border-4 border-orange-300"
            />
          </div>
        )}

        {/* Personal Info */}
        <div className={formData.personal.photo ? 'col-span-2' : 'col-span-3'}>
          <h2 className="text-xl font-bold text-orange-900 mb-3 border-b-2 border-orange-400 pb-1">
            Personal Information
          </h2>
          <div className="space-y-2 text-sm">
            {formData.personal.name && (
              <div className="flex">
                <span className="font-semibold w-32">Name:</span>
                <span>{formData.personal.name}</span>
              </div>
            )}
            {formData.personal.dob && (
              <div className="flex">
                <span className="font-semibold w-32">Date of Birth:</span>
                <span>{formData.personal.dob}</span>
              </div>
            )}
            {formData.personal.birthTime && (
              <div className="flex">
                <span className="font-semibold w-32">Birth Time:</span>
                <span>{formData.personal.birthTime}</span>
              </div>
            )}
            {formData.personal.birthPlace && (
              <div className="flex">
                <span className="font-semibold w-32">Birth Place:</span>
                <span>{formData.personal.birthPlace}</span>
              </div>
            )}
            {formData.personal.height && (
              <div className="flex">
                <span className="font-semibold w-32">Height:</span>
                <span>{formData.personal.height}</span>
              </div>
            )}
            {formData.personal.bloodGroup && (
              <div className="flex">
                <span className="font-semibold w-32">Blood Group:</span>
                <span>{formData.personal.bloodGroup}</span>
              </div>
            )}
            {formData.personal.complexion && (
              <div className="flex">
                <span className="font-semibold w-32">Complexion:</span>
                <span>{formData.personal.complexion}</span>
              </div>
            )}
          </div>
        </div>

        {/* Religious Info */}
        <div className="col-span-3">
          <h2 className="text-xl font-bold text-orange-900 mb-3 border-b-2 border-orange-400 pb-1">
            Religious Information
          </h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {formData.personal.religion && (
              <div className="flex">
                <span className="font-semibold w-32">Religion:</span>
                <span>{formData.personal.religion}</span>
              </div>
            )}
            {formData.personal.caste && (
              <div className="flex">
                <span className="font-semibold w-32">Caste:</span>
                <span>{formData.personal.caste}</span>
              </div>
            )}
            {formData.personal.subcaste && (
              <div className="flex">
                <span className="font-semibold w-32">Subcaste:</span>
                <span>{formData.personal.subcaste}</span>
              </div>
            )}
            {formData.personal.gotra && (
              <div className="flex">
                <span className="font-semibold w-32">Gotra:</span>
                <span>{formData.personal.gotra}</span>
              </div>
            )}
            {formData.personal.rashi && (
              <div className="flex">
                <span className="font-semibold w-32">Rashi:</span>
                <span>{formData.personal.rashi}</span>
              </div>
            )}
            {formData.personal.nakshatra && (
              <div className="flex">
                <span className="font-semibold w-32">Nakshatra:</span>
                <span>{formData.personal.nakshatra}</span>
              </div>
            )}
          </div>
        </div>

        {/* Education & Occupation */}
        <div className="col-span-3">
          <h2 className="text-xl font-bold text-orange-900 mb-3 border-b-2 border-orange-400 pb-1">
            Education & Occupation
          </h2>
          <div className="space-y-2 text-sm">
            {formData.personal.education && (
              <div className="flex">
                <span className="font-semibold w-32">Education:</span>
                <span>{formData.personal.education}</span>
              </div>
            )}
            {formData.personal.occupation && (
              <div className="flex">
                <span className="font-semibold w-32">Occupation:</span>
                <span>{formData.personal.occupation}</span>
              </div>
            )}
            {formData.personal.income && (
              <div className="flex">
                <span className="font-semibold w-32">Annual Income:</span>
                <span>{formData.personal.income}</span>
              </div>
            )}
          </div>
        </div>

        {/* Family Info */}
        <div className="col-span-3">
          <h2 className="text-xl font-bold text-orange-900 mb-3 border-b-2 border-orange-400 pb-1">
            Family Information
          </h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {formData.family.fatherName && (
              <div className="flex">
                <span className="font-semibold w-32">Father's Name:</span>
                <span>{formData.family.fatherName}</span>
              </div>
            )}
            {formData.family.fatherOccupation && (
              <div className="flex">
                <span className="font-semibold w-32">Father's Occupation:</span>
                <span>{formData.family.fatherOccupation}</span>
              </div>
            )}
            {formData.family.motherName && (
              <div className="flex">
                <span className="font-semibold w-32">Mother's Name:</span>
                <span>{formData.family.motherName}</span>
              </div>
            )}
            {formData.family.motherOccupation && (
              <div className="flex">
                <span className="font-semibold w-32">Mother's Occupation:</span>
                <span>{formData.family.motherOccupation}</span>
              </div>
            )}
            {formData.family.brothers && (
              <div className="flex">
                <span className="font-semibold w-32">Brothers:</span>
                <span>{formData.family.brothers} ({formData.family.marriedBrothers || 0} Married)</span>
              </div>
            )}
            {formData.family.sisters && (
              <div className="flex">
                <span className="font-semibold w-32">Sisters:</span>
                <span>{formData.family.sisters} ({formData.family.marriedSisters || 0} Married)</span>
              </div>
            )}
            {formData.family.familyType && (
              <div className="flex">
                <span className="font-semibold w-32">Family Type:</span>
                <span>{formData.family.familyType}</span>
              </div>
            )}
            {formData.family.familyValues && (
              <div className="flex">
                <span className="font-semibold w-32">Family Values:</span>
                <span>{formData.family.familyValues}</span>
              </div>
            )}
          </div>
        </div>

        {/* Contact Info */}
        <div className="col-span-3">
          <h2 className="text-xl font-bold text-orange-900 mb-3 border-b-2 border-orange-400 pb-1">
            Contact Information
          </h2>
          <div className="space-y-2 text-sm">
            {formData.contact.address && (
              <div className="flex">
                <span className="font-semibold w-32">Address:</span>
                <span>{formData.contact.address}, {formData.contact.city}, {formData.contact.state}</span>
              </div>
            )}
            {formData.contact.phone && (
              <div className="flex">
                <span className="font-semibold w-32">Phone:</span>
                <span>{formData.contact.phone}</span>
              </div>
            )}
            {formData.contact.whatsapp && (
              <div className="flex">
                <span className="font-semibold w-32">WhatsApp:</span>
                <span>{formData.contact.whatsapp}</span>
              </div>
            )}
            {formData.contact.email && (
              <div className="flex">
                <span className="font-semibold w-32">Email:</span>
                <span>{formData.contact.email}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Template1;
