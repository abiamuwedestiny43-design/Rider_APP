const BACKEND_URL = 'http://localhost:3000'; // Update with real server IP

export type SocketEvent = 'driver_approaching' | 'driver_arrived' | 'trip_started' | 'trip_finished' | 'chat_message' | 'incoming_ride' | 'driver_moved';

class SimpleEventEmitter {
  private listeners: Record<string, Array<(data: any) => void>> = {};

  on(event: string, callback: (data: any) => void) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  emit(event: string, data: any) {
    const handlers = this.listeners[event];
    if (!handlers) return;
    handlers.forEach((handler) => handler(data));
  }

  removeAllListeners(event?: string) {
    if (event) {
      delete this.listeners[event];
      return;
    }
    this.listeners = {};
  }
}

export type ChatMessage = {
  id: string;
  sender: 'rider' | 'driver';
  text: string;
  timestamp: number;
};

class SocketService {
  private emitter = new SimpleEventEmitter();

  /**
   * Simulates a WebSocket connection to the TrustDrive Microservices hub.
   */
  connect() {
    console.log("WebSocket: Connecting to Real-time Hub...");
    // In a real app: this.socket = io(BACKEND_URL);
  }

  /**
   * Listen for real-time events from the matching/tracking microservices.
   */
  on(event: SocketEvent, callback: (data: any) => void) {
    this.emitter.on(event, callback);
  }

  /**
   * Sends a real-time message to the driver captain.
   */
  sendMessage(message: string) {
    console.log("WebSocket [SEND]: chat_message", message);

    // Simulate Driver response after 2 seconds
    setTimeout(() => {
      this.simulateIncomingEvent('chat_message', {
        id: Date.now().toString(),
        sender: 'driver',
        text: "I'm on my way! Please wait at the entrance.",
        timestamp: Date.now()
      });
    }, 2000);
  }

  /**
   * Simulates the captain entering the OTP and starting the trip.
   */
  verifyOTP(otp: string) {
    console.log(`WebSocket [SEND]: verify_otp ${otp}`);

    setTimeout(() => {
      this.simulateIncomingEvent('trip_started', {
        timestamp: Date.now(),
        status: 'ontrip'
      });

      // Automatically finish trip after 10 seconds for demo purposes
      setTimeout(() => {
        this.simulateIncomingEvent('trip_finished', {
          timestamp: Date.now(),
          status: 'finished'
        });
      }, 10000);
    }, 1500);
  }

  /**
   * Internal simulator to trigger events (representing backend pushes)
   */
  simulateIncomingEvent(event: SocketEvent, data: any) {
    console.log(`WebSocket [INCOMING]: ${event}`, data);
    this.emitter.emit(event, data);
  }

  disconnect() {
    this.emitter.removeAllListeners();
    console.log("WebSocket: Disconnected.");
  }
}

export const socketService = new SocketService();
