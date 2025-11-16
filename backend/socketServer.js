import {Server as SocketIOServer} from "socket.io"
import http from 'http'

export const initSocketServer = (server)=>{
    const io=new SocketIOServer(server);

    io.on("connection",(socket)=>{
        console.log("A user connected");

        //losten for notification event from frontend
    socket.on("notification",(data)=>{
        //broadcast this notification to all connected clients(admin dashboard) from the socket
        io.emit("newNotification",data);
    })

    socket.on("disconnect",()=>{
        console.log("A user disconnected");
    })
    })

    
}