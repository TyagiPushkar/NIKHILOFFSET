import apiClient, { SRC_BASE_URL } from "../apiClient";

export const PARTICIPANT_BASE_URL = `${SRC_BASE_URL}/participant`;

export const participantApi = {
  addParticipant: (payload) => apiClient.post("/participant/add_participant.php", payload),
};

export default participantApi;
