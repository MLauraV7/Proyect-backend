import ticketDAO from "../dao/ticket.dao.js";

class TicketRepository {
  createTicket(data) {
    return ticketDAO.create(data);
  }
}

export default new TicketRepository();