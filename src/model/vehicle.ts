// motor.types.ts
export interface Manufacturer {
  name: string;
  land: string;
}

export interface Equipment {
  id: string;
  typ: string;
  prNumber: string;
  amount: number;
}

export interface Engine {
  typ: string;
  powerKw: number;
  hubraumCcm: number;
  wltp?: number;
}


export interface IVehicle {
  type: "lkw" | "pkw" | "trailer";
  licenseplate: string;
  manufacturer: Manufacturer;
  equipments: Equipment[];
}

export interface Trailer extends IVehicle {
  type: "trailer";
  zulGesamtgewichtKg: number;
};


export interface Truck extends IVehicle {
  type: "lkw";
  ladegewicht: number;
  achsen: number;
  engine: Engine;

}

export interface Car extends IVehicle {
  type: "pkw";
  seats: number;
  engine: Engine;
}

export type Vehicle = Truck | Car | Trailer;
