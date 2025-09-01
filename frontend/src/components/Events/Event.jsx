import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import party1 from "../../assets/images/party1.jpg";
import pretty from "../../assets/images/pretty.jpg";
import seminar from "../../assets/images/seminar.jpg";
import pretty_icon from "../../assets/images/pretty_icon.png";
import party_icon from "../../assets/images/party_icon.png";
import seminar_icon from "../../assets/images/seminar_icon.png";
import party from "../../assets/images/party.jpg";
import christwedd from "../../assets/images/christwedd.jpg";
import { X, Trash2, Users, Building, Calendar, MapPin } from "lucide-react";

const EventPlanning = () => {
  const isVendor = true; // Simulated vendor role
  const navigate = useNavigate();

  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [customServices, setCustomServices] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newService, setNewService] = useState({
    name: "",
    description: "",
    features: [""],
    img: "",
    icon: "",
    category: "personal",
    priceRange: "",
    duration: "",
  });

  // Default services
  const eventPlanningServices = [
    // Business Events
    {
      img: seminar,
      icon: seminar_icon,
      name: "Conferences & Seminars",
      category: "business",
      description: "End-to-end conference and seminar management with professional setup and seamless execution.",
      features: [
        "Speaker coordination and management",
        "Registration and ticketing system",
        "Live streaming and recording",
        "Networking session planning",
        "Sponsor management",
        "Certificate and material distribution",
        "Technical support and backup"
      ],
      priceRange: "₹2,00,000 - ₹15,00,000+",
      duration: "3-5 months planning"
    },
    // Personal Events
    {
      img: pretty,
      icon: party_icon,
      name: "Birthday Parties",
      category: "personal",
      description: "Memorable birthday celebrations tailored to all ages, from kids' themed parties to milestone celebrations.",
      features: [
        "Age-appropriate theme planning",
        "Entertainment and activities coordination",
        "Custom cake and catering",
        "Decoration and setup",
        "Party favors and gifts",
        "Photography and videography",
        "Cleanup services"
      ],
      priceRange: "₹25,000 - ₹5,00,000+",
      duration: "2-8 weeks planning"
    },
    {
      img: party,
      icon: pretty_icon,
      name: "Anniversary Celebrations",
      category: "personal",
      description: "Romantic and elegant anniversary celebrations to commemorate your special milestones.",
      features: [
        "Romantic venue selection",
        "Custom menu planning",
        "Memory lane decorations",
        "Live music or entertainment",
        "Professional photography",
        "Gift coordination",
        "Surprise element planning"
      ],
      priceRange: "₹40,000 - ₹3,00,000+",
      duration: "1-2 months planning"
    },
    {
      img: christwedd,
      icon: party_icon,
      name: "Wedding Celebrations",
      category: "personal",
      description: "Comprehensive wedding planning services covering all aspects from pre-wedding events to the big day.",
      features: [     
        "Venue selection and booking",
        "Vendor coordination (caterers, decorators, photographers)",  
        "Invitation design and distribution",
        "Ceremony and reception planning",
        "Guest accommodation and transport",
        "Entertainment and music arrangement",
        "Wedding day coordination"
      ],
      priceRange: "₹1,00,000 - ₹20,00,000+",
      duration: "4-12 months planning"    
    },
    {
      img: party1,
      icon: party_icon,
      name: "Graduation & Achievement Parties",
      category: "personal",
      description: "Celebrate academic and professional achievements with memorable graduation parties.",
      features: [
        "Achievement-themed decorations",
        "Photo booth and memory wall",
        "Catering for all age groups",
        "Entertainment and music",
        "Award ceremony coordination",
        "Guest management",
        "Souvenir and gift planning"
      ],
      priceRange: "₹35,000 - ₹2,50,000+",
      duration: "3-6 weeks planning"
    },
  ];

  // Load services from localStorage on mount
  useEffect(() => {
    const savedServices = localStorage.getItem("customEventServices");
    if (savedServices) {
      setCustomServices(JSON.parse(savedServices));
    }
  }, []);

  // Save services to localStorage on change
  useEffect(() => {
    localStorage.setItem("customEventServices", JSON.stringify(customServices));
  }, [customServices]);

  const handleServiceClick = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  const handleDeleteService = (name) => {
    const updated = customServices.filter((s) => s.name !== name);
    setCustomServices(updated);
    closeModal();
  };

  // Combine default and custom services
  const allServices = [...eventPlanningServices, ...customServices];

  return (
    <section id="event-planning" className="w-[90%] mx-auto my-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Customized <span className="text-purple-600">Event Planning</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Professional event planning services for businesses and individuals. 
          We handle every detail so you can focus on what matters most.
        </p>
      </div>

      {/* Services Grid */}
      <div className="flex flex-wrap gap-6 justify-center mb-12">
        {allServices.map((service, index) => (
          <ServiceCard 
            key={index} 
            service={service} 
            onClick={() => handleServiceClick(service)} 
          />
        ))}
      </div>
    
      {/* Action Buttons */}
      <div className="text-center mt-12">
        {isVendor && (
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors mr-4"
          >
            + Add Custom Service
          </button>
        )}

        <button
          onClick={() => navigate("/login")}
          className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg transition-colors"
        >
          Get Started
        </button>
      </div>

      {/* Service Details Modal */}
      {isModalOpen && selectedService && (
        <ServiceModal 
          service={selectedService}
          onClose={closeModal}
          onDelete={handleDeleteService}
          isVendor={isVendor}
          customServices={customServices}
          navigate={navigate}
        />
      )}

      {/* Add Service Modal */}
      {isAddModalOpen && (
        <AddServiceModal 
          newService={newService}
          setNewService={setNewService}
          onClose={() => setIsAddModalOpen(false)}
          onSave={(service) => {
            setCustomServices([...customServices, service]);
            setIsAddModalOpen(false);
            setNewService({
              name: "",
              description: "",
              features: [""],
              img: "",
              icon: "",
              category: "personal",
              priceRange: "",
              duration: "",
            });
          }}
        />
      )}
    </section>
  );
};

