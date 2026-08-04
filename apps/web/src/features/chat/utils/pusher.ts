import PusherJs from 'pusher-js'

PusherJs.logToConsole = true

export const pusher = new PusherJs(import.meta.env.VITE_PUSHER_APP_KEY, {
    cluster: "ap1"
})