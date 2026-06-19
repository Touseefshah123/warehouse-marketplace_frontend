"use client";
import { createContext, useContext, useEffect, useRef } from "react";
import { useAuth } from "@clerk/nextjs";
import { getSocket, disconnectSocket } from "@/lib/socket";
import { useAppDispatch } from "@/redux/hooks";
import { Socket } from "socket.io-client";
import { useQueryClient } from "@tanstack/react-query";

const SocketContext = createContext<Socket | null>(null);
export function SocketProvider({ children }: { children: React.ReactNode }) {
  const { userId, isSignedIn } = useAuth();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!userId || !isSignedIn) return;

    const socket = getSocket();
    socketRef.current = socket;
    socket.connect();
    socket.on("connect", () => {
      socket.emit("join_booking_notify", userId);
    });
    socket.on("new_booking_request", () => {
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    });
    return () => {
      socket.off("connect");
      socket.off("new_booking_request");
      disconnectSocket();
      socketRef.current = null;
    };
  }, [dispatch, userId, isSignedIn, queryClient]);
  return (
    <SocketContext.Provider value={socketRef.current}>
      {children}
    </SocketContext.Provider>
  );
}
export const useSocket = () => useContext(SocketContext);
