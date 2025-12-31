import { motion } from "framer-motion";
import { ArrowRight, Ruler, BrickWall, Hammer, Zap, PaintBucket, Trees } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/modern_isometric_construction_site_3d_illustration.png";
import { Button } from "@/components/ui/button";

const categories = [
  {
    id: "planning",
    title: "Planning & Approval",
    icon: Ruler,
    color: "bg-blue-100 text-blue-600",
    description: "Blueprints, permits, and initial sketches."
  },
  {
    id: "foundation",
    title: "Foundation",
    icon: BrickWall, // Best approximation for foundation
    color: "bg-orange-100 text-orange-600",
    description: "Excavation, footing, and concrete work."
  },
  {
    id: "structure",
    title: "Structural Work",
    icon: Hammer,
    color: "bg-slate-100 text-slate-600",
    description: "Columns, beams, and roof slabs."
  },
  {
    id: "mep",
    title: "Electrical & Plumbing",
    icon: Zap,
    color: "bg-yellow-100 text-yellow-600",
    description: "Wiring, piping, and essential systems."
  },
  {
    id: "finishing",
    title: "Interior & Finishing",
    icon: PaintBucket,
    color: "bg-pink-100 text-pink-600",
    description: "Flooring, painting, and fixtures."
  },
  {
    id: "landscaping",
    title: "Landscaping",
    icon: Trees,
    color: "bg-green-100 text-green-600",
    description: "Gardens, pathways, and exterior beauty."
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 z-10"
          >
            <div className="inline-block px-3 py-1 bg-primary/10 text-primary-foreground text-sm font-semibold rounded-full border border-primary/20">
              #1 Construction Tech Partner
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight">
              Building <span className="text-primary">Tomorrow</span>, Today.
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Experience construction like never before. Track progress, visualize designs, and build your dream with our tech-first approach.
            </p>
            <div className="flex gap-4 pt-4">
              <Link href="/architecture">
                <Button size="lg" className="text-lg px-8 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow">
                  Get AI Estimate <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent blur-3xl rounded-full -z-10" />
            <img 
              src={heroImage} 
              alt="Construction Site Illustration" 
              className="w-full h-auto object-contain drop-shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Categories Section (Swiggy Style) */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-heading font-bold">What are you looking for?</h2>
            <p className="text-muted-foreground mt-2">Explore our construction phases</p>
          </div>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((cat) => (
            <Link key={cat.id} href={`/stage/${cat.id}`}>
              <motion.div
                variants={item}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group cursor-pointer bg-card hover:bg-card/50 border border-border/50 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl ${cat.color} transition-colors`}>
                    <cat.icon className="w-6 h-6" />
                  </div>
                  <div className="p-2 rounded-full bg-muted opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-bold font-heading mb-2 group-hover:text-primary transition-colors">
                  {cat.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {cat.description}
                </p>
                <div className="absolute bottom-0 left-0 h-1 bg-primary w-0 group-hover:w-full transition-all duration-300" />
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
