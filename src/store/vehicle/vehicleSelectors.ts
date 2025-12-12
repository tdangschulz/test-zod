import type { RootState } from "../store";

export const selectVehicleDraft = (state: RootState) => state.vehicle.draft;
export const selectSavedVehicle = (state: RootState) => state.vehicle.saved;
