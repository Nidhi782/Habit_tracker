const mongoose = require('mongoose');
const dotenv = require('dotenv');
const ServiceProvider = require('./models/ServiceProvider');
const Medicine = require('./models/Medicine');

dotenv.config();

const sampleProviders = [
  {
    name: "Sarah Johnson",
    type: "nurse",
    qualification: "BSc Nursing, RN",
    experience: 5,
    specialization: ["ICU Care", "Post-operative Care", "Wound Management"],
    rating: 4.8,
    reviewCount: 127,
    availability: true,
    hourlyRate: 500,
    phone: "+91-9876543210",
    email: "sarah.j@healthcare.com",
    address: {
      street: "123 Medical Street",
      city: "Mumbai",
      state: "Maharashtra",
      zipCode: "400001"
    },
    workingHours: {
      start: "08:00",
      end: "20:00"
    },
    languages: ["English", "Hindi", "Marathi"],
    certifications: ["BLS", "ACLS", "Critical Care Nursing"]
  },
  {
    name: "Rajesh Kumar",
    type: "nurse",
    qualification: "GNM, Critical Care Certified",
    experience: 8,
    specialization: ["Emergency Care", "Cardiac Care", "Diabetes Management"],
    rating: 4.9,
    reviewCount: 203,
    availability: true,
    hourlyRate: 600,
    phone: "+91-9876543211",
    email: "rajesh.k@healthcare.com",
    address: {
      street: "456 Health Avenue",
      city: "Delhi",
      state: "Delhi",
      zipCode: "110001"
    },
    workingHours: {
      start: "06:00",
      end: "22:00"
    },
    languages: ["English", "Hindi"],
    certifications: ["BLS", "ACLS", "PALS"]
  },
  {
    name: "Priya Sharma",
    type: "caretaker",
    qualification: "Certified Caregiver, Elderly Care Specialist",
    experience: 4,
    specialization: ["Elderly Care", "Dementia Care", "Mobility Assistance"],
    rating: 4.7,
    reviewCount: 89,
    availability: true,
    hourlyRate: 300,
    phone: "+91-9876543212",
    email: "priya.s@healthcare.com",
    address: {
      street: "789 Care Lane",
      city: "Bangalore",
      state: "Karnataka",
      zipCode: "560001"
    },
    workingHours: {
      start: "07:00",
      end: "19:00"
    },
    languages: ["English", "Hindi", "Kannada"],
    certifications: ["Elderly Care Certificate", "First Aid"]
  },
  {
    name: "Amit Patel",
    type: "caretaker",
    qualification: "Diploma in Patient Care",
    experience: 6,
    specialization: ["Post-surgery Care", "Bedridden Patient Care", "Physiotherapy Support"],
    rating: 4.6,
    reviewCount: 145,
    availability: true,
    hourlyRate: 350,
    phone: "+91-9876543213",
    email: "amit.p@healthcare.com",
    address: {
      street: "321 Wellness Road",
      city: "Ahmedabad",
      state: "Gujarat",
      zipCode: "380001"
    },
    workingHours: {
      start: "08:00",
      end: "20:00"
    },
    languages: ["English", "Hindi", "Gujarati"],
    certifications: ["Patient Care Certificate", "CPR"]
  },
  {
    name: "Meera Reddy",
    type: "compounder",
    qualification: "Diploma in Pharmacy",
    experience: 3,
    specialization: ["Medication Management", "Prescription Reading", "Drug Interaction Checks"],
    rating: 4.5,
    reviewCount: 67,
    availability: true,
    hourlyRate: 250,
    phone: "+91-9876543214",
    email: "meera.r@healthcare.com",
    address: {
      street: "555 Pharma Street",
      city: "Hyderabad",
      state: "Telangana",
      zipCode: "500001"
    },
    workingHours: {
      start: "09:00",
      end: "18:00"
    },
    languages: ["English", "Hindi", "Telugu"],
    certifications: ["Pharmacy Assistant Certificate"]
  },
  {
    name: "Vikram Singh",
    type: "compounder",
    qualification: "B.Pharm, Certified Pharmacy Technician",
    experience: 7,
    specialization: ["Medication Dispensing", "Dosage Calculation", "Patient Counseling"],
    rating: 4.8,
    reviewCount: 112,
    availability: true,
    hourlyRate: 400,
    phone: "+91-9876543215",
    email: "vikram.s@healthcare.com",
    address: {
      street: "888 Medicine Plaza",
      city: "Pune",
      state: "Maharashtra",
      zipCode: "411001"
    },
    workingHours: {
      start: "08:00",
      end: "20:00"
    },
    languages: ["English", "Hindi", "Marathi"],
    certifications: ["Pharmacy Technician Certification", "Medication Safety"]
  }
];

