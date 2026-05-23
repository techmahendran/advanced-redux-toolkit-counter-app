import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    // Increment by 1
    increment: (state) => {
      state.value += 1;
    },

    // Decrement by 1
    decrement: (state) => {
      state.value -= 1;
    },

    // Reset to 0
    reset: (state) => {
      state.value = 0;
    },

    // Increment by custom amount
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },

    // Decrement by custom amount
    decrementByAmount: (state, action: PayloadAction<number>) => {
      state.value -= action.payload;
    },

    // Multiply value
    multiply: (state, action: PayloadAction<number>) => {
      state.value *= action.payload;
    },

    // Divide value
    divide: (state, action: PayloadAction<number>) => {
      if (action.payload !== 0) {
        state.value /= action.payload;
      }
    },

    // Set exact value
    setValue: (state, action: PayloadAction<number>) => {
      state.value = action.payload;
    },

    // Increase only if value is even
    incrementIfEven: (state) => {
      if (state.value % 2 === 0) {
        state.value += 1;
      }
    },

    // Increase only if value is odd
    incrementIfOdd: (state) => {
      if (state.value % 2 !== 0) {
        state.value += 1;
      }
    },

    // Double the value
    double: (state) => {
      state.value *= 2;
    },

    // Half the value
    half: (state) => {
      state.value /= 2;
    },
  },
});

export const {
  increment,
  decrement,
  reset,
  incrementByAmount,
  decrementByAmount,
  multiply,
  divide,
  setValue,
  incrementIfEven,
  incrementIfOdd,
  double,
  half,
} = counterSlice.actions;

export default counterSlice.reducer;
