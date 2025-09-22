import React, { useState } from 'react';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { ExternalLink, ChevronLeft, User, Briefcase, MessageSquare, Phone, Mail, Github, Linkedin, Send, BookOpen, BarChart3, Database, Code2, Brain, TrendingUp, FileSpreadsheet, Server, Monitor, Zap, Globe, Search, Shield, Settings, Sparkles, Target, Cpu, FileText, LineChart, PieChart, Layers, Cloud, GitBranch, Palette } from 'lucide-react';
import profileImage from 'figma:asset/18132539effe16330c0a3b44b2ac0dc03cb6ed37.png';

type Page = 'home' | 'bio' | 'portfolio' | 'pitch' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const HomePage = () => (
    <>
      <style>{`
        @keyframes typewriter {
          0% { 
            width: 0;
            opacity: 1;
          }
          80% { 
            width: 100%;
            opacity: 1;
          }
          100% { 
            width: 100%;
            opacity: 1;
          }
        }
        
        @keyframes blink {
          0%, 50% { 
            border-color: transparent;
          }
          51%, 100% { 
            border-color: #22c55e;
          }
        }
        
        @keyframes glow-pulse {
          0%, 100% { 
            text-shadow: 0 0 10px rgba(34, 197, 94, 0.6);
          }
          50% { 
            text-shadow: 0 0 25px rgba(34, 197, 94, 1), 0 0 35px rgba(34, 197, 94, 0.8);
          }
        }
        
        @keyframes slide-in-right {
          0% {
            transform: translateX(100%);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .typewriter-container {
          overflow: hidden;
          border-right: 3px solid #22c55e;
          white-space: nowrap;
          animation: blink 1s infinite;
        }
        
        .typewriter-text {
          display: inline-block;
          overflow: hidden;
          white-space: nowrap;
          animation: typewriter 4s ease-in-out infinite;
          width: 0;
        }
        
        .glow-text {
          animation: glow-pulse 2s ease-in-out infinite;
        }
        
        .slide-in {
          animation: slide-in-right 1s ease-out;
        }
      `}</style>
      
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-4 relative overflow-hidden">
        {/* Animated background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.03)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse"></div>
      
      <div className="max-w-4xl w-full text-center relative z-10">
        <div className="mb-8">
          {/* Profile Image */}
          <div className="flex justify-center mb-8">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 rounded-full blur-md opacity-75 group-hover:opacity-100 animate-pulse"></div>
              <img 
                src={profileImage} 
                alt="Daniel Nzioki Musyoka - Data & AI Professional"
                className="relative w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-green-400 shadow-[0_0_40px_rgba(34,197,94,0.4)] hover:shadow-[0_0_60px_rgba(34,197,94,0.6)] transition-all duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-green-400/20 to-transparent"></div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-green-400 via-green-300 to-emerald-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(34,197,94,0.3)] animate-pulse">
            Daniel Nzioki Musyoka
          </h1>
          
          {/* Animated Tagline */}
          <div className="text-xl md:text-2xl text-green-100 mb-12 leading-relaxed px-4 drop-shadow-[0_0_10px_rgba(34,197,94,0.2)]">
            {/* Professional Title */}
            <div className="flex justify-center items-center mb-6">
              <div className="slide-in bg-gradient-to-r from-cyan-400 via-emerald-400 to-lime-400 bg-clip-text text-transparent font-bold text-2xl md:text-3xl glow-text">
                Data and AI Professional
              </div>
            </div>
            
            {/* Animated Separator */}
            <div className="flex justify-center items-center mb-6">
              <div className="h-px bg-gradient-to-r from-transparent via-green-400 to-transparent w-20 animate-pulse"></div>
              <span className="mx-4 text-green-400 animate-spin text-2xl">⚡</span>
              <div className="h-px bg-gradient-to-r from-transparent via-green-400 to-transparent w-20 animate-pulse"></div>
            </div>
            
            {/* Typewriter effect tagline */}
            <div className="flex justify-center">
              <div className="typewriter-container glow-text text-lg md:text-xl max-w-4xl">
                <div className="typewriter-text">
                  Transforming Complex Data into Actionable Insights for Strategic Impact
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-center items-center max-w-4xl mx-auto">
          <Button 
            onClick={() => setCurrentPage('bio')}
            className="w-full bg-transparent border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-black px-6 py-3 rounded-lg shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition-all duration-300 backdrop-blur-sm"
          >
            <User className="mr-2 h-5 w-5" />
            My Bio
          </Button>
          <Button 
            onClick={() => setCurrentPage('portfolio')}
            className="w-full bg-transparent border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-black px-6 py-3 rounded-lg shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-all duration-300 backdrop-blur-sm"
          >
            <Briefcase className="mr-2 h-5 w-5" />
            My Portfolio
          </Button>
          <Button 
            onClick={() => setCurrentPage('pitch')}
            className="w-full bg-transparent border-2 border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black px-6 py-3 rounded-lg shadow-[0_0_20px_rgba(163,230,53,0.3)] hover:shadow-[0_0_30px_rgba(163,230,53,0.6)] transition-all duration-300 backdrop-blur-sm"
          >
            <MessageSquare className="mr-2 h-5 w-5" />
            My Elevator Pitch
          </Button>
          <Button 
            onClick={() => setCurrentPage('contact')}
            className="w-full bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black px-6 py-3 rounded-lg shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] transition-all duration-300 backdrop-blur-sm"
          >
            <Mail className="mr-2 h-5 w-5" />
            Contact Me
          </Button>
        </div>
      </div>
    </div>
    </>
  );

  const BioPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black p-4 relative overflow-hidden">
      {/* Matrix-style background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.1)_0%,transparent_70%)] animate-pulse"></div>
      
      <div className="max-w-4xl mx-auto py-8 relative z-10">
        <Button 
          onClick={() => setCurrentPage('home')}
          className="mb-8 bg-transparent border border-green-400 text-green-400 hover:bg-green-400 hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:shadow-[0_0_25px_rgba(34,197,94,0.6)]"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>
        
        <Card className="p-8 shadow-[0_0_50px_rgba(34,197,94,0.2)] border border-green-400/30 bg-black/70 backdrop-blur-md">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-8">
            {/* Profile Image */}
            <div className="relative group flex-shrink-0">
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 via-emerald-400 to-cyan-400 rounded-2xl blur-lg opacity-60 group-hover:opacity-80 animate-pulse"></div>
              <img 
                src={profileImage} 
                alt="Daniel Nzioki Musyoka - Data & AI Professional"
                className="relative w-48 h-64 md:w-56 md:h-72 rounded-2xl object-cover border-3 border-green-400/50 shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:shadow-[0_0_50px_rgba(34,197,94,0.5)] transition-all duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-green-400/10 via-transparent to-cyan-400/10"></div>
            </div>
            
            {/* Header */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl mb-4 text-green-400 drop-shadow-[0_0_20px_rgba(34,197,94,0.5)]">About Me</h1>
              <div className="text-2xl text-emerald-300 mb-4 drop-shadow-[0_0_10px_rgba(16,185,129,0.4)]">
                <div className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-lime-400 bg-clip-text text-transparent font-bold animate-pulse">
                  Data and AI Professional
                </div>
              </div>
              <div className="text-lg text-green-200/80 mb-6">
                Transforming Complex Data into Strategic Insights
              </div>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <Badge className="bg-green-400/20 text-green-300 border border-green-400/50 px-3 py-1">
                  <Brain className="mr-2 h-4 w-4" />
                  AI Specialist
                </Badge>
                <Badge className="bg-emerald-400/20 text-emerald-300 border border-emerald-400/50 px-3 py-1">
                  <Database className="mr-2 h-4 w-4" />
                  Data Engineer
                </Badge>
                <Badge className="bg-cyan-400/20 text-cyan-300 border border-cyan-400/50 px-3 py-1">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  ML Engineer
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="space-y-6 text-green-100 leading-relaxed">
            <p className="hover:text-green-300 transition-colors duration-300">
              I am a passionate and results-driven Data Science and AI professional with hands-on experience in analytics, predictive modeling, and automation. Currently, I am contributing to impactful, large-scale initiatives at the Kenya Revenue Authority, where I support intelligent decision-making by transforming complex datasets into clear, actionable insights.
            </p>
            
            <p className="hover:text-green-300 transition-colors duration-300">
              My work focuses on leveraging tools like Python, SQL, and predictive algorithms to solve real-world problems in areas such as revenue forecasting, risk profiling, and fraud detection. I thrive on the challenge of digging into data to uncover patterns, build robust models, and drive innovation that leads to tangible outcomes.
            </p>
            
            <p className="hover:text-green-300 transition-colors duration-300">
              I hold a Bachelor of Science in Computer Science from The Catholic University of Eastern Africa and am continuously enhancing my skills through certifications in AI and Scientific Computing. I am eager to leverage my technical expertise and analytical mindset to tackle new challenges and deliver data-driven solutions.
            </p>
            
            <div className="bg-gradient-to-r from-green-950/50 to-emerald-950/50 p-6 rounded-lg mt-8 border border-green-400/20 shadow-[inset_0_0_20px_rgba(34,197,94,0.1)]">
              <h2 className="text-2xl mb-6 text-green-400 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)] text-center">Professional Profile</h2>
              
              {/* Key Highlights */}
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <div className="hover:bg-green-900/20 p-4 rounded-lg transition-all duration-300 border border-green-400/10">
                  <div className="flex items-center mb-2">
                    <Briefcase className="h-5 w-5 text-green-300 mr-2" />
                    <h3 className="font-semibold text-green-300">Current Role:</h3>
                  </div>
                  <p className="text-green-100">Data Science & AI Intern at Kenya Revenue Authority</p>
                </div>
                <div className="hover:bg-green-900/20 p-4 rounded-lg transition-all duration-300 border border-green-400/10">
                  <div className="flex items-center mb-2">
                    <Brain className="h-5 w-5 text-green-300 mr-2" />
                    <h3 className="font-semibold text-green-300">Core Expertise:</h3>
                  </div>
                  <p className="text-green-100">Data Analysis, Predictive Modeling, Automation, Web Scraping</p>
                </div>
                <div className="hover:bg-green-900/20 p-4 rounded-lg transition-all duration-300 border border-green-400/10">
                  <div className="flex items-center mb-2">
                    <BookOpen className="h-5 w-5 text-green-300 mr-2" />
                    <h3 className="font-semibold text-green-300">Education:</h3>
                  </div>
                  <p className="text-green-100">BSc. Computer Science - The Catholic University of Eastern Africa</p>
                </div>
                <div className="hover:bg-green-900/20 p-4 rounded-lg transition-all duration-300 border border-green-400/10">
                  <div className="flex items-center mb-2">
                    <TrendingUp className="h-5 w-5 text-green-300 mr-2" />
                    <h3 className="font-semibold text-green-300">Certifications:</h3>
                  </div>
                  <p className="text-green-100">ALX AI Career Essentials, FreeCodeCamp Scientific Computing</p>
                </div>
              </div>

              {/* Technical Skills Section */}
              <div className="border-t border-green-400/20 pt-8">
                <div className="flex items-center justify-center mb-8">
                  <Sparkles className="h-6 w-6 text-green-300 mr-3 animate-pulse" />
                  <h3 className="text-2xl text-green-300 text-center drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]">Technical Arsenal</h3>
                  <Sparkles className="h-6 w-6 text-green-300 ml-3 animate-pulse" />
                </div>
                
                {/* Programming & Languages */}
                <div className="mb-8 group">
                  <div className="flex items-center mb-4 p-3 bg-blue-950/20 rounded-lg border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300">
                    <div className="bg-blue-400/20 p-2 rounded-full mr-3 group-hover:animate-spin transition-all duration-300">
                      <Code2 className="h-6 w-6 text-blue-300" />
                    </div>
                    <h4 className="text-xl text-blue-300 font-semibold">Programming & Scripting</h4>
                    <Zap className="h-5 w-5 text-blue-300 ml-auto animate-pulse" />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="group/skill">
                      <Badge className="bg-blue-500/20 text-blue-300 border border-blue-400/50 justify-center py-3 w-full hover:bg-blue-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(59,130,246,0.2)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] group-hover/skill:animate-pulse">
                        <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12.1 0c-.76 0-1.37.15-1.85.45-.46.3-.69.73-.69 1.28v1.73h3.27v.41H6.45c-.76 0-1.43.46-1.72 1.17-.33.82-.34 1.32 0 2.22.25.66.84 1.17 1.72 1.17h1.11v-1.48c0-.87.73-1.63 1.72-1.63h3.27c.71 0 1.28-.59 1.28-1.31V2.73c0-.69-.58-1.21-1.28-1.45C11.12.03 10.59 0 12.1 0zm-1.64 1.49c.27 0 .49.22.49.49s-.22.49-.49.49-.49-.22-.49-.49.22-.49.49-.49z"/>
                          <path d="M17.83 6.42v1.41c0 .91-.76 1.69-1.72 1.69h-3.27c-.7 0-1.28.6-1.28 1.31v4.45c0 .69.6 1.1 1.28 1.31.82.25 1.61.29 3.27 0 1.1-.19 1.72-.58 1.72-1.31V13.3h-3.27v-.41h4.99c1.0 0 1.37-.7 1.72-1.73.36-1.06.34-2.08 0-3.46-.25-1.0-.72-1.73-1.72-1.73h-1.72zm-1.83 11.12c.27 0 .49.22.49.49s-.22.49-.49.49-.49-.22-.49-.49.22-.49.49-.49z"/>
                        </svg>
                        Python
                      </Badge>
                    </div>
                    <div className="group/skill">
                      <Badge className="bg-blue-500/20 text-blue-300 border border-blue-400/50 justify-center py-3 w-full hover:bg-blue-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(59,130,246,0.2)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] group-hover/skill:animate-pulse">
                        <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 3c5.5 0 10 1.58 10 3.5 0 1.93-4.5 3.5-10 3.5S2 8.43 2 6.5C2 4.58 6.5 3 12 3zm10 5.5v3c0 1.93-4.5 3.5-10 3.5S2 13.43 2 11.5v-3c1.76 1.22 6.47 2 10 2s8.24-.78 10-2zm0 5v3c0 1.93-4.5 3.5-10 3.5S2 18.43 2 16.5v-3c1.76 1.22 6.47 2 10 2s8.24-.78 10-2z"/>
                        </svg>
                        SQL
                      </Badge>
                    </div>
                    <div className="group/skill">
                      <Badge className="bg-blue-500/20 text-blue-300 border border-blue-400/50 justify-center py-3 w-full hover:bg-blue-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(59,130,246,0.2)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] group-hover/skill:animate-bounce">
                        <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>
                        </svg>
                        JavaScript
                      </Badge>
                    </div>
                    <div className="group/skill">
                      <Badge className="bg-blue-500/20 text-blue-300 border border-blue-400/50 justify-center py-3 w-full hover:bg-blue-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(59,130,246,0.2)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] group-hover/skill:animate-bounce">
                        <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/>
                        </svg>
                        HTML/CSS
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Data Science & ML Libraries */}
                <div className="mb-8 group">
                  <div className="flex items-center mb-4 p-3 bg-purple-950/20 rounded-lg border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300">
                    <div className="bg-purple-400/20 p-2 rounded-full mr-3 group-hover:animate-bounce transition-all duration-300">
                      <Brain className="h-6 w-6 text-purple-300" />
                    </div>
                    <h4 className="text-xl text-purple-300 font-semibold">Data Science & ML Libraries</h4>
                    <Cpu className="h-5 w-5 text-purple-300 ml-auto animate-pulse" />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    <Badge className="bg-purple-500/20 text-purple-300 border border-purple-400/50 justify-center py-3 hover:bg-purple-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(147,51,234,0.2)] hover:shadow-[0_0_20px_rgba(147,51,234,0.4)]">
                      <FileSpreadsheet className="mr-2 h-4 w-4" />
                      pandas
                    </Badge>
                    <Badge className="bg-purple-500/20 text-purple-300 border border-purple-400/50 justify-center py-3 hover:bg-purple-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(147,51,234,0.2)] hover:shadow-[0_0_20px_rgba(147,51,234,0.4)]">
                      <Layers className="mr-2 h-4 w-4" />
                      NumPy
                    </Badge>
                    <Badge className="bg-purple-500/20 text-purple-300 border border-purple-400/50 justify-center py-3 hover:bg-purple-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(147,51,234,0.2)] hover:shadow-[0_0_20px_rgba(147,51,234,0.4)]">
                      <LineChart className="mr-2 h-4 w-4" />
                      Matplotlib
                    </Badge>
                    <Badge className="bg-purple-500/20 text-purple-300 border border-purple-400/50 justify-center py-3 hover:bg-purple-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(147,51,234,0.2)] hover:shadow-[0_0_20px_rgba(147,51,234,0.4)]">
                      <PieChart className="mr-2 h-4 w-4" />
                      Seaborn
                    </Badge>
                    <Badge className="bg-purple-500/20 text-purple-300 border border-purple-400/50 justify-center py-3 hover:bg-purple-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(147,51,234,0.2)] hover:shadow-[0_0_20px_rgba(147,51,234,0.4)]">
                      <Target className="mr-2 h-4 w-4" />
                      Scikit-learn
                    </Badge>
                  </div>
                </div>

                {/* Web Scraping & APIs */}
                <div className="mb-8 group">
                  <div className="flex items-center mb-4 p-3 bg-orange-950/20 rounded-lg border border-orange-400/20 hover:border-orange-400/40 transition-all duration-300">
                    <div className="bg-orange-400/20 p-2 rounded-full mr-3 group-hover:animate-pulse transition-all duration-300">
                      <Search className="h-6 w-6 text-orange-300" />
                    </div>
                    <h4 className="text-xl text-orange-300 font-semibold">Web Scraping & Data Collection</h4>
                    <Globe className="h-5 w-5 text-orange-300 ml-auto animate-spin" />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <Badge className="bg-orange-500/20 text-orange-300 border border-orange-400/50 justify-center py-3 hover:bg-orange-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(251,146,60,0.2)] hover:shadow-[0_0_20px_rgba(251,146,60,0.4)]">
                      <Search className="mr-2 h-4 w-4" />
                      Beautiful Soup
                    </Badge>
                    <Badge className="bg-orange-500/20 text-orange-300 border border-orange-400/50 justify-center py-3 hover:bg-orange-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(251,146,60,0.2)] hover:shadow-[0_0_20px_rgba(251,146,60,0.4)]">
                      <Zap className="mr-2 h-4 w-4" />
                      Requests
                    </Badge>
                    <Badge className="bg-orange-500/20 text-orange-300 border border-orange-400/50 justify-center py-3 hover:bg-orange-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(251,146,60,0.2)] hover:shadow-[0_0_20px_rgba(251,146,60,0.4)]">
                      <Monitor className="mr-2 h-4 w-4" />
                      Selenium
                    </Badge>
                    <Badge className="bg-orange-500/20 text-orange-300 border border-orange-400/50 justify-center py-3 hover:bg-orange-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(251,146,60,0.2)] hover:shadow-[0_0_20px_rgba(251,146,60,0.4)]">
                      <Settings className="mr-2 h-4 w-4" />
                      APIs
                    </Badge>
                  </div>
                </div>

                {/* Databases */}
                <div className="mb-8 group">
                  <div className="flex items-center mb-4 p-3 bg-cyan-950/20 rounded-lg border border-cyan-400/20 hover:border-cyan-400/40 transition-all duration-300">
                    <div className="bg-cyan-400/20 p-2 rounded-full mr-3 group-hover:animate-bounce transition-all duration-300">
                      <Database className="h-6 w-6 text-cyan-300" />
                    </div>
                    <h4 className="text-xl text-cyan-300 font-semibold">Databases & Data Storage</h4>
                    <Shield className="h-5 w-5 text-cyan-300 ml-auto animate-pulse" />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <Badge className="bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 justify-center py-3 hover:bg-cyan-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(34,211,238,0.2)] hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                      <Database className="mr-2 h-4 w-4" />
                      PostgreSQL
                    </Badge>
                    <Badge className="bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 justify-center py-3 hover:bg-cyan-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(34,211,238,0.2)] hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                      <Database className="mr-2 h-4 w-4" />
                      MySQL
                    </Badge>
                    <Badge className="bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 justify-center py-3 hover:bg-cyan-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(34,211,238,0.2)] hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                      <Database className="mr-2 h-4 w-4" />
                      SQLite
                    </Badge>
                    <Badge className="bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 justify-center py-3 hover:bg-cyan-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(34,211,238,0.2)] hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                      <Layers className="mr-2 h-4 w-4" />
                      MongoDB
                    </Badge>
                  </div>
                </div>

                {/* Business Intelligence & Visualization */}
                <div className="mb-8 group">
                  <div className="flex items-center mb-4 p-3 bg-yellow-950/20 rounded-lg border border-yellow-400/20 hover:border-yellow-400/40 transition-all duration-300">
                    <div className="bg-yellow-400/20 p-2 rounded-full mr-3 group-hover:animate-pulse transition-all duration-300">
                      <BarChart3 className="h-6 w-6 text-yellow-300" />
                    </div>
                    <h4 className="text-xl text-yellow-300 font-semibold">Business Intelligence & Visualization</h4>
                    <TrendingUp className="h-5 w-5 text-yellow-300 ml-auto animate-bounce" />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <Badge className="bg-yellow-500/20 text-yellow-300 border border-yellow-400/50 justify-center py-3 hover:bg-yellow-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(234,179,8,0.2)] hover:shadow-[0_0_20px_rgba(234,179,8,0.4)]">
                      <BarChart3 className="mr-2 h-4 w-4" />
                      Power BI
                    </Badge>
                    <Badge className="bg-yellow-500/20 text-yellow-300 border border-yellow-400/50 justify-center py-3 hover:bg-yellow-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(234,179,8,0.2)] hover:shadow-[0_0_20px_rgba(234,179,8,0.4)]">
                      <LineChart className="mr-2 h-4 w-4" />
                      Tableau
                    </Badge>
                    <Badge className="bg-yellow-500/20 text-yellow-300 border border-yellow-400/50 justify-center py-3 hover:bg-yellow-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(234,179,8,0.2)] hover:shadow-[0_0_20px_rgba(234,179,8,0.4)]">
                      <Cpu className="mr-2 h-4 w-4" />
                      DAX
                    </Badge>
                    <Badge className="bg-yellow-500/20 text-yellow-300 border border-yellow-400/50 justify-center py-3 hover:bg-yellow-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(234,179,8,0.2)] hover:shadow-[0_0_20px_rgba(234,179,8,0.4)]">
                      <FileSpreadsheet className="mr-2 h-4 w-4" />
                      Excel Advanced
                    </Badge>
                  </div>
                </div>

                {/* Development Tools & Platforms */}
                <div className="mb-8 group">
                  <div className="flex items-center mb-4 p-3 bg-green-950/20 rounded-lg border border-green-400/20 hover:border-green-400/40 transition-all duration-300">
                    <div className="bg-green-400/20 p-2 rounded-full mr-3 group-hover:animate-spin transition-all duration-300">
                      <Server className="h-6 w-6 text-green-300" />
                    </div>
                    <h4 className="text-xl text-green-300 font-semibold">Development Tools & Platforms</h4>
                    <Cloud className="h-5 w-5 text-green-300 ml-auto animate-pulse" />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    <Badge className="bg-green-500/20 text-green-300 border border-green-400/50 justify-center py-3 hover:bg-green-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(34,197,94,0.2)] hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]">
                      <GitBranch className="mr-2 h-4 w-4" />
                      Git & GitHub
                    </Badge>
                    <Badge className="bg-green-500/20 text-green-300 border border-green-400/50 justify-center py-3 hover:bg-green-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(34,197,94,0.2)] hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]">
                      <Cloud className="mr-2 h-4 w-4" />
                      Google Colab
                    </Badge>
                    <Badge className="bg-green-500/20 text-green-300 border border-green-400/50 justify-center py-3 hover:bg-green-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(34,197,94,0.2)] hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]">
                      <FileText className="mr-2 h-4 w-4" />
                      Jupyter
                    </Badge>
                    <Badge className="bg-green-500/20 text-green-300 border border-green-400/50 justify-center py-3 hover:bg-green-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(34,197,94,0.2)] hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]">
                      <TrendingUp className="mr-2 h-4 w-4" />
                      Kaggle
                    </Badge>
                    <Badge className="bg-green-500/20 text-green-300 border border-green-400/50 justify-center py-3 hover:bg-green-400/30 hover:scale-105 transition-all duration-300 shadow-[0_0_10px_rgba(34,197,94,0.2)] hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]">
                      <Code2 className="mr-2 h-4 w-4" />
                      VS Code
                    </Badge>
                  </div>
                </div>

                {/* Core Skills Summary */}
                <div className="bg-gradient-to-r from-lime-950/30 to-green-950/30 p-6 rounded-xl border border-lime-400/30 mt-8 shadow-[0_0_30px_rgba(163,230,53,0.1)] hover:shadow-[0_0_40px_rgba(163,230,53,0.2)] transition-all duration-500">
                  <div className="flex items-center justify-center mb-6">
                    <Target className="h-6 w-6 text-lime-300 mr-3 animate-pulse" />
                    <h4 className="text-2xl text-lime-300 font-semibold text-center">Core Competencies</h4>
                    <Target className="h-6 w-6 text-lime-300 ml-3 animate-pulse" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-lime-900/20 rounded-lg border border-lime-400/20 hover:bg-lime-900/30 hover:scale-105 transition-all duration-300 group">
                      <div className="flex items-center justify-center mb-2">
                        <Settings className="h-5 w-5 text-lime-300 mr-2 group-hover:animate-spin transition-all duration-300" />
                        <div className="text-lime-300 font-semibold">Data Engineering</div>
                      </div>
                      <div className="text-green-100 text-sm">ETL, Data Cleaning, Pipeline Development</div>
                    </div>
                    <div className="text-center p-4 bg-lime-900/20 rounded-lg border border-lime-400/20 hover:bg-lime-900/30 hover:scale-105 transition-all duration-300 group">
                      <div className="flex items-center justify-center mb-2">
                        <TrendingUp className="h-5 w-5 text-lime-300 mr-2 group-hover:animate-bounce transition-all duration-300" />
                        <div className="text-lime-300 font-semibold">Statistical Analysis</div>
                      </div>
                      <div className="text-green-100 text-sm">EDA, Hypothesis Testing, Pattern Recognition</div>
                    </div>
                    <div className="text-center p-4 bg-lime-900/20 rounded-lg border border-lime-400/20 hover:bg-lime-900/30 hover:scale-105 transition-all duration-300 group">
                      <div className="flex items-center justify-center mb-2">
                        <Brain className="h-5 w-5 text-lime-300 mr-2 group-hover:animate-pulse transition-all duration-300" />
                        <div className="text-lime-300 font-semibold">Machine Learning</div>
                      </div>
                      <div className="text-green-100 text-sm">Predictive Modeling, Classification, Regression</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const PortfolioPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black p-4 relative overflow-hidden">
      {/* Animated circuit pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 border border-green-400 rounded-full animate-spin"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-emerald-400 rounded-full animate-pulse"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 border border-lime-400 rotate-45 animate-bounce"></div>
      </div>
      
      <div className="max-w-4xl mx-auto py-8 relative z-10">
        <Button 
          onClick={() => setCurrentPage('home')}
          className="mb-8 bg-transparent border border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.6)]"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>
        
        <Card className="p-8 shadow-[0_0_50px_rgba(16,185,129,0.2)] border border-emerald-400/30 bg-black/70 backdrop-blur-md">
          <h1 className="text-4xl mb-8 text-center text-emerald-400 drop-shadow-[0_0_20px_rgba(16,185,129,0.5)]">My Projects & Work</h1>
          
          <p className="text-green-100 mb-8 text-center drop-shadow-[0_0_5px_rgba(34,197,94,0.3)]">
            Here are a few examples of my work that showcase my skills in data manipulation, extraction, and analysis.
          </p>

          <div className="space-y-8">
            {/* Web Scraping Project */}
            <Card className="p-6 bg-gradient-to-r from-green-950/50 to-emerald-950/50 border border-green-400/30 shadow-[0_0_30px_rgba(34,197,94,0.1)] hover:shadow-[0_0_40px_rgba(34,197,94,0.2)] transition-all duration-300">
              <div className="flex flex-col sm:flex-row justify-between items-start mb-4">
                <h2 className="text-2xl text-green-300 mb-2 sm:mb-0 drop-shadow-[0_0_10px_rgba(34,197,94,0.4)]">Web Scraping with Python and Beautiful Soup</h2>
                <Badge className="bg-green-400/20 text-green-300 border border-green-400/50 shadow-[0_0_10px_rgba(34,197,94,0.3)]">May 2025</Badge>
              </div>
              
              <p className="text-green-100 mb-4 hover:text-green-200 transition-colors duration-300">
                This project demonstrates my ability to efficiently collect data from the web. Using Python in a Google Colab environment, I built a script to scrape, clean, and structure web data into a structured pandas DataFrame. The final dataset was exported to a .csv file, making it ready for in-depth analysis and future use.
              </p>
              
              <div className="mb-4">
                <h3 className="font-semibold text-green-300 mb-2">Technologies Used:</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-lime-400/20 text-lime-300 border border-lime-400/50">Python</Badge>
                  <Badge className="bg-lime-400/20 text-lime-300 border border-lime-400/50">Beautiful Soup</Badge>
                  <Badge className="bg-lime-400/20 text-lime-300 border border-lime-400/50">pandas</Badge>
                  <Badge className="bg-lime-400/20 text-lime-300 border border-lime-400/50">requests</Badge>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="font-semibold text-green-300 mb-2">Key Skills Demonstrated:</h3>
                <p className="text-green-100">Data Acquisition, Data Cleaning, Automation</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a 
                  href="https://colab.research.google.com/drive/1qDwVL7XSCLsPhL1JnlPsJTmYibCCu9as?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-orange-500/20 border-2 border-orange-400 text-orange-300 hover:bg-orange-400 hover:text-black rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(251,146,60,0.3)] hover:shadow-[0_0_25px_rgba(251,146,60,0.6)]"
                >
                  <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16.9414 4.9757a7.033 7.033 0 0 0-4.9308 2.0324 7.033 7.033 0 0 0-.1232 9.8068 7.033 7.033 0 0 0 9.8068.1232 7.033 7.033 0 0 0 2.0324-4.9308H16.9414V4.9757zM12.0000 4.9757a7.033 7.033 0 0 0-4.9308 2.0324 7.033 7.033 0 0 0-.1232 9.8068 7.033 7.033 0 0 0 9.8068.1232 7.033 7.033 0 0 0 2.0324-4.9308H12.0000V4.9757zM7.0586 4.9757a7.033 7.033 0 0 0-4.9308 2.0324 7.033 7.033 0 0 0-.1232 9.8068 7.033 7.033 0 0 0 9.8068.1232 7.033 7.033 0 0 0 2.0324-4.9308H7.0586V4.9757z"/>
                  </svg>
                  View in Google Colab
                </a>
              </div>
            </Card>

            {/* Exploratory Data Analysis Project */}
            <Card className="p-6 bg-gradient-to-r from-blue-950/50 to-indigo-950/50 border border-blue-400/30 shadow-[0_0_30px_rgba(59,130,246,0.1)] hover:shadow-[0_0_40px_rgba(59,130,246,0.2)] transition-all duration-300">
              <div className="flex flex-col sm:flex-row justify-between items-start mb-4">
                <h2 className="text-2xl text-blue-300 mb-2 sm:mb-0 drop-shadow-[0_0_10px_rgba(59,130,246,0.4)]">Exploratory Data Analysis - Titanic Dataset</h2>
                <Badge className="bg-blue-400/20 text-blue-300 border border-blue-400/50 shadow-[0_0_10px_rgba(59,130,246,0.3)]">2025</Badge>
              </div>
              
              <p className="text-green-100 mb-4 hover:text-green-200 transition-colors duration-300">
                Comprehensive exploratory data analysis on the famous Titanic dataset. This project showcases statistical analysis, data visualization, and pattern recognition to uncover insights about passenger survival rates and contributing factors.
              </p>
              
              <div className="mb-4">
                <h3 className="font-semibold text-blue-300 mb-2">Technologies Used:</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-blue-400/20 text-blue-300 border border-blue-400/50">Python</Badge>
                  <Badge className="bg-blue-400/20 text-blue-300 border border-blue-400/50">pandas</Badge>
                  <Badge className="bg-blue-400/20 text-blue-300 border border-blue-400/50">matplotlib</Badge>
                  <Badge className="bg-blue-400/20 text-blue-300 border border-blue-400/50">seaborn</Badge>
                  <Badge className="bg-blue-400/20 text-blue-300 border border-blue-400/50">numpy</Badge>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="font-semibold text-blue-300 mb-2">Key Skills Demonstrated:</h3>
                <p className="text-green-100">Statistical Analysis, Data Visualization, Pattern Recognition, Data Storytelling</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a 
                  href="https://www.kaggle.com/code/danielnzioki/exploratory-data-analysis-using-titanic-dataset-cy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-cyan-500/20 border-2 border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-black rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:shadow-[0_0_25px_rgba(34,211,238,0.6)]"
                >
                  <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.825 23.859c-.543.516-1.178.675-1.746.675-.639 0-1.213-.243-1.614-.675L12.154 20.5 8.843 23.859c-.401.432-.975.675-1.614.675-.568 0-1.203-.159-1.746-.675L2.176 19.818c-.542-.516-.681-1.096-.681-1.614 0-.518.139-1.098.681-1.614L12.154 4.5l9.978 12.09c.542.516.681 1.096.681 1.614 0 .518-.139 1.098-.681 1.614l-3.307 4.041z"/>
                  </svg>
                  View on Kaggle
                </a>
                <a 
                  href="https://github.com/Daniel059/EXPLORATORY-DATA-ANALYSIS-USING-TITANIC-DATA-SET"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-gray-500/20 border-2 border-gray-400 text-gray-300 hover:bg-gray-400 hover:text-black rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(156,163,175,0.3)] hover:shadow-[0_0_25px_rgba(156,163,175,0.6)]"
                >
                  <Github className="mr-2 h-5 w-5" />
                  View on GitHub
                </a>
              </div>
            </Card>

            {/* Data Visualization Project */}
            <Card className="p-6 bg-gradient-to-r from-yellow-950/50 to-orange-950/50 border border-yellow-400/30 shadow-[0_0_30px_rgba(234,179,8,0.1)] hover:shadow-[0_0_40px_rgba(234,179,8,0.2)] transition-all duration-300">
              <div className="flex flex-col sm:flex-row justify-between items-start mb-4">
                <h2 className="text-2xl text-yellow-300 mb-2 sm:mb-0 drop-shadow-[0_0_10px_rgba(234,179,8,0.4)]">Hotel Bookings Data Visualization - Power BI</h2>
                <Badge className="bg-yellow-400/20 text-yellow-300 border border-yellow-400/50 shadow-[0_0_10px_rgba(234,179,8,0.3)]">2025</Badge>
              </div>
              
              <p className="text-green-100 mb-4 hover:text-green-200 transition-colors duration-300">
                Interactive dashboard and comprehensive data visualization project analyzing hotel booking patterns, customer behavior, and revenue trends using Power BI. Features dynamic charts, KPIs, and actionable business insights.
              </p>
              
              <div className="mb-4">
                <h3 className="font-semibold text-yellow-300 mb-2">Technologies Used:</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-yellow-400/20 text-yellow-300 border border-yellow-400/50">Power BI</Badge>
                  <Badge className="bg-yellow-400/20 text-yellow-300 border border-yellow-400/50">DAX</Badge>
                  <Badge className="bg-yellow-400/20 text-yellow-300 border border-yellow-400/50">Data Modeling</Badge>
                  <Badge className="bg-yellow-400/20 text-yellow-300 border border-yellow-400/50">Excel</Badge>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="font-semibold text-yellow-300 mb-2">Key Skills Demonstrated:</h3>
                <p className="text-green-100">Dashboard Design, Business Intelligence, Data Visualization, KPI Development</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a 
                  href="https://app.powerbi.com/groups/me/reports/d95a35de-d5c4-4d67-b77d-038a1f8f0a10/90da962ccb3a4f1211ef?experience=power-bi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-yellow-500/20 border-2 border-yellow-400 text-yellow-300 hover:bg-yellow-400 hover:text-black rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(234,179,8,0.3)] hover:shadow-[0_0_25px_rgba(234,179,8,0.6)]"
                >
                  <BarChart3 className="mr-2 h-5 w-5" />
                  View Live Dashboard
                </a>
                <a 
                  href="https://github.com/Daniel059/Hotel-Bookings_power-BI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-gray-500/20 border-2 border-gray-400 text-gray-300 hover:bg-gray-400 hover:text-black rounded-lg transition-all duration-300 shadow-[0_0_15px_rgba(156,163,175,0.3)] hover:shadow-[0_0_25px_rgba(156,163,175,0.6)]"
                >
                  <Github className="mr-2 h-5 w-5" />
                  View on GitHub
                </a>
              </div>
            </Card>

            {/* Complete Portfolio */}
            <Card className="p-6 bg-gradient-to-r from-emerald-950/50 to-teal-950/50 border border-emerald-400/30 shadow-[0_0_30px_rgba(16,185,129,0.1)] hover:shadow-[0_0_40px_rgba(16,185,129,0.2)] transition-all duration-300">
              <h2 className="text-2xl text-emerald-300 mb-4 drop-shadow-[0_0_10px_rgba(16,185,129,0.4)]">Complete Portfolio Website</h2>
              <p className="text-green-100 mb-4 hover:text-green-200 transition-colors duration-300">
                Explore my comprehensive portfolio showcasing additional projects, skills, and achievements in data science and AI.
              </p>
              <a 
                href="https://daniel059.github.io/Musyoka_Daniel_Portfolio/Portfolio/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-transparent border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-black rounded-lg transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)]"
              >
                <ExternalLink className="mr-2 h-5 w-5" />
                View Full Portfolio
              </a>
            </Card>
          </div>


        </Card>
      </div>
    </div>
  );

  const ElevatorPitchPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black p-4 relative overflow-hidden">
      {/* Digital rain effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-lime-400 to-transparent animate-pulse"></div>
        <div className="absolute top-0 left-2/4 w-px h-full bg-gradient-to-b from-transparent via-green-400 to-transparent animate-pulse delay-1000"></div>
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-emerald-400 to-transparent animate-pulse delay-2000"></div>
      </div>
      
      <div className="max-w-4xl mx-auto py-8 relative z-10">
        <Button 
          onClick={() => setCurrentPage('home')}
          className="mb-8 bg-transparent border border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(163,230,53,0.3)] hover:shadow-[0_0_25px_rgba(163,230,53,0.6)]"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>
        
        <Card className="p-8 shadow-[0_0_50px_rgba(163,230,53,0.2)] border border-lime-400/30 bg-black/70 backdrop-blur-md">
          <h1 className="text-4xl mb-8 text-center text-lime-400 drop-shadow-[0_0_20px_rgba(163,230,53,0.5)]">My 30-Second Pitch</h1>
          
          <div className="text-center">
            <Card className="p-8 bg-gradient-to-r from-lime-950/50 to-green-950/50 border border-lime-400/30 mb-8 shadow-[inset_0_0_30px_rgba(163,230,53,0.1)] hover:shadow-[inset_0_0_40px_rgba(163,230,53,0.15)] transition-all duration-500">
              <p className="text-lg text-green-100 leading-relaxed hover:text-green-200 transition-colors duration-300 drop-shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                I am a Data Scientist who bridges the gap between raw data and strategic action. I specialize in using Python and machine learning to build predictive models and automate processes that enhance decision-making and operational efficiency. At the Kenya Revenue Authority, I directly contribute to improving revenue collection and fraud detection by turning complex data into clear, innovative solutions. I am passionate about using data to solve challenging problems and drive meaningful impact.
              </p>
            </Card>
            
            <div className="bg-gradient-to-r from-green-950/50 to-lime-950/50 p-6 rounded-lg border border-green-400/30 shadow-[inset_0_0_20px_rgba(34,197,94,0.1)]">
              <h2 className="text-xl mb-4 text-green-300 drop-shadow-[0_0_10px_rgba(34,197,94,0.4)]">Quick Summary Version</h2>
              <p className="text-green-100 italic hover:text-green-200 transition-colors duration-300">
                "Data Scientist & AI Intern | Leveraging Python and predictive modeling to turn complex data into innovative solutions for revenue forecasting and fraud detection at the Kenya Revenue Authority."
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const ContactPage = () => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);
      
      try {
        // Simulate form submission - replace with actual form handling service
        await new Promise(resolve => setTimeout(resolve, 2000));
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } catch (error) {
        setSubmitStatus('error');
      } finally {
        setIsSubmitting(false);
        setTimeout(() => setSubmitStatus('idle'), 5000);
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black p-4 relative overflow-hidden">
        {/* Cyberpunk contact grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-40 h-40 border border-cyan-400 rounded-full animate-ping"></div>
          <div className="absolute bottom-32 right-32 w-28 h-28 border border-green-400 rotate-45 animate-pulse"></div>
          <div className="absolute top-1/3 right-1/4 w-20 h-20 border border-lime-400 animate-bounce"></div>
        </div>
        
        <div className="max-w-6xl mx-auto py-8 relative z-10">
          <Button 
            onClick={() => setCurrentPage('home')}
            className="mb-8 bg-transparent border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:shadow-[0_0_25px_rgba(34,211,238,0.6)]"
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <Card className="p-8 shadow-[0_0_50px_rgba(34,211,238,0.2)] border border-cyan-400/30 bg-black/70 backdrop-blur-md">
              {/* Profile Section */}
              <div className="flex flex-col items-center mb-8">
                <div className="relative group mb-4">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-green-400 rounded-full blur-md opacity-60 group-hover:opacity-80 animate-pulse"></div>
                  <img 
                    src={profileImage} 
                    alt="Daniel Nzioki Musyoka - Data & AI Professional"
                    className="relative w-32 h-32 rounded-full object-cover border-3 border-cyan-400/50 shadow-[0_0_25px_rgba(34,211,238,0.3)] hover:shadow-[0_0_40px_rgba(34,211,238,0.5)] transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-t from-cyan-400/10 to-transparent"></div>
                </div>
                <h1 className="text-3xl mb-2 text-center text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.5)]">Daniel Nzioki Musyoka</h1>
                <p className="text-cyan-200/80 text-center mb-6">Let's Connect & Collaborate</p>
              </div>
              
              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-center p-4 bg-gradient-to-r from-cyan-950/50 to-blue-950/50 rounded-lg border border-cyan-400/20 hover:border-cyan-400/40 transition-all duration-300">
                  <div className="bg-cyan-400/20 p-3 rounded-full mr-4">
                    <Phone className="h-6 w-6 text-cyan-300" />
                  </div>
                  <div>
                    <h3 className="text-cyan-300 font-semibold">Phone</h3>
                    <a href="tel:+254706050384" className="text-green-100 hover:text-cyan-200 transition-colors">+254 706 050 384</a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center p-4 bg-gradient-to-r from-green-950/50 to-emerald-950/50 rounded-lg border border-green-400/20 hover:border-green-400/40 transition-all duration-300">
                  <div className="bg-green-400/20 p-3 rounded-full mr-4">
                    <Mail className="h-6 w-6 text-green-300" />
                  </div>
                  <div>
                    <h3 className="text-green-300 font-semibold">Email</h3>
                    <a href="mailto:danzioki01@gmail.com" className="text-green-100 hover:text-green-200 transition-colors">danzioki01@gmail.com</a>
                  </div>
                </div>

                {/* GitHub */}
                <div className="flex items-center p-4 bg-gradient-to-r from-gray-950/50 to-slate-950/50 rounded-lg border border-gray-400/20 hover:border-gray-400/40 transition-all duration-300">
                  <div className="bg-gray-400/20 p-3 rounded-full mr-4">
                    <Github className="h-6 w-6 text-gray-300" />
                  </div>
                  <div>
                    <h3 className="text-gray-300 font-semibold">GitHub</h3>
                    <a href="https://github.com/Daniel059" target="_blank" rel="noopener noreferrer" className="text-green-100 hover:text-gray-200 transition-colors">github.com/Daniel059</a>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center p-4 bg-gradient-to-r from-blue-950/50 to-indigo-950/50 rounded-lg border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300">
                  <div className="bg-blue-400/20 p-3 rounded-full mr-4">
                    <Linkedin className="h-6 w-6 text-blue-300" />
                  </div>
                  <div>
                    <h3 className="text-blue-300 font-semibold">LinkedIn</h3>
                    <a href="https://www.linkedin.com/in/daniel-nzioki-musyoka/" target="_blank" rel="noopener noreferrer" className="text-green-100 hover:text-blue-200 transition-colors">daniel-nzioki-musyoka</a>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8 p-6 bg-gradient-to-r from-lime-950/30 to-green-950/30 rounded-lg border border-lime-400/20">
                <h3 className="text-lime-300 font-semibold mb-4 text-center">Connect With Me</h3>
                <div className="flex justify-center space-x-6">
                  <a 
                    href="https://github.com/Daniel059" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-gray-400/20 border border-gray-400 text-gray-300 hover:bg-gray-400 hover:text-black rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(156,163,175,0.3)] hover:shadow-[0_0_25px_rgba(156,163,175,0.6)]"
                  >
                    <Github className="h-6 w-6" />
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/daniel-nzioki-musyoka/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-blue-400/20 border border-blue-400 text-blue-300 hover:bg-blue-400 hover:text-black rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]"
                  >
                    <Linkedin className="h-6 w-6" />
                  </a>
                  <a 
                    href="mailto:danzioki01@gmail.com"
                    className="p-3 bg-green-400/20 border border-green-400 text-green-300 hover:bg-green-400 hover:text-black rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:shadow-[0_0_25px_rgba(34,197,94,0.6)]"
                  >
                    <Mail className="h-6 w-6" />
                  </a>
                  <a 
                    href="tel:+254706050384"
                    className="p-3 bg-cyan-400/20 border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-black rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:shadow-[0_0_25px_rgba(34,211,238,0.6)]"
                  >
                    <Phone className="h-6 w-6" />
                  </a>
                </div>
              </div>
            </Card>

            {/* Contact Form */}
            <Card className="p-8 shadow-[0_0_50px_rgba(163,230,53,0.2)] border border-lime-400/30 bg-black/70 backdrop-blur-md">
              <h2 className="text-4xl mb-8 text-center text-lime-400 drop-shadow-[0_0_20px_rgba(163,230,53,0.5)]">Send Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-green-300 font-semibold mb-2">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-black/50 border border-green-400/30 rounded-lg text-green-100 placeholder-green-300/50 focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-400/20 transition-all duration-300"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-green-300 font-semibold mb-2">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-black/50 border border-green-400/30 rounded-lg text-green-100 placeholder-green-300/50 focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-400/20 transition-all duration-300"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-green-300 font-semibold mb-2">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-black/50 border border-green-400/30 rounded-lg text-green-100 placeholder-green-300/50 focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-400/20 transition-all duration-300"
                    placeholder="Enter message subject"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-green-300 font-semibold mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-black/50 border border-green-400/30 rounded-lg text-green-100 placeholder-green-300/50 focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-400/20 transition-all duration-300 resize-none"
                    placeholder="Enter your message here..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-transparent border-2 border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black px-6 py-3 rounded-lg shadow-[0_0_20px_rgba(163,230,53,0.3)] hover:shadow-[0_0_30px_rgba(163,230,53,0.6)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current mr-2"></div>
                      Sending...
                    </div>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </>
                  )}
                </Button>

                {submitStatus === 'success' && (
                  <div className="text-center p-4 bg-green-500/20 border border-green-400 rounded-lg">
                    <p className="text-green-300">✅ Message sent successfully! I'll get back to you soon.</p>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="text-center p-4 bg-red-500/20 border border-red-400 rounded-lg">
                    <p className="text-red-300">❌ Failed to send message. Please try again or contact me directly.</p>
                  </div>
                )}
              </form>

              <div className="mt-6 p-4 bg-cyan-950/20 rounded-lg border border-cyan-400/20">
                <p className="text-cyan-200/70 text-sm text-center italic">
                  💡 For immediate response, feel free to reach out via WhatsApp at +254 706 050 384 or email me directly at danzioki01@gmail.com
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'bio':
        return <BioPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'pitch':
        return <ElevatorPitchPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return <>{renderCurrentPage()}</>;
}