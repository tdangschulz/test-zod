// motor.types.ts
export interface Manufacturer {
  name: string;
  land: string;
}

export interface MotorSensor {
  id: string;
  typ: string;
  einheit: string;
  min: number;
  max: number;
}

export interface Engine {
  typ: string;
  powerKw: number;
  hubraumCcm: number;
  sensoren: MotorSensor[];
}


export interface IVehicle {
  type: "lkw" | "pkw" | "trailer";
  licenseplate: string;
  manufacturer: Manufacturer;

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
