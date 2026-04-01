const currentTicketLbl = document.querySelector('span');
const createTicketButton = document.querySelector('button');

async function getLastTicket() {
    const lastTicket = await fetch('api/ticket/last')
        .then( resp => resp.json());

    currentTicketLbl.innerHTML = lastTicket;
}

async function createTicker() {
    const newTicket = await fetch('/api/ticket', {
        method: 'POST'
    }).then( res => res.json() );
    console.log(newTicket);

    currentTicketLbl.innerText = newTicket.number;
}

createTicketButton.addEventListener('click', createTicker)

getLastTicket();

