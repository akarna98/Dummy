const TemplatePrestige = ({ formData }) => {
  return (
    <div className="relative bg-gradient-to-br from-amber-50 via-stone-50 to-rose-50 p-12 rounded-2xl shadow-2xl max-w-4xl mx-auto overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-rose-100/30 to-amber-100/30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-100/20 to-purple-100/20 rounded-full blur-3xl -z-10"></div>
      
      {/* Hero Section */}
      <div className="relative mb-12">
        <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
          {/* Photo with Elegant Frame */}
          {formData.personal.photo && (
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-400 via-amber-400 to-blue-400 rounded-full blur-md opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <img
                  src={formData.personal.photo}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
          
          {/* Name and Title */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-slate-800 mb-3 tracking-tight">
              {formData.personal.name || 'Your Name'}
            </h1>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {formData.personal.education && (
                <span className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-sm font-medium text-slate-700 shadow-sm">
                  🎓 {formData.personal.education}
                </span>
              )}
              {formData.personal.occupation && (
                <span className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-sm font-medium text-slate-700 shadow-sm">
                  💼 {formData.personal.occupation}
                </span>
              )}
            </div>
          </div>
        </div>
        
        {/* Decorative Divider */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <div className="w-2 h-2 rounded-full bg-rose-400"></div>
          <div className="w-2 h-2 rounded-full bg-amber-400"></div>
          <div className="w-2 h-2 rounded-full bg-blue-400"></div>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid md:grid-cols-5 gap-8">
        {/* Left Column - Main Info */}
        <div className="md:col-span-3 space-y-8">
          {/* Personal Details Card */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            <h2 className="text-2xl font-serif font-bold text-slate-800 mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-amber-400 flex items-center justify-center text-white text-lg">
                ✦
              </span>
              Personal Details
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {formData.personal.dob && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Date of Birth</p>
                  <p className="text-base font-medium text-slate-800">{formData.personal.dob}</p>
                </div>
              )}
              {formData.personal.birthPlace && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Birth Place</p>
                  <p className="text-base font-medium text-slate-800">{formData.personal.birthPlace}</p>
                </div>
              )}
              {formData.personal.height && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Height</p>
                  <p className="text-base font-medium text-slate-800">{formData.personal.height}</p>
                </div>
              )}
              {formData.personal.bloodGroup && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Blood Group</p>
                  <p className="text-base font-medium text-slate-800">{formData.personal.bloodGroup}</p>
                </div>
              )}
              {formData.personal.complexion && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Complexion</p>
                  <p className="text-base font-medium text-slate-800">{formData.personal.complexion}</p>
                </div>
              )}
            </div>
          </div>

          {/* Religious Background Card */}
          {(formData.personal.religion || formData.personal.caste) && (
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
              <h2 className="text-2xl font-serif font-bold text-slate-800 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white text-lg">
                  ✦
                </span>
                Religious Background
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {formData.personal.religion && (
                  <div className="group">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Religion</p>
                    <p className="text-base font-medium text-slate-800">{formData.personal.religion}</p>
                  </div>
                )}
                {formData.personal.caste && (
                  <div className="group">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Caste</p>
                    <p className="text-base font-medium text-slate-800">{formData.personal.caste}</p>
                  </div>
                )}
                {formData.personal.subcaste && (
                  <div className="group">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Subcaste</p>
                    <p className="text-base font-medium text-slate-800">{formData.personal.subcaste}</p>
                  </div>
                )}
                {formData.personal.gotra && (
                  <div className="group">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Gotra</p>
                    <p className="text-base font-medium text-slate-800">{formData.personal.gotra}</p>
                  </div>
                )}
                {formData.personal.rashi && (
                  <div className="group">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Rashi</p>
                    <p className="text-base font-medium text-slate-800">{formData.personal.rashi}</p>
                  </div>
                )}
                {formData.personal.nakshatra && (
                  <div className="group">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Nakshatra</p>
                    <p className="text-base font-medium text-slate-800">{formData.personal.nakshatra}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Professional Details Card */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            <h2 className="text-2xl font-serif font-bold text-slate-800 mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 flex items-center justify-center text-white text-lg">
                ✦
              </span>
              Professional Life
            </h2>
            <div className="space-y-4">
              {formData.personal.education && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Education</p>
                  <p className="text-base font-medium text-slate-800">{formData.personal.education}</p>
                </div>
              )}
              {formData.personal.occupation && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Occupation</p>
                  <p className="text-base font-medium text-slate-800">{formData.personal.occupation}</p>
                </div>
              )}
              {formData.personal.income && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Annual Income</p>
                  <p className="text-base font-medium text-slate-800">{formData.personal.income}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Family & Contact */}
        <div className="md:col-span-2 space-y-8">
          {/* Family Details Card */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            <h2 className="text-xl font-serif font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center text-white text-sm">
                ✦
              </span>
              Family
            </h2>
            <div className="space-y-4">
              {formData.family.fatherName && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Father</p>
                  <p className="text-sm font-medium text-slate-800">{formData.family.fatherName}</p>
                  {formData.family.fatherOccupation && (
                    <p className="text-xs text-slate-600 mt-0.5">{formData.family.fatherOccupation}</p>
                  )}
                </div>
              )}
              {formData.family.motherName && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Mother</p>
                  <p className="text-sm font-medium text-slate-800">{formData.family.motherName}</p>
                  {formData.family.motherOccupation && (
                    <p className="text-xs text-slate-600 mt-0.5">{formData.family.motherOccupation}</p>
                  )}
                </div>
              )}
              {(formData.family.brothers || formData.family.sisters) && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Siblings</p>
                  <div className="flex gap-4 text-sm">
                    {formData.family.brothers && (
                      <span className="text-slate-800">
                        {formData.family.brothers} Brother{formData.family.brothers > 1 ? 's' : ''}
                        {formData.family.marriedBrothers ? ` (${formData.family.marriedBrothers} married)` : ''}
                      </span>
                    )}
                    {formData.family.sisters && (
                      <span className="text-slate-800">
                        {formData.family.sisters} Sister{formData.family.sisters > 1 ? 's' : ''}
                        {formData.family.marriedSisters ? ` (${formData.family.marriedSisters} married)` : ''}
                      </span>
                    )}
                  </div>
                </div>
              )}
              {formData.family.familyType && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Family Type</p>
                  <p className="text-sm font-medium text-slate-800">{formData.family.familyType}</p>
                </div>
              )}
              {formData.family.familyValues && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Values</p>
                  <p className="text-sm font-medium text-slate-800">{formData.family.familyValues}</p>
                </div>
              )}
            </div>
          </div>

          {/* Contact Card */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 shadow-lg text-white">
            <h2 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-rose-400 flex items-center justify-center text-slate-900 text-sm">
                ✦
              </span>
              Contact
            </h2>
            <div className="space-y-3">
              {formData.contact.address && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Address</p>
                  <p className="text-sm text-white/90">
                    {formData.contact.address}
                    {formData.contact.city && `, ${formData.contact.city}`}
                    {formData.contact.state && `, ${formData.contact.state}`}
                  </p>
                </div>
              )}
              {formData.contact.phone && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-sm text-white/90">{formData.contact.phone}</p>
                </div>
              )}
              {formData.contact.whatsapp && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">WhatsApp</p>
                  <p className="text-sm text-white/90">{formData.contact.whatsapp}</p>
                </div>
              )}
              {formData.contact.email && (
                <div className="group">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Email</p>
                  <p className="text-sm text-white/90">{formData.contact.email}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Decoration */}
      <div className="mt-12 pt-8 border-t border-slate-200">
        <div className="flex items-center justify-center gap-3 text-slate-400">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-slate-300"></div>
          <span className="text-xs font-serif italic">Created with care</span>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-slate-300"></div>
        </div>
      </div>
    </div>
  );
};

export default TemplatePrestige;
