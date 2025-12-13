import type { RootState } from "../store";

export const selectSavedVehicle = (state: RootState) => state.vehicle.saved;
