import apiClient from "./apiClient";
import { TICKET_ENDPOINTS } from "../constants/apiEndpoints";

export const ticketService = {
  // Get all tickets (customer sees their own, staff/admin sees all)
  getAllTickets: async (params) => {
    const response = await apiClient.get(TICKET_ENDPOINTS.LIST, { params });
    return response.data;
  },

  // Get my tickets (customer)
  getMyTickets: async (params) => {
    const response = await apiClient.get(TICKET_ENDPOINTS.MY_TICKETS, {
      params,
    });
    return response.data;
  },

  // Get ticket by ID
  getTicketById: async (id) => {
    const response = await apiClient.get(TICKET_ENDPOINTS.GET_BY_ID(id));
    return response.data;
  },

  // Create ticket
  createTicket: async (ticketData) => {
    const response = await apiClient.post(TICKET_ENDPOINTS.CREATE, ticketData);
    return response.data;
  },

  // Update ticket (staff/admin)
  updateTicket: async (id, ticketData) => {
    const response = await apiClient.put(
      TICKET_ENDPOINTS.UPDATE(id),
      ticketData,
    );
    return response.data;
  },

  // Update ticket status (staff/admin)
  updateTicketStatus: async (id, status) => {
    const response = await apiClient.put(TICKET_ENDPOINTS.UPDATE_STATUS(id), {
      status,
    });
    return response.data;
  },

  // Add message to ticket
  addMessage: async (id, message) => {
    const response = await apiClient.post(TICKET_ENDPOINTS.ADD_MESSAGE(id), {
      message,
    });
    return response.data;
  },
};
