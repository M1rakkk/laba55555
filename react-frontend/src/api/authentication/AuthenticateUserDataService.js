import axios from "../customAxiosConfig/CustomAxiosConfig";

const AuthenticateUserDataService = (username, password) => {
  return axios.post("/api/v1/authenticate", { username, password });

};

export default AuthenticateUserDataService;
