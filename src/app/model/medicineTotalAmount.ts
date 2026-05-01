export interface MedicineTotalAmount {
    usableStock: number,
    batchId: number,
    umId: number,
    expiringDate: Date,
    consumed: number,
    added: number
}

export interface UserMedicineInStock {
    id: number,
    amount: number,
    inStockDate: Date,
    umId: number,
    batchId: number
}