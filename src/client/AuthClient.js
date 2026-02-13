import axios from 'axios';

export const obtenerToken = async (usuario, password) => {
    const response = await axios.get(`http://localhost:8082/auth/token?usuario=${usuario}&password=${password}`)
    return response.data;
}

export const obtenerTokenFacade = async (usuario, password) => {
    return await obtenerToken(usuario, password);
}