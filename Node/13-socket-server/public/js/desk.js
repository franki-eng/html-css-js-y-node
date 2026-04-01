const lblPending = document.querySelector('#lbl-pending');
const deskHeader = document.querySelector('h1');
const noMoreAlert = document.querySelector('.alert');
const lblCurrentTicket = document.querySelector('small');

const btnDraw = document.querySelector('#btn-draw');
const btnDone = document.querySelector('#btn-done');

const searchParams = new URLSearchParams( window.location.search );

if ( !searchParams.has('escritorio') ) {
    window.location = 'index.html';
    throw new Error('Escritorio es requerido');
}

const deskNumber = searchParams.get('escritorio');
let workingTicket = null;
deskHeader.innerText = deskNumber;

function checkTicketCount( initialCount = 0 ) {
    if ( initialCount === 0 ){
        noMoreAlert.classList.remove('d-none');
    } else {
        noMoreAlert.classList.add('d-none');
    }

    lblPending.innerHTML = initialCount;
}

async function loadInitialCount() {
    const pending = await fetch('/api/ticket/pending')
       .then( res => res.json() )
    checkTicketCount(pending.length);
}

async function getTicket() {
    await finishTicket();
    const { status, ticket, message } = await fetch(`/api/ticket/draw/${deskNumber}`)
        .then( res => res.json() );

    if ( status === 'error' ) {
        lblCurrentTicket.innerHTML = message;
        return;
    }

    workingTicket = ticket;
    lblCurrentTicket.innerText = ticket.number;

}

async function finishTicket() {
    if(!workingTicket) return;

    const {status, message } = await fetch(`/api/ticket/done/${workingTicket.id}`, {
        method: 'PUT'
    }). then( resp => resp.json());

    if(status === 'ok' ) {
        workingTicket = null;
        lblCurrentTicket.innerText = 'nadie';
    }

}

function connectToWebSockets() {

    const socket = new WebSocket( 'ws://localhost:3000/ws' );
  
    socket.onmessage = ( event ) => {
      const { payload, type } = JSON.parse(event.data);
      if( type !== 'on-ticket-count-changed' ) return;

      lblPending.innerHTML = payload;
    };
  
    socket.onclose = ( event ) => {
      console.log( 'Connection closed' );
      setTimeout( () => {
        console.log( 'retrying to connect' );
        connectToWebSockets();
      }, 1500 );
  
    };
  
    socket.onopen = ( event ) => {
      console.log( 'Connected' );
    };
  
}
 
btnDraw.addEventListener('click', getTicket);
btnDone.addEventListener('click', finishTicket);

connectToWebSockets();
loadInitialCount();