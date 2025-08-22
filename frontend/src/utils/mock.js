import { Microscope, FlaskConical, Stethoscope } from "lucide-react";

export const mockData = {
  services: [
    {
      id: 1,
      title: "Analiza Biokimike",
      description: "Analizat e gjakut, urinës dhe lëngjeve të tjera trupoere për diagnozën e sëmundjeve metabolike dhe funksioneve të organeve.",
      price: "15-50",
      icon: <FlaskConical className="h-8 w-8 text-blue-600" />
    },
    {
      id: 2,
      title: "Analiza Mikrobiologjike",
      description: "Identifikimi i baktereve, viruseve dhe parazitëve për diagnozën dhe trajtimin e infeksioneve.",
      price: "20-40",
      icon: <Microscope className="h-8 w-8 text-blue-600" />
    },
    {
      id: 3,
      title: "Konsulta Mjekësore",
      description: "Konsulta me mjekë specialistë për interpretimin e rezultateve dhe planifikimin e trajtimit.",
      price: "30",
      icon: <Stethoscope className="h-8 w-8 text-blue-600" />
    }
  ],
  
  companyInfo: {
    name: "Alfa Lab",
    address: "Rruga Dëshmorët e Kombit, Nr. 15, Prishtinë, Kosovë",
    phone: "+383 38 123 456",
    email: "info@alfalab.com",
    workingHours: {
      weekdays: "07:00 - 15:00",
      saturday: "08:00 - 12:00",
      sunday: "Mbyllur"
    }
  },
  
  contactForm: {
    fields: ["name", "email", "phone", "message"],
    required: ["name", "email"]
  }
};