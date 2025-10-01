export interface Medicine {
    id: number;
    tkSzam: string;
    name: string;
    packaging: string;
    packagingDetails: string;
    inn: string;
    atcCodes: string;
    distributor: string;
    dispensingStatus: string;
    dispensingStatusGroup: string;
    safetyFeatures: boolean;
    tkDate: string;
    referenceSample: boolean;
    appearanceDefect: boolean;
    affectedBy: boolean;
}