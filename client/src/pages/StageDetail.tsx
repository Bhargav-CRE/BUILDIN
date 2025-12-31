import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, Calendar, Clock } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

// Mock Data for Stages
const stageData: Record<string, any> = {
  planning: {
    title: "Planning & Approval",
    subtitle: "The blueprint for your dream.",
    description: "This phase involves creating architectural drawings, structural analysis, and obtaining necessary government approvals.",
    steps: [
      "Site Survey & Soil Testing",
      "Architectural 2D & 3D Drawings",
      "Structural Engineering Analysis",
      "Municipal/City Corporation Approval",
      "Final Budget Estimation"
    ],
    color: "bg-blue-600",
    gradient: "from-blue-600 to-blue-400",
    duration: "4-6 weeks"
  },
  foundation: {
    title: "Foundation",
    subtitle: "Strong roots for a lasting structure.",
    description: "We excavate the earth and lay the concrete footing that will support your entire building for decades to come.",
    steps: [
      "Site Clearing & Excavation",
      "Anti-termite Treatment",
      "PCC (Plain Cement Concrete) Bedding",
      "Reinforced Cement Concrete (RCC) Footing",
      "Plinth Beam Construction"
    ],
    color: "bg-orange-600",
    gradient: "from-orange-600 to-orange-400",
    duration: "6-8 weeks"
  },
  structure: {
    title: "Structural Work",
    subtitle: "The skeleton of your home.",
    description: "Rising from the ground, the columns, beams, and slabs give shape to your building.",
    steps: [
      "Column Raising",
      "Brickwork / Blockwork",
      "Lintel & Sunshade Concrete",
      "Roof Slab Shuttering & Casting",
      "Staircase Construction"
    ],
    color: "bg-slate-600",
    gradient: "from-slate-600 to-slate-400",
    duration: "8-12 weeks"
  },
  mep: {
    title: "Electrical & Plumbing",
    subtitle: "The veins and nerves.",
    description: "Installing the essential systems that bring life to the structure - water, power, and drainage.",
    steps: [
      "Conduit Pipe Laying (In Walls/Slabs)",
      "Water Supply Piping",
      "Drainage & Sewage Lines",
      "Electrical Wiring",
      "HVAC Ducting (if applicable)"
    ],
    color: "bg-yellow-600",
    gradient: "from-yellow-600 to-yellow-400",
    duration: "4-6 weeks"
  },
  finishing: {
    title: "Interior & Finishing",
    subtitle: "The beauty is in the details.",
    description: "Plastering, flooring, painting, and carpentry turn a structure into a livable home.",
    steps: [
      "Internal & External Plastering",
      "Flooring (Tiles/Marble/Wood)",
      "Window & Door Frame Installation",
      "Wall Putty & Primer",
      "Final Coat Painting"
    ],
    color: "bg-pink-600",
    gradient: "from-pink-600 to-pink-400",
    duration: "6-8 weeks"
  },
  landscaping: {
    title: "Landscaping",
    subtitle: "Nature meets architecture.",
    description: "Designing the exterior to complement your home with greenery, pathways, and lighting.",
    steps: [
      "Soil Grading & Levelling",
      "Hardscaping (Walkways/Driveways)",
      "Planting Trees & Shrubs",
      "Outdoor Lighting Installation",
      "Perimeter Fencing"
    ],
    color: "bg-green-600",
    gradient: "from-green-600 to-green-400",
    duration: "3-4 weeks"
  },
};

// Mock Slots Data
const generateSlots = () => {
  const slots = [];
  const today = new Date();
  for (let i = 1; i <= 14; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    const available = Math.random() > 0.3; // 70% slots available
    slots.push({
      id: `slot-${i}`,
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      slots: available ? ['9:00-11:00', '11:00-13:00', '14:00-16:00', '16:00-18:00'] : [],
      available
    });
  }
  return slots;
};

