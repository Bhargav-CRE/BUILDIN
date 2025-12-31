import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Loader2, CheckCircle2, DollarSign, Ruler, BrickWall } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  length: z.string().min(1, "Length is required"),
  width: z.string().min(1, "Width is required"),
  floors: z.string().min(1, "Number of floors is required"),
  type: z.string().min(1, "Building type is required"),
  style: z.string().min(1, "Preferred style is required"),
  budget: z.string().min(1, "Estimated budget is required"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Architecture() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      length: "",
      width: "",
      floors: "1",
      type: "house",
      style: "modern",
      budget: "",
    },
  });

  function onSubmit(data: FormValues) {
    setLoading(true);
    // Simulate AI delay
    setTimeout(() => {
      setLoading(false);
      const totalArea = Number(data.length) * Number(data.width) * Number(data.floors);
      const estimatedCost = totalArea * 1500; // Mock calculation

      setResult({
        ...data,
        totalArea,
        estimatedCost,
        materials: ["Reinforced Concrete", "Premium Vitrified Tiles", "Teak Wood Finishes"],
        layoutSuggestion: data.style === "modern" 
          ? "Open floor plan with large glass facades and minimal interior walls." 
          : "Traditional courtyard layout with distinct room separations and ornamental pillars."
      });
    }, 2000);
  }

  return (
    <div className="min-h-screen bg-muted/20 py-32 px-4">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">AI Architecture Planner</h1>
          <p className="text-lg text-muted-foreground">Tell us about your plot, and we'll generate a plan instantly.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-border/50 shadow-lg">
              <CardHeader>
                <CardTitle>Project Details</CardTitle>
                <CardDescription>Enter your requirements below.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="length"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Plot Length (ft)</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="50" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="width"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Plot Width (ft)</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="30" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="floors"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Floors</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select floors" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="1">1 Floor</SelectItem>
                                <SelectItem value="2">2 Floors</SelectItem>
                                <SelectItem value="3">3 Floors</SelectItem>
                                <SelectItem value="4">4+ Floors</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       <FormField
                        control={form.control}
                        name="style"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Style</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select style" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="modern">Modern Minimal</SelectItem>
                                <SelectItem value="traditional">Traditional</SelectItem>
                                <SelectItem value="industrial">Industrial</SelectItem>
                                <SelectItem value="luxury">Luxury</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="budget"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Budget Range ($)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="100000" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full text-lg h-12" disabled={loading}>
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating Plan...
                        </>
                      ) : (
                        "Generate Suggestion"
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Results Section */}
          <div className="relative">
            {!result && !loading && (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed border-border rounded-xl p-8 bg-card/50">
                <BrickWall className="w-16 h-16 mb-4 opacity-20" />
                <p>Fill the form to see AI suggestions</p>
              </div>
            )}

            {loading && (
               <div className="h-full flex flex-col items-center justify-center space-y-4">
                 <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                 <p className="font-medium animate-pulse">Calculating material costs...</p>
                 <p className="text-sm text-muted-foreground animate-pulse delay-75">Analyzing floor area...</p>
               </div>
            )}

            {result && !loading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", bounce: 0.4 }}
              >
                <Card className="border-primary/20 shadow-xl overflow-hidden">
                  <div className="h-2 bg-primary w-full" />
                  <CardHeader>
                    <div className="flex items-center gap-2 text-primary font-bold tracking-wide text-sm uppercase mb-2">
                      <CheckCircle2 className="w-4 h-4" /> AI Analysis Complete
                    </div>
                    <CardTitle className="text-2xl">Proposed {result.style} {result.type}</CardTitle>
                    <CardDescription>Based on {result.totalArea} sq.ft total buildable area</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                          <DollarSign className="w-4 h-4" /> Est. Cost
                        </div>
                        <div className="text-2xl font-bold font-heading">
                          ${result.estimatedCost.toLocaleString()}
                        </div>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <div className="text-sm text-muted-foreground mb-1 flex items-center gap-2">
                          <Ruler className="w-4 h-4" /> Area
                        </div>
                        <div className="text-2xl font-bold font-heading">
                          {result.totalArea} <span className="text-sm font-normal text-muted-foreground">sq.ft</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-bold">Layout Recommendation</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed bg-blue-50/50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-100 dark:border-blue-900">
                        {result.layoutSuggestion}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-bold">Recommended Materials</h4>
                      <div className="flex flex-wrap gap-2">
                        {result.materials.map((m: string) => (
                          <span key={m} className="px-3 py-1 bg-muted text-xs font-medium rounded-full border border-border">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <Button variant="outline" className="w-full" onClick={() => setResult(null)}>
                      Create New Plan
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
