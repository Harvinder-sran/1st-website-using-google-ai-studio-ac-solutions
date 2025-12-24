
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  serviceType: string;
  message: string;
}

export interface ServiceRequest {
  id: number;
  created_at: string;
  customer_name: string;
  customer_phone: string;
  service_type: string;
  brief_message?: string;
  status: 'new' | 'pending' | 'completed' | 'declined' | 'deleted';
}
