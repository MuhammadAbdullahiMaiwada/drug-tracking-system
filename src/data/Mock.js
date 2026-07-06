export const MOCK_DRUGS = [
    {
        id: 1, name: "Amoxicillin", quantity: 500, balance: 320, cost: 1200, manufacturer: "GlaxoSmithKline", datePurchase: "2024-10-01",
        manufacturerDate: "2024-01-01", expiryDate: "2026-01-01"
    },
    {
        id: 2, name: "Paracetamol", quantity: 1000, balance: 850, cost: 500, manufacturer: "Emzor Pharma", datePurchase: "2024-11-15",
        manufacturerDate: "2024-03-01", expiryDate: "2025-06-01"
    },
    {
        id: 3, name: "Metronidazole", quantity: 300, balance: 120, cost: 900, manufacturer: "May & Baker", datePurchase: "2024-09-20",
        manufacturerDate: "2023-12-01", expiryDate: "2025-12-01"
    },
    {
        id: 4, name: "Ciprofloxacin", quantity: 200, balance: 90, cost: 1800, manufacturer: "Fidson Healthcare", datePurchase: "2025-01-05",
        manufacturerDate: "2024-06-01", expiryDate: "2027-06-01"
    },
    {
        id: 5, name: "Ibuprofen", quantity: 600, balance: 430, cost: 700, manufacturer: "Neimeth Pharma", datePurchase: "2025-02-10",
        manufacturerDate: "2024-08-01", expiryDate: "2025-04-01"
    },
];

export const MOCK_PATIENTS = [
    {
        id: 1, name: "Chukwuemeka Obi", category: "Inpatient", sex: "Male", age: 34, ward: "Ward A", dateAdmission: "2025-04-01",
        prescription: "Amoxicillin 500mg"
    },
    {
        id: 2, name: "Ngozi Adeyemi", category: "Outpatient", sex: "Female", age: 28, ward: "OPD", dateAdmission: "2025-04-10",
        prescription: "Paracetamol 1g"
    },
    {
        id: 3, name: "Babatunde Lawal", category: "Inpatient", sex: "Male", age: 52, ward: "Ward B", dateAdmission: "2025-03-28",
        prescription: "Metronidazole 400mg"
    },
];

export const MOCK_PROCUREMENTS = [
    {
        id: 1, drugName: "Amoxicillin", quantity: 500, price: 1200, delivery: "GlaxoSmithKline Depot", supplier: "MedSupply Ltd",
        purchaseOrder: "PO-2024-001", dateProduction: "2024-01-01", expiryDate: "2026-01-01", voucher: "RV-001"
    },
    {
        id: 2, drugName: "Paracetamol", quantity: 1000, price: 500, delivery: "Emzor Warehouse", supplier: "PharmaCo", purchaseOrder:
            "PO-2024-002", dateProduction: "2024-03-01", expiryDate: "2025-06-01", voucher: "RV-002"
    },
];

export const MOCK_DISTRIBUTIONS = [
    {
        id: 1, drugName: "Amoxicillin", quantityIssued: 50, quantityReturned: 5, sourceUnit: "Ward A", dateIssued: "2025-04-15",
        timeIssued: "09:30"
    },
    {
        id: 2, drugName: "Paracetamol", quantityIssued: 100, quantityReturned: 10, sourceUnit: "OPD", dateIssued: "2025-04-16",
        timeIssued: "14:00"
    },
];