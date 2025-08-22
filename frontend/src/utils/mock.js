import { Microscope, FlaskConical, Stethoscope, TestTube, Activity, FileText, Heart, Droplets, Zap } from "lucide-react";

export const mockData = {
  services: [
    {
      id: 1,
      title: "Analiza Biokimike",
      description: "Analizat e gjakut për vlerësimin e funksioneve të organeve dhe metabolizmit.",
      icon: <FlaskConical className="h-8 w-8 text-blue-600" />,
      details: [
        "Glukoza, kolesteroli, trigliceridet",
        "Funksioni i mëlçisë dhe veshkave", 
        "Proteina totale dhe elektrolitet",
        "Enzima dhe hormonet"
      ]
    },
    {
      id: 2,
      title: "Analiza Hematologjike",
      description: "Vlerësimi i plotë i gjakut për diagnozimin e sëmundjeve të gjakut.",
      icon: <Droplets className="h-8 w-8 text-blue-600" />,
      details: [
        "Hemogrami i plotë (CBC)",
        "Sedimentacioni i gjakut (ESR)",
        "Retikulocitet dhe trombocitet",
        "Morfologjia e qelizave të gjakut"
      ]
    },
    {
      id: 3,
      title: "Analiza Mikrobiologjike", 
      description: "Identifikimi i baktereve, viruseve dhe parazitëve për diagnozën e infeksioneve.",
      icon: <Microscope className="h-8 w-8 text-blue-600" />,
      details: [
        "Kultura bakteriale dhe antibiograma",
        "Analiza e urinës për infeksione",
        "Kultura e gojës dhe faringut",
        "Ekzaminimi parazitologjik"
      ]
    },
    {
      id: 4,
      title: "Tumor Markerët",
      description: "Testimi i markerëve specifikë për zbulimin e hershëm të tumoreve.",
      icon: <Activity className="h-8 w-8 text-blue-600" />,
      details: [
        "PSA për kancerin e prostatës",
        "CA 125, CA 19-9, CA 15-3",
        "AFP dhe CEA markerët",
        "HCG dhe markerët e tjera"
      ]
    },
    {
      id: 5,
      title: "Hemostaza",
      description: "Vlerësimi i koagulimit të gjakut dhe funksionit hemostatik.",
      icon: <Heart className="h-8 w-8 text-blue-600" />,
      details: [
        "PT/PTT dhe INR",
        "Fibrinogeni dhe D-Dimer",
        "Faktori von Willebrand",
        "Agregacioni i trombociteve"
      ]
    },
    {
      id: 6,
      title: "Analiza të Tjera",
      description: "Spektër i gjerë testesh të specializuara për nevojat e ndryshme.",
      icon: <FileText className="h-8 w-8 text-blue-600" />,
      details: [
        "Analiaza hormonale",
        "Teste alergike dhe imunologjike",
        "Analiza toksikologjike",
        "Teste të metabolizmit"
      ]
    }
  ],
  
  labPhotos: [
    {
      url: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69",
      alt: "Punonjës laboratori duke punuar me pipeta dhe tuba testesh",
      title: "Analiza të Sakta",
      description: "Personeli ynë i specializuar kryen analiza me saktësi të lartë"
    },
    {
      url: "https://images.unsplash.com/photo-1579165466949-3180a3d056d5",
      alt: "Teknik laboratori me pajisje mbrojtëse",
      title: "Siguria e Punës",
      description: "Standarde të larta të sigurisë dhe higjienës në të gjitha proceset"
    },
    {
      url: "https://images.unsplash.com/photo-1602052577122-f73b9710adba",
      alt: "Ambiente moderne laboratori me pajisje të avancuara",
      title: "Teknologji Moderne",
      description: "Pajisje të avancuara për rezultate të besueshme"
    },
    {
      url: "https://images.unsplash.com/photo-1727091506038-5451111dc2fb",
      alt: "Specialistë duke punuar me mikroskop",
      title: "Ekspertizë Profesionale",
      description: "Mjekë dhe teknikë të specializuar me përvojë të gjatë"
    },
    {
      url: "https://images.unsplash.com/photo-1526930382372-67bf22c0fce2",
      alt: "Mikroskop profesional në laborator",
      title: "Pajisje të Specializuara",
      description: "Instrumenta diagnostikë të teknologjisë më të re"
    }
  ],
  
  companyInfo: {
    name: "Alfa Lab",
    address: "Rruga Motrat Qiriazi, Prishtinë, Kosovë",
    phone: "045 550 391",
    email: "leutrimhaziri91@gmail.com",
    workingHours: {
      weekdays: "07:00 - 19:00",
      saturday: "08:00 - 14:00",
      sunday: "Mbyllur"
    }
  },
  
  contactForm: {
    fields: ["name", "email", "phone", "message"],
    required: ["name", "email"]
  }
};