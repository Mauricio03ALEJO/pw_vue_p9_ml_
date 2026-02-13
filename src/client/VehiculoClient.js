import axios from "axios";
const baseURL = "http://localhost:8082/vehiculos";

const consultarVehiculos = async () => {
    const token = localStorage.getItem("token");
    const data = await axios.get(baseURL, {headers: {Authorization: `Bearer ${token}`}});
    return data.data;
}

const guardarVehiculo = async (vehiculo) => {
    const token = localStorage.getItem("token");
    const data = await axios.post(baseURL, vehiculo, {headers: {Authorization: `Bearer ${token}`}});
    return data.data;
}

const eliminarVehiculo = async (id) => {
    const token = localStorage.getItem("token");
    const data = await axios.delete(`${baseURL}/${id}`, {headers: {Authorization: `Bearer ${token}`}});
    return data.data;
}

const consultarVehiculoFacade = async () => {
    return await consultarVehiculos();
}

const guardarVehiculoFacade = async (vehiculo) => {
    return await guardarVehiculo(vehiculo);
}       

const eliminarVehiculoFacade = async (id) => {
    return await eliminarVehiculo(id);
}   