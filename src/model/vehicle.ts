// motor.types.ts
export interface MotorHersteller {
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
  manufacturer: MotorHersteller;
  sensoren: MotorSensor[];
}

// vehicle.types.ts

export interface IVehicle {
  type: "lkw" | "pkw";
  licenseplate: string;
  engine: Engine;
}

export interface Truck extends IVehicle {
  type: "lkw";
  ladegewicht: number;
  achsen: number;
}

export interface Car extends IVehicle {
  type: "pkw";
  sitzplaetze: number;
}

export type Vehicle = Truck | Car;
