import axios from "axios";
import { toast } from "react-toastify";

const AxiosConfig = async (method, url, data) => {
  try {
    const response = await axios({
      method,
      url,
      data,
    });

    return response;

  } catch (error) {
    console.error("API Error:", error);

    toast.error(
      error.response?.data?.message || "Something went wrong!"
    );

    throw error;
  }
};

export default AxiosConfig;
