// src/store/vehicle/vehicleSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IVehicle } from "../../model/vehicle";

type VehicleState = {
  draft: IVehicle | null;
  saved: IVehicle | null;
};

const initialState: VehicleState = {
  draft: null,
  saved: null,
};

const vehicleSlice = createSlice({
  name: "vehicle",
  initialState,
  reducers: {
    setVehicleDraft(state, action: PayloadAction<IVehicle>) {
      state.draft = action.payload;
    },
    clearVehicleDraft(state) {
      state.draft = null;
    },
    saveVehicleSuccess(state, action: PayloadAction<IVehicle>) {
      state.saved = action.payload;
    },
  },
});

export const {
  setVehicleDraft,
  clearVehicleDraft,
  saveVehicleSuccess,
} = vehicleSlice.actions;

export const vehicleReducer = vehicleSlice.reducer;
