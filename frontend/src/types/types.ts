export interface Message {
  id: string;        
  message: string;
}

export interface ApiResponse {
  success: boolean;
  data: Message[];
}

export interface EditMessageProps {
  id: string;
  currentMessage: string;
}