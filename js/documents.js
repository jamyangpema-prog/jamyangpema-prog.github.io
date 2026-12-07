/* ==========================================================================
   documents.js: certificates and reference letters
   To publish a document, put the redacted file in assets/documents/certificates/
   and set `file` to its path (PDF, JPG or PNG). Add `thumb` for a preview image.
   Leave `file` as null to show "Available on request".
   Remove personal identifiers (dates of birth, ID or passport numbers, home
   address, certificate and registration numbers) and referees' private phone
   numbers and emails before publishing.
   ========================================================================== */
window.DOCUMENTS = [
  {
    id: "ea-skills-assessment",
    kind: "Skills assessment",
    title: "Migration Skills Assessment, Professional Engineer (Positive)",
    issuer: "Engineers Australia",
    detail: "Civil Engineer, ANZSCO 233211",
    date: "Nov 2025",
    logo: "assets/images/logos/engineers-australia.png",
    file: "assets/documents/certificates/Engineers-Australia-Skills-Assessment-Civil-Engineer.pdf",
    thumb: "assets/images/documents/Engineers-Australia-Skills-Assessment-Civil-Engineer.jpg"
  },
  {
    id: "vetassess-skills-assessment",
    kind: "Skills assessment",
    title: "Skills Assessment, Construction Project Manager (Suitable)",
    issuer: "VETASSESS",
    detail: "ANZSCO 133111 · outcome letter and assessment",
    date: "Aug 2026",
    logo: "assets/images/logos/vetassess.png",
    file: "assets/documents/certificates/VETASSESS-Skills-Assessment-Construction-Project-Manager.pdf",
    thumb: "assets/images/documents/VETASSESS-Skills-Assessment-Construction-Project-Manager.jpg"
  },
  {
    id: "ecu-testamur",
    kind: "Graduation certificate",
    title: "Master of Project Management",
    issuer: "Edith Cowan University",
    date: "Dec 2025",
    logo: "assets/images/logos/ecu.png",
    file: "assets/documents/certificates/ECU-Master-of-Project-Management.pdf",
    thumb: "assets/images/documents/ECU-Master-of-Project-Management.jpg"
  },
  {
    id: "lpu-degree",
    kind: "Graduation certificate",
    title: "Bachelor of Technology (Civil Engineering), First Division",
    issuer: "Lovely Professional University",
    date: "2021",
    logo: "assets/images/logos/lpu.png",
    file: "assets/documents/certificates/LPU-Bachelor-of-Technology-Civil-Engineering.pdf",
    thumb: "assets/images/documents/LPU-Bachelor-of-Technology-Civil-Engineering.jpg"
  },
  {
    id: "phuensum-reference",
    kind: "Employment letter",
    title: "To whom it may concern, Phuensum Builders",
    issuer: "Phuensum Builders Pvt Ltd",
    detail: "Confirms employment from July 2022 at the JSW Law School staff residence site",
    date: "Apr 2023",
    logo: "assets/images/logos/phuensum.png",
    file: "assets/documents/certificates/Phuensum-Builders-Employment-Letter.pdf",
    thumb: "assets/images/documents/Phuensum-Builders-Employment-Letter.jpg"
  },
  {
    id: "jsw-client-letter",
    kind: "Client letter",
    title: "To whom it may concern, JSW Law Project",
    issuer: "JSW Law Project (client)",
    detail: "From the client's Project Manager: Site Engineer for the contractor from January 2023",
    date: "May 2023",
    logo: null,
    monogram: "JSW",
    file: "assets/documents/certificates/JSW-Law-Project-Client-Letter.pdf",
    thumb: "assets/images/documents/JSW-Law-Project-Client-Letter.jpg"
  },
  {
    id: "white-card",
    kind: "Safety induction",
    title: "Construction Induction (White Card)",
    issuer: "WorkSafe Western Australia",
    date: "May 2026",
    logo: null,
    monogram: "WS",
    file: "assets/documents/certificates/WorkSafe-WA-Construction-Induction-White-Card.pdf",
    thumb: "assets/images/documents/WorkSafe-WA-Construction-Induction-White-Card.jpg"
  }
];
