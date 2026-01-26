import axios from "axios";
import { getAuthHeader } from "./../services/AuthService";

const BASE_URL = "http://localhost:8080/api/v1";

export const getDoctors = () => axios.get(`${BASE_URL}/doctor/alldoctors`,{
  headers: getAuthHeader()
});
export const getDoctorById = (id) =>
  axios.get(`${BASE_URL}/doctor/getdoctor/${id}`,{
    headers:getAuthHeader()
  });
export const getAppointments = () =>
  axios.get(`${BASE_URL}/appointment/appointmentlist`, {
    headers: getAuthHeader()
  });
export const createPatient = (patient) =>
  axios.post(`${BASE_URL}/patient/createpatient`,patient,{
    headers: getAuthHeader()
  });
export const verifyPatient = (id, code) =>
  axios.post(`${BASE_URL}/patient/verify/${id}/${code}`,{
    headers:getAuthHeader()
  });
export const createAppointment = (appointment) =>
  axios.post(`${BASE_URL}/appointment/createappointment`,appointment,{
    headers:getAuthHeader()
  });
