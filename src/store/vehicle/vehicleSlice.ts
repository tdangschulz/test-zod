import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Vehicle } from "../../schemas/vehicleUnion.schema";

type VehicleState = {
    draft: Vehicle | null;
    saved: Vehicle | null;
};

const initialState: VehicleState = {
    draft: {
        type: "lkw",
        motor: "",
        kennzeichen: "",
        ladegewicht: 5000,
        achsen: 2
    } as any,
    saved: null
};

const vehicleSlice = createSlice({
    name: "vehicle",
    initialState,
    reducers: {
        setVehicleDraft (state, action: PayloadAction<Vehicle>) {
            state.draft = action.payload;
        },
        clearVehicleDraft (state) {
            state.draft = null;
        },
        saveVehicleSuccess (state, action: PayloadAction<Vehicle>) {
            state.saved = action.payload;
        }
    }
});

export const { setVehicleDraft, clearVehicleDraft, saveVehicleSuccess } =
    vehicleSlice.actions;

export const vehicleReducer = vehicleSlice.reducer;
