function calculateTotal(tickets) {
    return tickets.reduce((sum, t) => sum + t.price, 0);
}

module.exports = { calculateTotal };
