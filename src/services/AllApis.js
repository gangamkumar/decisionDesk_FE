import AxiosConfig from "./AxiosConfig";
import { BASEURL } from "./BaseURL";

export const addDecision = async (reqBody) => {
  return await AxiosConfig(
    "post",
    `${BASEURL}/decisionData`,
    reqBody
  );
};

export const getAllDecisions = async () => {
  return await AxiosConfig(
    "get",
    `${BASEURL}/decisionData`
  );
};

export const getDecisionById = async (id) => {
  return await AxiosConfig(
    "get",
    `${BASEURL}/decisionData/${id}`
  );
};

export const updateDecision = async (id, reqBody) => {
  return await AxiosConfig(
    "put",
    `${BASEURL}/decisionData/${id}`,
    reqBody
  );
};

export const deleteDecision = async (id) => {
  return await AxiosConfig(
    "delete",
    `${BASEURL}/decisionData/${id}`
  );
};
