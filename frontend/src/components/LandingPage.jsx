import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { Phone, Mail, MapPin, Microscope, FlaskConical, Stethoscope, ChevronDown, Menu, X, TestTube, Activity, FileText, Heart } from "lucide-react";
import { mockData } from "../utils/mock";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const LandingPage = () => {
  const [showContactForm, setShowContactForm] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      const response = await axios.post(`${API}/contact/submit`, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null,
        message: formData.message || null
      });

      if (response.data.success) {
        setSubmitMessage(response.data.message);
        setFormData({ name: "", email: "", phone: "", message: "" });
        
        // Auto-hide form after 3 seconds
        setTimeout(() => {
          setShowContactForm(false);
          setSubmitMessage("");
        }, 3000);
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      setSubmitMessage("Ka ndodhur një gabim. Ju lutem provoni përsëri.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToContact = () => {
    setShowContactForm(true);
    setTimeout(() => {
      document.getElementById('contact-form')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
      });
    }, 100);
  };

  const services = mockData.services;
  const companyInfo = mockData.companyInfo;
  const labPhotos = mockData.labPhotos;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-blue-100 sticky top-0 z-50 transition-all duration-300 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-gray-900 rounded-lg p-2">
              <img 
                src="https://customer-assets.emergentagent.com/job_alfa-medical/artifacts/zakgyqpg_logo1.png" 
                alt="Alfa Lab Logo"
                className="h-8 w-auto"
              />
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#hero" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">Ballina</a>
            <a href="#gallery" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">Galeria</a>
            <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">Shërbimet</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">Kontakti</a>
            <Button onClick={scrollToContact} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
              Kontakto
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-blue-100 py-4 animate-in slide-in-from-top duration-200">
            <nav className="container mx-auto px-4 flex flex-col space-y-4">
              <a href="#hero" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium py-2">Ballina</a>
              <a href="#gallery" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium py-2">Galeria</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium py-2">Shërbimet</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium py-2">Kontakti</a>
              <Button onClick={scrollToContact} className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2.5 rounded-lg transition-all duration-300">
                Kontakto
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="hero" className="py-20 md:py-32 px-4 relative overflow-hidden">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
              Mirë se vini te{" "}
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Alfa Lab
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Laboratori mjekësor më modern në Prishtinë që ofron analiza të sakta dhe të besueshme 
              me teknologji të avancuar dhe personel të specializuar për shëndetin tuaj
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={scrollToContact}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Kontakto Tani
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-blue-300 text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg rounded-xl transition-all duration-300"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Shiko Shërbimet
              </Button>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200/30 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-blue-300/20 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-20 w-24 h-24 bg-blue-100/40 rounded-full animate-pulse delay-2000"></div>
        </div>
      </section>

      {/* Laboratory Photos Gallery */}
      <section id="gallery" className="py-20 px-4 bg-white/70 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Laboratori Ynë
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Eksploroni ambientet tona moderne dhe pajisjet e avancuara që garantojnë analiza të sakta
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Carousel className="w-full">
              <CarouselContent>
                {labPhotos.map((photo, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                    <div className="p-2">
                      <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-500">
                        <div className="relative overflow-hidden">
                          <img 
                            src={photo.url} 
                            alt={photo.alt}
                            className="w-full h-64 md:h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <h3 className="font-semibold text-lg mb-1">{photo.title}</h3>
                            <p className="text-sm text-white/90">{photo.description}</p>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4 bg-white/90 hover:bg-white border-blue-200" />
              <CarouselNext className="right-4 bg-white/90 hover:bg-white border-blue-200" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-gradient-to-br from-blue-50/50 to-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Shërbimet Tona
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Ofrojmë një gamë të gjerë analizash laboratorike me teknologji moderne dhe personel të specializuar
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 bg-white/90 backdrop-blur-sm border-blue-100 hover:border-blue-300"
              >
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-center leading-relaxed mb-4">
                    {service.description}
                  </CardDescription>
                  {service.details && (
                    <div className="space-y-2">
                      {service.details.map((detail, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mr-3 flex-shrink-0"></div>
                          {detail}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      {showContactForm && (
        <section id="contact-form" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-white">
          <div className="container mx-auto max-w-2xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Na Kontaktoni
              </h2>
              <p className="text-gray-600 text-lg">
                Plotësoni formularin dhe ne do t'ju kontaktojmë sa më shpejt të jetë e mundur
              </p>
            </div>

            <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-blue-100">
              <CardContent className="p-8">
                {submitMessage && (
                  <div className={`p-4 rounded-lg mb-6 ${submitMessage.includes("sukses") ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                    {submitMessage}
                  </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium text-gray-700">Emri i plotë *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        disabled={isSubmitting}
                        className="border-blue-200 focus:border-blue-400 focus:ring-blue-400"
                        placeholder="Shkruani emrin tuaj"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Numri i telefonit</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        disabled={isSubmitting}
                        className="border-blue-200 focus:border-blue-400 focus:ring-blue-400"
                        placeholder="045 XXX XXX"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email adresa *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      disabled={isSubmitting}
                      className="border-blue-200 focus:border-blue-400 focus:ring-blue-400"
                      placeholder="email@example.com"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium text-gray-700">Mesazhi</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      disabled={isSubmitting}
                      className="border-blue-200 focus:border-blue-400 focus:ring-blue-400"
                      placeholder="Shkruani mesazhin tuaj këtu..."
                    />
                  </div>
                  
                  <div className="flex gap-4">
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 flex-1"
                    >
                      {isSubmitting ? "Duke dërguar..." : "Dërgo Mesazhin"}
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
                      disabled={isSubmitting}
                      onClick={() => setShowContactForm(false)}
                      className="border-blue-300 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg transition-all duration-300"
                    >
                      Mbyll
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2 space-y-6">
              <div className="flex items-center space-x-3">
                <div className="bg-white rounded-lg p-2">
                  <img 
                    src="https://customer-assets.emergentagent.com/job_alfa-medical/artifacts/zakgyqpg_logo1.png" 
                    alt="Alfa Lab Logo"
                    className="h-8 w-auto"
                  />
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed max-w-lg">
                Laboratori mjekësor më modern në Prishtinë që ofron shërbime të specializuara për analiza 
                biokimike, hematologjike, mikrobiologjike dhe shumë të tjera me teknologji të avancuar.
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Kontakti</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{companyInfo.address}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  <span className="text-gray-300">{companyInfo.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  <span className="text-gray-300">{companyInfo.email}</span>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold mb-4 text-blue-400">Oraret e Punës</h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex justify-between">
                  <span>E Hënë - E Premte</span>
                  <span className="text-blue-400">07:00 - 19:00</span>
                </div>
                <div className="flex justify-between">
                  <span>E Shtunë</span>
                  <span className="text-blue-400">08:00 - 14:00</span>
                </div>
                <div className="flex justify-between">
                  <span>E Diel</span>
                  <span className="text-red-400">Mbyllur</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Alfa Lab Prishtinë. Të gjitha të drejtat e rezervuara.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;