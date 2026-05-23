// Counter.tsx

import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
  decrementByAmount,
  double,
  half,
  reset,
  setValue,
} from "../features/counter/counterSlice";

import type { RootState } from "../store/store";
import { useState } from "react";

const Counter = () => {
  const count = useSelector((state: RootState) => state.counter.value);

  const dispatch = useDispatch();

  const [amount, setAmount] = useState<string>("");

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4 py-8 overflow-y-auto pb-20 md:pb-0">
      <div className="bg-white shadow-xl rounded-2xl p-5 sm:p-8 w-full max-w-md my-auto">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
          Redux Counter App
        </h1>

        {/* Counter Display */}
        <div className="bg-blue-100 rounded-xl py-5 sm:py-6 mb-6">
          <h2 className="text-center text-4xl sm:text-5xl font-bold text-blue-600">
            {count}
          </h2>
        </div>

        {/* Increase / Decrease */}
        <div className="grid grid-cols-2 gap-4 mb-5">
          <button
            onClick={() => dispatch(decrement())}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl transition"
          >
            Decrease
          </button>

          <button
            onClick={() => dispatch(increment())}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition"
          >
            Increase
          </button>
        </div>

        {/* Input */}
        <div className="mb-5">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter value"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Add / Subtract */}
        <div className="grid grid-cols-2 gap-4 mb-5">
          <button
            onClick={() => dispatch(incrementByAmount(Number(amount)))}
            className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-semibold transition"
          >
            Add Amount
          </button>

          <button
            onClick={() => dispatch(decrementByAmount(Number(amount)))}
            className="bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-xl font-semibold transition"
          >
            Subtract Amount
          </button>
        </div>

        {/* Double / Half */}
        <div className="grid grid-cols-2 gap-4 mb-5">
          <button
            onClick={() => dispatch(double())}
            className="bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-xl font-semibold transition"
          >
            Double
          </button>

          <button
            onClick={() => dispatch(half())}
            className="bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl font-semibold transition"
          >
            Half
          </button>
        </div>

        {/* Set Value */}
        <button
          onClick={() => dispatch(setValue(Number(amount)))}
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl font-semibold transition mb-5"
        >
          Set Exact Value
        </button>

        {/* Reset */}
        <button
          onClick={() => dispatch(reset())}
          className="w-full bg-gray-800 hover:bg-black text-white py-3 rounded-xl font-semibold transition"
        >
          Reset Counter
        </button>
      </div>
    </div>
  );
};

export default Counter;
