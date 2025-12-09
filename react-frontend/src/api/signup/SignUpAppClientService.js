import axios from "../customAxiosConfig/CustomAxiosConfig";

const SignUpAppClientService = (user) => {
  return axios.post("/api/v1/signup", user);

};

export default SignUpAppClientService;