const sampleMedicines = [
  {
    name: "Paracetamol 500mg",
    genericName: "Acetaminophen",
    manufacturer: "Cipla Ltd",
    category: "Pain Relief",
    description: "Used to treat pain and fever",
    dosageForm: "tablet",
    strength: "500mg",
    prices: [
      { pharmacy: "Apollo Pharmacy", price: 50, discount: 10, finalPrice: 45, inStock: true },
      { pharmacy: "MedPlus", price: 48, discount: 5, finalPrice: 45.6, inStock: true },
      { pharmacy: "Netmeds", price: 52, discount: 15, finalPrice: 44.2, inStock: true },
      { pharmacy: "PharmEasy", price: 55, discount: 12, finalPrice: 48.4, inStock: true },
      { pharmacy: "1mg", price: 47, discount: 8, finalPrice: 43.24, inStock: true }
    ],
    prescriptionRequired: false,
    sideEffects: ["Nausea", "Allergic reactions (rare)", "Liver damage (overdose)"],
    uses: ["Pain relief", "Fever reduction", "Headache", "Body ache"]
  },
  {
    name: "Amoxicillin 250mg",
    genericName: "Amoxicillin",
    manufacturer: "Sun Pharma",
    category: "Antibiotic",
    description: "Antibiotic used to treat bacterial infections",
    dosageForm: "capsule",
    strength: "250mg",
    prices: [
      { pharmacy: "Apollo Pharmacy", price: 120, discount: 8, finalPrice: 110.4, inStock: true },
      { pharmacy: "MedPlus", price: 115, discount: 10, finalPrice: 103.5, inStock: true },
      { pharmacy: "Netmeds", price: 125, discount: 12, finalPrice: 110, inStock: true },
      { pharmacy: "PharmEasy", price: 118, discount: 5, finalPrice: 112.1, inStock: false },
      { pharmacy: "1mg", price: 122, discount: 15, finalPrice: 103.7, inStock: true }
    ],
    prescriptionRequired: true,
    sideEffects: ["Diarrhea", "Nausea", "Skin rash", "Allergic reactions"],
    uses: ["Bacterial infections", "Respiratory infections", "Ear infections", "Urinary tract infections"]
  },
  {
    name: "Cetirizine 10mg",
    genericName: "Cetirizine Hydrochloride",
    manufacturer: "Dr. Reddy's",
    category: "Antihistamine",
    description: "Used to relieve allergy symptoms",
    dosageForm: "tablet",
    strength: "10mg",
    prices: [
      { pharmacy: "Apollo Pharmacy", price: 35, discount: 5, finalPrice: 33.25, inStock: true },
      { pharmacy: "MedPlus", price: 32, discount: 10, finalPrice: 28.8, inStock: true },
      { pharmacy: "Netmeds", price: 38, discount: 8, finalPrice: 34.96, inStock: true },
      { pharmacy: "PharmEasy", price: 36, discount: 12, finalPrice: 31.68, inStock: true },
      { pharmacy: "1mg", price: 30, discount: 7, finalPrice: 27.9, inStock: true }
    ],
    prescriptionRequired: false,
    sideEffects: ["Drowsiness", "Dry mouth", "Fatigue", "Headache"],
    uses: ["Allergic rhinitis", "Hay fever", "Urticaria", "Itching"]
  },
  {
    name: "Metformin 500mg",
    genericName: "Metformin Hydrochloride",
    manufacturer: "USV Ltd",
    category: "Antidiabetic",
    description: "Used to control blood sugar in type 2 diabetes",
    dosageForm: "tablet",
    strength: "500mg",
    prices: [
      { pharmacy: "Apollo Pharmacy", price: 85, discount: 10, finalPrice: 76.5, inStock: true },
      { pharmacy: "MedPlus", price: 80, discount: 12, finalPrice: 70.4, inStock: true },
      { pharmacy: "Netmeds", price: 88, discount: 15, finalPrice: 74.8, inStock: true },
      { pharmacy: "PharmEasy", price: 82, discount: 8, finalPrice: 75.44, inStock: true },
      { pharmacy: "1mg", price: 78, discount: 10, finalPrice: 70.2, inStock: true }
    ],
    prescriptionRequired: true,
    sideEffects: ["Nausea", "Diarrhea", "Stomach upset", "Metallic taste"],
    uses: ["Type 2 diabetes", "Blood sugar control", "PCOS"]
  },
  {
    name: "Omeprazole 20mg",
    genericName: "Omeprazole",
    manufacturer: "Lupin Ltd",
    category: "Proton Pump Inhibitor",
    description: "Used to treat acid reflux and stomach ulcers",
    dosageForm: "capsule",
    strength: "20mg",
    prices: [
      { pharmacy: "Apollo Pharmacy", price: 95, discount: 8, finalPrice: 87.4, inStock: true },
      { pharmacy: "MedPlus", price: 90, discount: 10, finalPrice: 81, inStock: true },
      { pharmacy: "Netmeds", price: 98, discount: 12, finalPrice: 86.24, inStock: true },
      { pharmacy: "PharmEasy", price: 92, discount: 15, finalPrice: 78.2, inStock: true },
      { pharmacy: "1mg", price: 88, discount: 10, finalPrice: 79.2, inStock: true }
    ],
    prescriptionRequired: true,
    sideEffects: ["Headache", "Nausea", "Diarrhea", "Abdominal pain"],
    uses: ["Acid reflux", "GERD", "Stomach ulcers", "Heartburn"]
  },
  {
    name: "Aspirin 75mg",
    genericName: "Acetylsalicylic Acid",
    manufacturer: "Bayer",
    category: "Antiplatelet",
    description: "Used to prevent blood clots and reduce heart attack risk",
    dosageForm: "tablet",
    strength: "75mg",
    prices: [
      { pharmacy: "Apollo Pharmacy", price: 65, discount: 5, finalPrice: 61.75, inStock: true },
      { pharmacy: "MedPlus", price: 62, discount: 8, finalPrice: 57.04, inStock: true },
      { pharmacy: "Netmeds", price: 68, discount: 10, finalPrice: 61.2, inStock: true },
      { pharmacy: "PharmEasy", price: 64, discount: 12, finalPrice: 56.32, inStock: true },
      { pharmacy: "1mg", price: 60, discount: 7, finalPrice: 55.8, inStock: true }
    ],
    prescriptionRequired: true,
    sideEffects: ["Stomach upset", "Bleeding", "Bruising", "Allergic reactions"],
    uses: ["Heart attack prevention", "Stroke prevention", "Blood clot prevention"]
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/healthcare', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await ServiceProvider.deleteMany({});
    await Medicine.deleteMany({});
    console.log('Cleared existing data');

    // Insert sample data
    await ServiceProvider.insertMany(sampleProviders);
    console.log(`Inserted ${sampleProviders.length} service providers`);

    await Medicine.insertMany(sampleMedicines);
    console.log(`Inserted ${sampleMedicines.length} medicines`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
