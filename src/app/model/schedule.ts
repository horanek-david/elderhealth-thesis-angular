export interface Days {
    monday: boolean,
    tuesday: boolean,
    wednesday: boolean,
    thursday: boolean,
    friday: boolean,
    saturday: boolean,
    sunday: boolean
}

export interface Times {
    hour: number,
    minute: number
}

export interface Schedule {
    id?: number,
    medicineName?: string,
    medicineId: number,
    fromDate: Date,
    toDate: Date,
    amount: number,
    days: Days,
    times: Times[],
    colour?: string
}