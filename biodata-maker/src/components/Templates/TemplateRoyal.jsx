const TemplateRoyal = ({ formData }) => {
  return (
    <div className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 p-8 max-w-4xl mx-auto">
      {/* Ornate Border Frame */}
      <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Corner Decorations */}
        <div className="absolute top-0 left-0 w-32 h-32">
          <svg viewBox="0 0 100 100" className="w-full h-full text-rose-500 opacity-80">
            <path d="M0,0 Q50,0 50,50 Q0,50 0,0" fill="currentColor"/>
            <circle cx="15" cy="15" r="3" fill="#f59e0b"/>
            <circle cx="25" cy="25" r="2" fill="#ec4899"/>
            <circle cx="35" cy="15" r="2" fill="#f59e0b"/>
            <circle cx="15" cy="35" r="2" fill="#ec4899"/>
          </svg>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 rotate-90">
          <svg viewBox="0 0 100 100" className="w-full h-full text-amber-500 opacity-80">
            <path d="M0,0 Q50,0 50,50 Q0,50 0,0" fill="currentColor"/>
            <circle cx="15" cy="15" r="3" fill="#ec4899"/>
            <circle cx="25" cy="25" r="2" fill="#f59e0b"/>
            <circle cx="35" cy="15" r="2" fill="#ec4899"/>
            <circle cx="15" cy="35" r="2" fill="#f59e0b"/>
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 w-32 h-32 -rotate-90">
          <svg viewBox="0 0 100 100" className="w-full h-full text-purple-500 opacity-80">
            <path d="M0,0 Q50,0 50,50 Q0,50 0,0" fill="currentColor"/>
            <circle cx="15" cy="15" r="3" fill="#f59e0b"/>
            <circle cx="25" cy="25" r="2" fill="#ec4899"/>
            <circle cx="35" cy="15" r="2" fill="#f59e0b"/>
            <circle cx="15" cy="35" r="2" fill="#ec4899"/>
          </svg>
        </div>
        <div className="absolute bottom-0 right-0 w-32 h-32 rotate-180">
          <svg viewBox="0 0 100 100" className="w-full h-full text-pink-500 opacity-80">
            <path d="M0,0 Q50,0 50,50 Q0,50 0,0" fill="currentColor"/>
            <circle cx="15" cy="15" r="3" fill="#f59e0b"/>
            <circle cx="25" cy="25" r="2" fill="#a855f7"/>
            <circle cx="35" cy="15" r="2" fill="#f59e0b"/>
            <circle cx="15" cy="35" r="2" fill="#a855f7"/>
          </svg>
        </div>

        {/* Decorative Border Pattern */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-rose-500 via-amber-500 to-purple-500"></div>
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-purple-500 via-amber-500 to-rose-500"></div>
          <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-b from-rose-500 via-amber-500 to-purple-500"></div>
          <div className="absolute top-0 bottom-0 right-0 w-2 bg-gradient-to-b from-purple-500 via-amber-500 to-rose-500"></div>
        </div>

        {/* Main Content */}
        <div className="relative p-12 pt-16">
          {/* Header with Decorative Elements */}
          <div className="text-center mb-10">
            {/* Top Decoration */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              </div>
              <div className="text-4xl">🌸</div>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <div className="w-2 h-2 rounded-full bg-rose-500"></div>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-5xl font-serif font-bold bg-gradient-to-r from-rose-600 via-amber-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Marriage Biodata
            </h1>
            <div className="flex items-center justify-center gap-4 text-amber-600">
              <div className="h-px w-20 bg-gradient-to-r from-transparent to-amber-400"></div>
              <span className="text-2xl">✦</span>
              <div className="h-px w-20 bg-gradient-to-l from-transparent to-amber-400"></div>
            </div>
          </div>

          {/* Photo Section with Ornate Frame */}
          {formData.personal.photo && (
            <div className="flex justify-center mb-10">
              <div className="relative">
                {/* Decorative Frame */}
                <div className="absolute -inset-4 bg-gradient-to-br from-rose-400 via-amber-400 to-purple-400 rounded-2xl opacity-20 blur-xl"></div>
                <div className="absolute -inset-3 border-4 border-amber-400 rounded-2xl"></div>
                <div className="absolute -inset-2 border-2 border-rose-400 rounded-2xl"></div>
                
                {/* Photo */}
                <div className="relative w-56 h-64 rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
                  <img
                    src={formData.personal.photo}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Corner Decorations on Photo */}
                <div className="absolute -top-2 -left-2 text-3xl">🌺</div>
                <div className="absolute -top-2 -right-2 text-3xl">🌺</div>
                <div className="absolute -bottom-2 -left-2 text-3xl">🌸</div>
                <div className="absolute -bottom-2 -right-2 text-3xl">🌸</div>
              </div>
            </div>
          )}

          {/* Name Section */}
          <div className="text-center mb-10">
            <h2 className="text-4xl font-serif font-bold text-rose-700 mb-3">
              {formData.personal.name || 'Your Name'}
            </h2>
            <div className="flex flex-wrap gap-3 justify-center">
              {formData.personal.education && (
                <span className="px-5 py-2 bg-gradient-to-r from-rose-100 to-pink-100 border-2 border-rose-300 rounded-full text-rose-700 font-semibold shadow-md">
                  🎓 {formData.personal.education}
                </span>
              )}
              {formData.personal.occupation && (
                <span className="px-5 py-2 bg-gradient-to-r from-amber-100 to-yellow-100 border-2 border-amber-300 rounded-full text-amber-700 font-semibold shadow-md">
                  💼 {formData.personal.occupation}
                </span>
              )}
            </div>
          </div>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-3 my-8">
            <div className="text-rose-500 text-xl">❀</div>
            <div className="text-amber-500 text-xl">✿</div>
            <div className="text-purple-500 text-xl">❀</div>
            <div className="text-pink-500 text-xl">✿</div>
            <div className="text-rose-500 text-xl">❀</div>
          </div>

          {/* Information Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Personal Details */}
            <div className="relative bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 border-2 border-rose-200 shadow-lg">
              {/* Corner Dots */}
              <div className="absolute top-2 left-2 flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-400"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
              </div>
              <div className="absolute top-2 right-2 flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-rose-400"></div>
              </div>

              <h3 className="text-2xl font-serif font-bold text-rose-700 mb-4 flex items-center gap-2">
                <span className="text-3xl">👤</span>
                Personal Details
              </h3>
              <div className="space-y-3">
                {formData.personal.dob && (
                  <div className="flex items-start gap-3">
                    <span className="text-rose-500 mt-1">●</span>
                    <div>
                      <p className="text-xs font-bold text-rose-600 uppercase">Date of Birth</p>
                      <p className="text-gray-800 font-medium">{formData.personal.dob}</p>
                    </div>
                  </div>
                )}
                {formData.personal.birthPlace && (
                  <div className="flex items-start gap-3">
                    <span className="text-amber-500 mt-1">●</span>
                    <div>
                      <p className="text-xs font-bold text-amber-600 uppercase">Birth Place</p>
                      <p className="text-gray-800 font-medium">{formData.personal.birthPlace}</p>
                    </div>
                  </div>
                )}
                {formData.personal.height && (
                  <div className="flex items-start gap-3">
                    <span className="text-purple-500 mt-1">●</span>
                    <div>
                      <p className="text-xs font-bold text-purple-600 uppercase">Height</p>
                      <p className="text-gray-800 font-medium">{formData.personal.height}</p>
                    </div>
                  </div>
                )}
                {formData.personal.bloodGroup && (
                  <div className="flex items-start gap-3">
                    <span className="text-pink-500 mt-1">●</span>
                    <div>
                      <p className="text-xs font-bold text-pink-600 uppercase">Blood Group</p>
                      <p className="text-gray-800 font-medium">{formData.personal.bloodGroup}</p>
                    </div>
                  </div>
                )}
                {formData.personal.complexion && (
                  <div className="flex items-start gap-3">
                    <span className="text-rose-500 mt-1">●</span>
                    <div>
                      <p className="text-xs font-bold text-rose-600 uppercase">Complexion</p>
                      <p className="text-gray-800 font-medium">{formData.personal.complexion}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Religious Background */}
            {(formData.personal.religion || formData.personal.caste) && (
              <div className="relative bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-6 border-2 border-amber-200 shadow-lg">
                <div className="absolute top-2 left-2 flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
                </div>
                <div className="absolute top-2 right-2 flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                </div>

                <h3 className="text-2xl font-serif font-bold text-amber-700 mb-4 flex items-center gap-2">
                  <span className="text-3xl">🙏</span>
                  Religious Background
                </h3>
                <div className="space-y-3">
                  {formData.personal.religion && (
                    <div className="flex items-start gap-3">
                      <span className="text-amber-500 mt-1">●</span>
                      <div>
                        <p className="text-xs font-bold text-amber-600 uppercase">Religion</p>
                        <p className="text-gray-800 font-medium">{formData.personal.religion}</p>
                      </div>
                    </div>
                  )}
                  {formData.personal.caste && (
                    <div className="flex items-start gap-3">
                      <span className="text-purple-500 mt-1">●</span>
                      <div>
                        <p className="text-xs font-bold text-purple-600 uppercase">Caste</p>
                        <p className="text-gray-800 font-medium">{formData.personal.caste}</p>
                      </div>
                    </div>
                  )}
                  {formData.personal.subcaste && (
                    <div className="flex items-start gap-3">
                      <span className="text-rose-500 mt-1">●</span>
                      <div>
                        <p className="text-xs font-bold text-rose-600 uppercase">Subcaste</p>
                        <p className="text-gray-800 font-medium">{formData.personal.subcaste}</p>
                      </div>
                    </div>
                  )}
                  {formData.personal.gotra && (
                    <div className="flex items-start gap-3">
                      <span className="text-amber-500 mt-1">●</span>
                      <div>
                        <p className="text-xs font-bold text-amber-600 uppercase">Gotra</p>
                        <p className="text-gray-800 font-medium">{formData.personal.gotra}</p>
                      </div>
                    </div>
                  )}
                  {formData.personal.rashi && (
                    <div className="flex items-start gap-3">
                      <span className="text-purple-500 mt-1">●</span>
                      <div>
                        <p className="text-xs font-bold text-purple-600 uppercase">Rashi</p>
                        <p className="text-gray-800 font-medium">{formData.personal.rashi}</p>
                      </div>
                    </div>
                  )}
                  {formData.personal.nakshatra && (
                    <div className="flex items-start gap-3">
                      <span className="text-rose-500 mt-1">●</span>
                      <div>
                        <p className="text-xs font-bold text-rose-600 uppercase">Nakshatra</p>
                        <p className="text-gray-800 font-medium">{formData.personal.nakshatra}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Professional Life */}
            <div className="relative bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 border-2 border-purple-200 shadow-lg">
              <div className="absolute top-2 left-2 flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-pink-400"></div>
              </div>
              <div className="absolute top-2 right-2 flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-pink-400"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
              </div>

              <h3 className="text-2xl font-serif font-bold text-purple-700 mb-4 flex items-center gap-2">
                <span className="text-3xl">💼</span>
                Professional Life
              </h3>
              <div className="space-y-3">
                {formData.personal.education && (
                  <div className="flex items-start gap-3">
                    <span className="text-purple-500 mt-1">●</span>
                    <div>
                      <p className="text-xs font-bold text-purple-600 uppercase">Education</p>
                      <p className="text-gray-800 font-medium">{formData.personal.education}</p>
                    </div>
                  </div>
                )}
                {formData.personal.occupation && (
                  <div className="flex items-start gap-3">
                    <span className="text-pink-500 mt-1">●</span>
                    <div>
                      <p className="text-xs font-bold text-pink-600 uppercase">Occupation</p>
                      <p className="text-gray-800 font-medium">{formData.personal.occupation}</p>
                    </div>
                  </div>
                )}
                {formData.personal.income && (
                  <div className="flex items-start gap-3">
                    <span className="text-purple-500 mt-1">●</span>
                    <div>
                      <p className="text-xs font-bold text-purple-600 uppercase">Annual Income</p>
                      <p className="text-gray-800 font-medium">{formData.personal.income}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Family Details */}
            <div className="relative bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 border-2 border-pink-200 shadow-lg">
              <div className="absolute top-2 left-2 flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-pink-400"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-rose-400"></div>
              </div>
              <div className="absolute top-2 right-2 flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-400"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-pink-400"></div>
              </div>

              <h3 className="text-2xl font-serif font-bold text-pink-700 mb-4 flex items-center gap-2">
                <span className="text-3xl">👨‍👩‍👧‍👦</span>
                Family Details
              </h3>
              <div className="space-y-3">
                {formData.family.fatherName && (
                  <div className="flex items-start gap-3">
                    <span className="text-pink-500 mt-1">●</span>
                    <div>
                      <p className="text-xs font-bold text-pink-600 uppercase">Father</p>
                      <p className="text-gray-800 font-medium">{formData.family.fatherName}</p>
                      {formData.family.fatherOccupation && (
                        <p className="text-xs text-gray-600">{formData.family.fatherOccupation}</p>
                      )}
                    </div>
                  </div>
                )}
                {formData.family.motherName && (
                  <div className="flex items-start gap-3">
                    <span className="text-rose-500 mt-1">●</span>
                    <div>
                      <p className="text-xs font-bold text-rose-600 uppercase">Mother</p>
                      <p className="text-gray-800 font-medium">{formData.family.motherName}</p>
                      {formData.family.motherOccupation && (
                        <p className="text-xs text-gray-600">{formData.family.motherOccupation}</p>
                      )}
                    </div>
                  </div>
                )}
                {(formData.family.brothers || formData.family.sisters) && (
                  <div className="flex items-start gap-3">
                    <span className="text-pink-500 mt-1">●</span>
                    <div>
                      <p className="text-xs font-bold text-pink-600 uppercase">Siblings</p>
                      <p className="text-gray-800 font-medium">
                        {formData.family.brothers && `${formData.family.brothers} Brother(s)`}
                        {formData.family.brothers && formData.family.sisters && ', '}
                        {formData.family.sisters && `${formData.family.sisters} Sister(s)`}
                      </p>
                    </div>
                  </div>
                )}
                {formData.family.familyType && (
                  <div className="flex items-start gap-3">
                    <span className="text-rose-500 mt-1">●</span>
                    <div>
                      <p className="text-xs font-bold text-rose-600 uppercase">Family Type</p>
                      <p className="text-gray-800 font-medium">{formData.family.familyType}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Contact Section - Full Width */}
          <div className="relative mt-6 bg-gradient-to-r from-rose-600 via-amber-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
            <div className="absolute top-2 left-2 flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-300"></div>
            </div>
            <div className="absolute top-2 right-2 flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-300"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
            </div>

            <h3 className="text-2xl font-serif font-bold mb-4 flex items-center gap-2">
              <span className="text-3xl">📞</span>
              Contact Information
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {formData.contact.address && (
                <div className="flex items-start gap-3">
                  <span className="text-yellow-300 mt-1">●</span>
                  <div>
                    <p className="text-xs font-bold text-yellow-200 uppercase">Address</p>
                    <p className="text-white font-medium">
                      {formData.contact.address}, {formData.contact.city}, {formData.contact.state}
                    </p>
                  </div>
                </div>
              )}
              {formData.contact.phone && (
                <div className="flex items-start gap-3">
                  <span className="text-yellow-300 mt-1">●</span>
                  <div>
                    <p className="text-xs font-bold text-yellow-200 uppercase">Phone</p>
                    <p className="text-white font-medium">{formData.contact.phone}</p>
                  </div>
                </div>
              )}
              {formData.contact.whatsapp && (
                <div className="flex items-start gap-3">
                  <span className="text-yellow-300 mt-1">●</span>
                  <div>
                    <p className="text-xs font-bold text-yellow-200 uppercase">WhatsApp</p>
                    <p className="text-white font-medium">{formData.contact.whatsapp}</p>
                  </div>
                </div>
              )}
              {formData.contact.email && (
                <div className="flex items-start gap-3">
                  <span className="text-yellow-300 mt-1">●</span>
                  <div>
                    <p className="text-xs font-bold text-yellow-200 uppercase">Email</p>
                    <p className="text-white font-medium">{formData.contact.email}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Decoration */}
          <div className="flex items-center justify-center gap-3 mt-10">
            <div className="text-rose-500 text-2xl">❀</div>
            <div className="text-amber-500 text-2xl">✿</div>
            <div className="text-purple-500 text-2xl">❀</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateRoyal;
