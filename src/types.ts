export interface Message {
  role: "user" | "model";
  text: string;
  isSimulated?: boolean;
  timestamp: Date;
}

export interface PairingResponse {
  pairingCode: string;
  status: string;
  message: string;
  instructions: string[];
}

export interface ConfigSettings {
  botName: string;
  ownerName: string;
  ownerNumber: string;
  prefix: string;
  autoRead: boolean;
  alwaysOnline: boolean;
  publicMode: boolean;
  antiDelete: boolean;
  welcomeMessage: boolean;
}

export interface BotCommand {
  trigger: string;
  category: "general" | "group" | "ai" | "downloader" | "utility";
  description: string;
  usage: string;
}
