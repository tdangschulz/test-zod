// src/store/vehicle/vehicleSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IVehicle } from "../../model/vehicle";

type VehicleState = {
  saved: IVehicle | null;
};

const initialState: VehicleState = {
  saved: null,
};

const vehicleSlice = createSlice({
  name: "vehicle",
  initialState,
  reducers: {
    saveVehicleSuccess(state, action: PayloadAction<IVehicle>) {
      state.saved = action.payload;
    },
  },
});

export const {
  saveVehicleSuccess,
} = vehicleSlice.actions;

export const vehicleReducer = vehicleSlice.reducer;