// Service Card Component
const ServiceCard = ({ service, onClick }) => (
  <div
    onClick={onClick}
    className="relative w-full sm:w-[48%] lg:w-[31%] overflow-hidden rounded-lg shadow-lg group transition-transform duration-300 hover:scale-105 cursor-pointer"
  >
    <img
      src={service.img}
      alt={service.name}
      className="w-full h-[300px] sm:h-[250px] lg:h-[300px] rounded-lg object-cover transition duration-500 transform group-hover:scale-110"
      loading="lazy"
    />
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-60 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      <img
        src={service.icon}
        alt={`${service.name} Icon`}
        className="w-16 h-16 mb-4 object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-110"
        loading="lazy"
      />
      <p className="text-2xl font-semibold tracking-wide text-center px-4">
        {service.name}
      </p>
      <p className="mt-2 text-sm px-4 text-center">Click for details</p>
    </div>
  </div>
);

// Service Details Modal Component
const ServiceModal = ({ service, onClose, onDelete, isVendor, customServices, navigate }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
      <div className="relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 rounded-full p-2 z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5 text-gray-700" />
        </button>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative h-64 md:h-full">
            <img
              src={service.img}
              alt={service.name}
              className="w-full h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-tr-none"
            />
          </div>

          <div className="p-6">
            <div className="flex items-center mb-4 justify-between">
              <div className="flex items-center">
                <img
                  src={service.icon}
                  alt={`${service.name} Icon`}
                  className="w-12 h-12 mr-3"
                />
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">
                    {service.name}
                  </h3>
                  <span className={`text-sm px-2 py-1 rounded ${
                    service.category === 'business' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-pink-100 text-pink-800'
                  }`}>
                    {service.category === 'business' ? 'Business' : 'Personal'}
                  </span>
                </div>
              </div>
              {isVendor && customServices.some((s) => s.name === service.name) && (
                <button
                  onClick={() => onDelete(service.name)}
                  className="text-red-500 hover:text-red-700"
                  title="Delete Service"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              )}
            </div>

            <p className="text-gray-600 mb-4">{service.description}</p>

            <div className="flex items-center mb-2">
              <Calendar className="w-4 h-4 text-purple-500 mr-2" />
              <span className="text-sm text-gray-700">{service.duration}</span>
            </div>
            
            <div className="flex items-center mb-6">
              <MapPin className="w-4 h-4 text-purple-500 mr-2" />
              <span className="text-sm text-gray-700">{service.priceRange}</span>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold text-lg mb-2 text-gray-800">
                Service Features:
              </h4>
              <ul className="space-y-2 max-h-40 overflow-y-auto">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => navigate("/booking")}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg transition-colors"
              >
                Book Event
              </button>
              <button
                onClick={() => navigate("/quote")}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded-lg transition-colors"
              >
                Request Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Add Service Modal Component
