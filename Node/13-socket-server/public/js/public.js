const lblTicket01 = document.querySelector('#lbl-ticket-01');
const lblDesk01 =  document.querySelector('#lbl-desk-01');

async function loadCurrentTicket() {
    const tickets = await fetch('/api/ticket/working-on')
        .then( res => res.json())
        .catch( error => console.log(error));
    console.log(tickets);
}

loadCurrentTicket();