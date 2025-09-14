import { Server } from "socket.io";
import { Server as HttpServer } from "http";

export default function socketSetup(server: HttpServer) {
  const io = new Server(server, {
    cors: { origin: "*" },
  });

  io.on("connection", (socket) => {
    console.log("✅ User connected:", socket.id);

    // Join a private room (usually userId)
    socket.on("join_room", (roomId: string) => {
      socket.join(roomId);
      console.log(`📌 User ${socket.id} joined room ${roomId}`);
    });

    // Handle sending message
    socket.on(
      "send_message",
      (data: { receiverId: string; text: string; senderId: string }) => {
        // emit message to specific room (receiver)
        io.to(data.receiverId).emit("receive_message", data);
      }
    );

    socket.on("disconnect", () => {
      console.log("❌ User disconnected:", socket.id);
    });
  });
}
