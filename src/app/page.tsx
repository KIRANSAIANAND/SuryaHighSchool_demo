"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { GraduationCap, Users, User, Settings, Building } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const roles = [
  {
    title: "Student",
    description: "Access assignments, speaking practice, and reports.",
    icon: <GraduationCap className="w-8 h-8 text-primary" />,
    href: "/student",
    color: "bg-blue-50/50 dark:bg-blue-950/20",
  },
  {
    title: "Teacher",
    description: "Manage classes, assignments, and view student progress.",
    icon: <User className="w-8 h-8 text-primary" />,
    href: "/teacher",
    color: "bg-indigo-50/50 dark:bg-indigo-950/20",
  },
  {
    title: "Parent",
    description: "Track your child's attendance, fees, and AI reports.",
    icon: <Users className="w-8 h-8 text-primary" />,
    href: "/parent",
    color: "bg-violet-50/50 dark:bg-violet-950/20",
  },
  {
    title: "Admin",
    description: "Manage school records, fees, and notices.",
    icon: <Settings className="w-8 h-8 text-primary" />,
    href: "/admin",
    color: "bg-slate-50/50 dark:bg-slate-950/20",
  },
  {
    title: "Principal",
    description: "View overall school analytics and executive dashboards.",
    icon: <Building className="w-8 h-8 text-primary" />,
    href: "/principal",
    color: "bg-purple-50/50 dark:bg-purple-950/20",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export default function RoleSelection() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
              SHS
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-primary">Surya High School</h1>
          </div>
          
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Empowering <span className="text-primary">Communication</span> & <span className="text-primary">Confidence</span>
          </h2>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            Welcome to the modern school platform. Log in to your portal to access AI-powered speaking practice, attendance tracking, performance analytics, and more.
          </p>

          <div className="relative w-full h-[300px] sm:h-[400px] rounded-2xl overflow-hidden shadow-2xl border border-border mt-4">
            <Image 
              src="/hero-image.png" 
              alt="Surya High School Students" 
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              priority
            />
          </div>
        </motion.div>

        {/* Roles Section */}
        <div className="flex flex-col gap-8 w-full max-w-md mx-auto lg:mx-0">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold tracking-tight">Select your portal</h3>
            <p className="text-sm text-muted-foreground">Choose your role to enter the dashboard.</p>
          </div>

          <motion.div 
            className="grid grid-cols-1 gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {roles.map((role) => (
              <motion.div key={role.title} variants={itemVariants}>
                <Link href={role.href} className="block group">
                  <Card className={`transition-all duration-300 hover:shadow-md hover:border-primary/50 group-hover:-translate-y-1 ${role.color}`}>
                    <CardContent className="p-0">
                      <div className="flex items-center p-4 gap-4">
                        <div className="p-3 bg-background rounded-xl shadow-sm border border-border group-hover:scale-110 transition-transform duration-300">
                          {role.icon}
                        </div>
                        <div className="flex-1 space-y-1">
                          <h4 className="font-semibold text-lg">{role.title} Login</h4>
                          <p className="text-sm text-muted-foreground leading-snug">{role.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
