const express = require("express");
const mongoose = require("mongoose");
const routes = express.Router();
const Employee = require("../models/Employee");

routes.post("/register", async (req, res) => {
  const { name, department, email, mobile, password } = req.body;
  if (!name || !department || !email || !mobile || !password) {
    return res.json("All fields are required");
  }

  const emp = await new Employee({
    name: name,
    department: department,
    email: email,
    mobile: mobile,
    password: password,
  });
  emp.save();
  return res.json("Employee Registered Successfully");
});
module.exports = routes;