export default function StageDetail() {
  const [match, params] = useRoute("/stage/:id");
  const id = params?.id || "planning";
  const data = stageData[id];
  const { toast } = useToast();

  const [slots] = useState(generateSlots());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleBookSlot = () => {
    if (!selectedDate || !selectedTime) {
      toast({
        title: "Please select a date and time",
        description: "Choose your preferred slot to proceed.",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Slot Booked Successfully! ✓",
      description: `${data.title} scheduled for ${selectedDate} at ${selectedTime}`,
    });
    setSelectedDate(null);
    setSelectedTime(null);
  };

  if (!data) {
    return <div className="p-20 text-center">Stage not found</div>;
  }

  const currentDateSlots = slots.find(s => s.id === selectedDate);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className={`relative h-[40vh] bg-gradient-to-br ${data.gradient} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-4 relative z-10 text-white">
          <Link href="/">
            <Button variant="ghost" className="text-white hover:bg-white/20 mb-6 -ml-4">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
            </Button>
          </Link>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-heading font-bold mb-4"
          >
            {data.title}
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl font-light opacity-90"
          >
            {data.subtitle}
          </motion.p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <motion.div
               initial={{ x: -20, opacity: 0 }}
               animate={{ x: 0, opacity: 1 }}
               transition={{ delay: 0.3 }}
            >
              <h2 className="text-3xl font-heading font-bold mb-6">Overview</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {data.description}
              </p>
              
              <Card className="bg-muted/30 border-none">
                <CardContent className="p-6">
                  <h3 className="font-bold mb-2">Why this matters</h3>
                  <p className="text-sm text-muted-foreground">
                    Quality execution in the {data.title.toLowerCase()} phase ensures long-term structural integrity and prevents costly repairs in the future.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
               initial={{ x: -20, opacity: 0 }}
               animate={{ x: 0, opacity: 1 }}
               transition={{ delay: 0.4 }}
            >
              <h2 className="text-3xl font-heading font-bold mb-6">Key Steps</h2>
              <div className="space-y-4">
                {data.steps.map((step: string, index: number) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + (index * 0.1) }}
                    className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center ${data.color} text-white font-bold shrink-0`}>
                      {index + 1}
                    </div>
                    <span className="font-medium">{step}</span>
                    <CheckCircle className="ml-auto w-5 h-5 text-muted-foreground/30" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Slot Booking Sidebar */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <Card className="border-border/50 sticky top-24 shadow-lg">
              <CardContent className="p-6 space-y-6">
                <div>
                  <h3 className="text-xl font-heading font-bold mb-2">Book This Stage</h3>
                  <p className="text-sm text-muted-foreground">Estimated Duration: {data.duration}</p>
                </div>

                {/* Date Selection */}
                <div>
                  <label className="text-sm font-semibold mb-3 block flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Select Date
                  </label>
                  <div className="space-y-2 max-h-80 overflow-y-auto">
                    {slots.map((slot) => (
                      <motion.button
                        key={slot.id}
                        onClick={() => {
                          setSelectedDate(slot.id);
                          setSelectedTime(null);
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                          selectedDate === slot.id
                            ? 'border-primary bg-primary/10'
                            : 'border-border/50 hover:border-primary/50'
                        } ${!slot.available ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                        disabled={!slot.available}
                      >
                        <div className="font-semibold text-sm">{slot.date}</div>
                        <div className="text-xs text-muted-foreground">{slot.day} • {slot.available ? 'Available' : 'Fully Booked'}</div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Time Selection */}
                {currentDateSlots && currentDateSlots.slots.length > 0 && (
                  <div>
                    <label className="text-sm font-semibold mb-3 block flex items-center gap-2">
                      <Clock className="w-4 h-4" /> Select Time
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {currentDateSlots.slots.map((time) => (
                        <motion.button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`p-2 text-xs font-medium rounded-lg border transition-all ${
                            selectedTime === time
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border/50 hover:border-primary/50 bg-muted'
                          }`}
                        >
                          {time}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Booking Summary */}
                {selectedDate && selectedTime && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-primary/10 border border-primary/20 rounded-lg p-4"
                  >
                    <p className="text-sm font-semibold text-primary mb-2">✓ Ready to Book</p>
                    <p className="text-xs text-muted-foreground">
                      {data.title} • {currentDateSlots?.date} • {selectedTime}
                    </p>
                  </motion.div>
                )}

                <Button 
                  onClick={handleBookSlot}
                  className="w-full text-base h-11 font-bold shadow-lg shadow-primary/20"
                  disabled={!selectedDate || !selectedTime}
                >
                  {selectedDate && selectedTime ? '✓ Confirm Slot' : 'Select Date & Time'}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
