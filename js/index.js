const eventCard = document.querySelector('[data-countdown="event"]');
const sessionCard = document.querySelector('[data-countdown="session"]');
const favouriteCard = document.querySelector('[data-countdown="favourite"]');
let events = [];

function nextSession(now) {
    let nextSession = null;

    for (const event of events) {
        for (const session of event.sessions) {
            const startTime = Date.parse(session.start);

            if (startTime <= now) continue;

            if (!nextSession || startTime < nextSession.time) {
                nextSession = { event, label: session.label, time: startTime }
            }
        }
    }
    return nextSession;
}

function getNextEvent(now) {

}
