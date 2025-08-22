import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Phone, Mail, MapPin, Microscope, FlaskConical, Stethoscope, ChevronDown, Menu, X } from "lucide-react";
import { mockData } from "../utils/mock";

const LandingPage = () => {
  const [showContactForm, setShowContactForm] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission - will be replaced with API call
    alert("Faleminderit për mesazhin! Do t'ju kontaktojmë së shpejti.");
    setFormData({ name: "", email: "", phone: "", message: "" });
    setShowContactForm(false);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-blue-100 sticky top-0 z-50 transition-all duration-300">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <Microscope className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Alfa Lab
            </span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#hero" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">Ballina</a>
            <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">Shërbimet</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium">Kontakti</a>
            <Button onClick={scrollToContact} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
              Kontakto
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-blue-100 py-4 animate-in slide-in-from-top duration-200">
            <nav className="container mx-auto px-4 flex flex-col space-y-4">
              <a href="#hero" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium py-2">Ballina</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium py-2">Shërbimet</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium py-2">Kontakti</a>
              <Button onClick={scrollToContact} className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded-lg transition-all duration-300">
                Kontakto
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="hero" className="py-20 md:py-32 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
              Mirë se vini te{" "}
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Alfa Lab
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Laboratori mjekësor modern që ofron analiza të sakta dhe të besueshme për shëndetin tuaj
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

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Shërbimet Tona
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Ofrojmë një gamë të gjerë analizash laboratorike me teknologji moderne dhe personel të specializuar
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm border-blue-100 hover:border-blue-300"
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
                  <CardDescription className="text-gray-600 text-center leading-relaxed">
                    {service.description}
                  </CardDescription>
                  <div className="mt-4 text-center">
                    <span className="text-2xl font-bold text-blue-600">{service.price}</span>
                    <span className="text-gray-500 text-sm ml-1">EUR</span>
                  </div>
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

            <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-blue-100">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium text-gray-700">Emri i plotë</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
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
                        className="border-blue-200 focus:border-blue-400 focus:ring-blue-400"
                        placeholder="069 XXX XXX"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email adresa</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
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
                      rows={4}
                      className="border-blue-200 focus:border-blue-400 focus:ring-blue-400"
                      placeholder="Shkruani mesazhin tuaj këtu..."
                    />
                  </div>
                  
                  <div className="flex gap-4">
                    <Button 
                      type="submit" 
                      className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 flex-1"
                    >
                      Dërgo Mesazhin
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline" 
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
          <div className="grid md:grid-cols-3 gap-12">
            {/* Company Info */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Microscope className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold">Alfa Lab</span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Laboratori mjekësor modern që ofron shërbime të specializuara për analiza biokimike, mikrobiologjike dhe konsulta mjekësore.
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold mb-4">Informacion Kontakti</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-blue-400 flex-shrink-0" />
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
              <h3 className="text-xl font-semibold mb-4">Oraret e Punës</h3>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>E Hënë - E Premte</span>
                  <span>07:00 - 15:00</span>
                </div>
                <div className="flex justify-between">
                  <span>E Shtunë</span>
                  <span>08:00 - 12:00</span>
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
              © 2024 Alfa Lab. Të gjitha të drejtat e rezervuara.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;