const AddServiceModal = ({ newService, setNewService, onClose, onSave }) => {
  const [features, setFeatures] = useState(newService.features);

  const handleAddFeature = () => {
    setFeatures([...features, ""]);
  };

  const handleFeatureChange = (index, value) => {
    const updatedFeatures = [...features];
    updatedFeatures[index] = value;
    setFeatures(updatedFeatures);
    setNewService({ ...newService, features: updatedFeatures });
  };

  const handleRemoveFeature = (index) => {
    const updatedFeatures = features.filter((_, i) => i !== index);
    setFeatures(updatedFeatures);
    setNewService({ ...newService, features: updatedFeatures });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-semibold text-gray-800">Add New Service</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800"
          >
            <X />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Service Name"
            value={newService.name}
            onChange={(e) =>
              setNewService({ ...newService, name: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          />
          
          <select
            value={newService.category}
            onChange={(e) =>
              setNewService({ ...newService, category: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          >
            <option value="personal">Personal Event</option>
            <option value="business">Business Event</option>
          </select>
        </div>

        <textarea
          placeholder="Service Description"
          value={newService.description}
          onChange={(e) =>
            setNewService({ ...newService, description: e.target.value })
          }
          className="w-full border p-3 rounded-lg h-24"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Image URL"
            value={newService.img}
            onChange={(e) =>
              setNewService({ ...newService, img: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          />
          
          <input
            type="text"
            placeholder="Icon URL"
            value={newService.icon}
            onChange={(e) =>
              setNewService({ ...newService, icon: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Price Range (e.g., ₹40,000 - ₹4,00,000)"
            value={newService.priceRange}
            onChange={(e) =>
              setNewService({ ...newService, priceRange: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          />
          
          <input
            type="text"
            placeholder="Planning Duration (e.g., 2-4 months)"
            value={newService.duration}
            onChange={(e) =>
              setNewService({ ...newService, duration: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Features</label>
          {features.map((feature, index) => (
            <div key={index} className="flex items-center mb-2">
              <input
                type="text"
                placeholder={`Feature ${index + 1}`}
                value={feature}
                onChange={(e) => handleFeatureChange(index, e.target.value)}
                className="flex-1 border p-2 rounded-lg mr-2"
              />
              <button
                type="button"
                onClick={() => handleRemoveFeature(index)}
                className="text-red-500 hover:text-red-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={handleAddFeature}
            className="text-purple-600 hover:text-purple-800 text-sm mt-2"
          >
            + Add Feature
          </button>
        </div>

        <div className="flex justify-end pt-4">
          <button
            onClick={() => onSave(newService)}
            className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-6 rounded-lg transition-colors"
          >
            Save Service
          </button>
        </div>
      </div>
    </div>
  );
};      

export default EventPlanning;