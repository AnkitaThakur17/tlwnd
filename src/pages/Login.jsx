import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import "react-datepicker/dist/react-datepicker.css";

import { DatePicker, Space, TimePicker } from "antd";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import Modal from "../components/Modal";

dayjs.extend(customParseFormat);

const Login = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // DatePicker change
  const onChangeDate = (date, dateString) => {
    console.log("Selected Date:", date, dateString);
    setSelectedDate(dateString);
  };

  // TimePicker change
  const onChangeTime = (time, timeString) => {
    console.log("Selected Time:", time, timeString);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleConfirm = () => {
    setShowModal(false);
    console.log("User confirmed login!");
  };

  const handleCancel = () => {
    setShowModal(false);
    console.log("User cancelled login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-white to-blue-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md border border-gray-200">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Welcome
        </h2>

        {/* Login Form */}
        <form className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-pink-400 outline-none"
              required
            />
          </div>

          {/* Ant Design DatePickers */}
          <Space direction="vertical" className="w-full">
            <DatePicker onChange={onChangeDate} className="w-full" />
            <DatePicker
              onChange={onChangeDate}
              picker="week"
              className="w-full"
            />
            <DatePicker
              onChange={onChangeDate}
              picker="month"
              className="w-full"
            />
            <DatePicker
              onChange={onChangeDate}
              picker="quarter"
              className="w-full"
            />
            <DatePicker
              onChange={onChangeDate}
              picker="year"
              className="w-full"
            />
          </Space>

          {/* Ant Design TimePicker */}
          <div className="w-full mt-4">
            <TimePicker
              onChange={onChangeTime}
              defaultOpenValue={dayjs("00:00:00", "HH:mm:ss")}
              className="w-full"
            />
          </div>

          {/* Login with Google */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2 border rounded-lg py-2 hover:bg-gray-50 transition"
          >
            <FcGoogle className="text-2xl" />
            <span className="font-medium text-gray-700">Login with Google</span>
          </button>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-pink-400 text-white font-semibold py-2 rounded-lg hover:bg-pink-500 transition"
            onClick={handleLogin}
          >
            Login
          </button>
        </form>

        {/* Modal */}
        <Modal
          isOpen={showModal}
          onClose={handleCancel}
          onConfirm={handleConfirm}
          message="Is the info correct?"
        />

        {/* Footer Text */}
        <p className="text-center text-gray-600 text-sm mt-5">
          Not registered?{" "}
          <a href="#" className="text-pink-500 font-medium hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
