// Public contact details. Fill in with real values only: a blank field is not shown,
// and the Contact links stay hidden until at least one field is filled.
export const CONTACT = {
    businessName: '',
    address: '',
    email: '',
    whatsapp: '', // with country code, e.g. +91 followed by the number
};

export const HAS_CONTACT = Object.values(CONTACT).some(Boolean);
