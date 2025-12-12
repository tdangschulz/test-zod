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

export interface Motor {
  typ: string;
  leistungKw: number;
  hubraumCcm: number;
  hersteller: MotorHersteller;
  sensoren: MotorSensor[];
}

// vehicle.types.ts

export interface BaseVehicle {
  type: "lkw" | "pkw";
  kennzeichen: string;
  motor: Motor;
}

export interface LkwVehicle extends BaseVehicle {
  type: "lkw";
  ladegewicht: number;
  achsen: number;
}

export interface PkwVehicle extends BaseVehicle {
  type: "pkw";
  sitzplaetze: number;
}

export type Vehicle = LkwVehicle | PkwVehicle;
