export const US_STATES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming"
];

export const INITIAL_APPLICATIONS = [
  {
    id: "#APP-0101",
    name: "Elena Rostova",
    phone: "(415) 555-0142",
    gender: "Female",
    city: "San Francisco",
    state: "California",
    submissionDate: "2026-12-01",
    status: "Pending"
  },
  {
    id: "#APP-0102",
    name: "Marcus Vance",
    phone: "(512) 555-0198",
    gender: "Male",
    city: "Austin",
    state: "Texas",
    submissionDate: "2026-11-28",
    status: "Approved"
  },
  {
    id: "#APP-0103",
    name: "Priya Nair",
    phone: "(206) 555-0174",
    gender: "Female",
    city: "Seattle",
    state: "Washington",
    submissionDate: "2026-11-25",
    status: "Rejected"
  },
  {
    id: "#APP-0104",
    name: "Jordan Hayes",
    phone: "(312) 555-0136",
    gender: "Other",
    city: "Chicago",
    state: "Illinois",
    submissionDate: "2026-12-04",
    status: "Pending"
  },
  {
    id: "#APP-0105",
    name: "Sophia Chen",
    phone: "(617) 555-0163",
    gender: "Female",
    city: "Boston",
    state: "Massachusetts",
    submissionDate: "2026-11-20",
    status: "Approved"
  }
];

export const INITIAL_CERTIFICATES = [
  {
    id: "#CERT-0101",
    applicationId: "#APP-0102",
    name: "Marcus Vance",
    phone: "(512) 555-0198",
    city: "Austin",
    state: "Texas",
    issuedOn: "2026-11-29",
    status: "Valid"
  },
  {
    id: "#CERT-0102",
    applicationId: "#APP-0105",
    name: "Sophia Chen",
    phone: "(617) 555-0163",
    city: "Boston",
    state: "Massachusetts",
    issuedOn: "2026-11-21",
    status: "Valid"
  },
  {
    id: "#CERT-0103",
    applicationId: "#APP-0098",
    name: "Daniel Brooks",
    phone: "(303) 555-0119",
    city: "Denver",
    state: "Colorado",
    issuedOn: "2026-10-14",
    status: "Revoked"
  }
];
