// src/lib/normalize.ts

export function normalizePersonalKeys(raw: Record<string, any> | null | undefined) {
  if (!raw || typeof raw !== 'object') return {};

  const map: Record<string, string> = {
    fullName: 'fullName', FullName: 'fullName', FULLNAME: 'fullName', full_name: 'fullName',
    fatherName: 'fatherName', FatherName: 'fatherName', FATHERNAME: 'fatherName', father_name: 'fatherName',
    motherName: 'motherName', MotherName: 'motherName', MOTHERNAME: 'motherName', mother_name: 'motherName',
    gender: 'gender', Gender: 'gender',
    community: 'community', Community: 'community',
    disability: 'disability', Disability: 'disability',
    dob: 'dob', DOB: 'dob', Dob: 'dob', dateOfBirth: 'dob',
    placeOfBirth: 'placeOfBirth', PlaceOfBirth: 'placeOfBirth', place_of_birth: 'placeOfBirth',
    stateOfBirth: 'stateOfBirth', StateOfBirth: 'stateOfBirth', state_of_birth: 'stateOfBirth',
    nationality: 'nationality', Nationality: 'nationality',
    mobile: 'mobile', Mobile: 'mobile',
    email: 'email', Email: 'email', eMail: 'email',
  };

  const normalized: Record<string, any> = {};

  for (const key of Object.keys(raw)) {
    const target = map[key] ?? key;
    if (normalized[target] == null || normalized[target] === '') {
      normalized[target] = raw[key];
    }
  }

  return {
    fullName: normalized.fullName ?? '',
    fatherName: normalized.fatherName ?? '',
    motherName: normalized.motherName ?? '',
    gender: normalized.gender ?? '',
    community: normalized.community ?? '',
    disability: normalized.disability ?? 'NO',
    dob: normalized.dob ?? '',
    placeOfBirth: normalized.placeOfBirth ?? '',
    stateOfBirth: normalized.stateOfBirth ?? '',
    nationality: normalized.nationality ?? '',
    mobile: normalized.mobile ?? '',
    email: normalized.email ?? '',
    ...normalized,
  };
}
