/* ------------------------------------------------------------------
   FATIMA'S DRESS INVITATION: SETTINGS
   This is the only file you need to edit. No rebuild is needed.
   ------------------------------------------------------------------ */
window.INVITATION_CONFIG = {
  // Paste the Web App URL from Google Apps Script between the quotes.
  // It starts with https://script.google.com/macros/s/ and ends with /exec
  // While it is empty, the form tells guests registration is not open yet.
  GOOGLE_APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbyuQqcqx2qyycPJLfkreP_S4ukNkKLMaUmgj0H-fLat_jZpkYq5nlaf5vIIi_Xn4gNR/exec',

  // People allowed per phone number. With 1, the "number of attendees"
  // question is hidden and saved as 1. If you change this, change
  // MAX_GUESTS_PER_PHONE in the Apps Script (Code.gs) to the same number.
  MAX_GUESTS_PER_PHONE: 1,

  // Instagram name shown on the mirror slide, without the @.
  INSTAGRAM: 'fatimas_dress',

  // Address in words, shown on the location slide and after registering.
  ADDRESS: 'جوت سایدی منارە، بەرامبەر بینای G، بازاڕی BCE',

  // Shop location, used by the directions button.
  LATITUDE: 36.174028,
  LONGITUDE: 44.057806,
}
