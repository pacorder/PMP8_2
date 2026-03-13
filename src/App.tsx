/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Trophy, 
  Zap, 
  Target, 
  ChevronRight, 
  CheckCircle2, 
  ArrowLeft,
  Lightbulb,
  Menu,
  X,
  Play,
  GraduationCap
} from 'lucide-react';
import { STUDY_TOPICS, PRACTICE_EXAM, Question, StudyTopic } from './data/pmpData';

const Navbar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.4)]">
              <GraduationCap className="text-white w-5 h-5" />
            </div>
            <span className="text-white font-bold tracking-tight text-xl">PMP Mastery <span className="text-emerald-500">8</span></span>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-baseline space-x-4">
              {['home', 'study', 'exam', 'tips'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === tab 
                    ? 'text-emerald-400 bg-emerald-400/10' 
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-zinc-400 hover:text-white">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-zinc-900 border-b border-white/10"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {['home', 'study', 'exam', 'tips'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => { setActiveTab(tab); setIsOpen(false); }}
                  className="block px-3 py-2 rounded-md text-base font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 w-full text-left"
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Home = ({ onStart }: { onStart: (tab: string) => void }) => (
  <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
    <div className="relative overflow-hidden rounded-3xl bg-zinc-900 border border-white/10 p-8 md:p-16 mb-12">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/20 blur-[100px] rounded-full" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/20 blur-[100px] rounded-full" />
      
      <div className="relative z-10 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-6">
            Basado en PMBOK 8 Standard
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
            Domina el <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">PMP Exam</span>
          </h1>
          <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
            Prepárate con la plataforma más avanzada para la certificación PMP. 
            Contenido actualizado, exámenes interactivos y tips de expertos.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => onStart('study')}
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
            >
              Comenzar a Estudiar <Play className="w-4 h-4 fill-current" />
            </button>
            <button 
              onClick={() => onStart('exam')}
              className="px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold rounded-xl border border-white/10 transition-all"
            >
              Simulador Gratis
            </button>
          </div>
        </motion.div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { icon: BookOpen, title: "Contenido PMBOK 8", desc: "Principios y dominios de desempeño actualizados." },
        { icon: Zap, title: "Enfoque Ágil", desc: "Estrategias para entornos adaptativos y proyectos híbridos." },
        { icon: Trophy, title: "Simulacros Reales", desc: "Preguntas tipo examen con explicaciones detalladas." }
      ].map((feature, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5 hover:border-emerald-500/30 transition-all group"
        >
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <feature.icon className="text-emerald-400 w-6 h-6" />
          </div>
          <h3 className="text-white font-bold text-xl mb-2">{feature.title}</h3>
          <p className="text-zinc-500">{feature.desc}</p>
        </motion.div>
      ))}
    </div>
  </div>
);

const Study = () => {
  const [selectedTopic, setSelectedTopic] = useState<StudyTopic | null>(null);

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">Material de Estudio</h2>
        <p className="text-zinc-400">Explora los conceptos fundamentales del PMBOK 8.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-4">
          {STUDY_TOPICS.map((topic) => (
            <button
              key={topic.id}
              onClick={() => setSelectedTopic(topic)}
              className={`w-full p-6 rounded-2xl border text-left transition-all ${
                selectedTopic?.id === topic.id
                ? 'bg-emerald-500/10 border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.1)]'
                : 'bg-zinc-900 border-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${selectedTopic?.id === topic.id ? 'bg-emerald-500 text-white' : 'bg-zinc-800 text-zinc-400'}`}>
                  <topic.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold">{topic.title}</h4>
                  <p className="text-zinc-500 text-sm">Ver detalles</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {selectedTopic ? (
              <motion.div
                key={selectedTopic.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-zinc-900 border border-white/10 rounded-3xl p-8"
              >
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <selectedTopic.icon className="text-emerald-500" />
                  {selectedTopic.title}
                </h3>
                <div className="prose prose-invert max-w-none">
                  <p className="text-zinc-300 text-lg leading-relaxed mb-8">
                    {selectedTopic.content}
                  </p>
                  
                  <div className="bg-zinc-950 rounded-2xl p-6 border border-white/5">
                    <h4 className="text-emerald-400 font-bold mb-4 flex items-center gap-2">
                      <Lightbulb className="w-5 h-5" /> Tips de Examen
                    </h4>
                    <ul className="space-y-3">
                      {selectedTopic.tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-3 text-zinc-400">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-zinc-900/30 border border-dashed border-white/10 rounded-3xl">
                <BookOpen className="w-16 h-16 text-zinc-700 mb-4" />
                <h3 className="text-xl font-bold text-zinc-500">Selecciona un tema para comenzar</h3>
                <p className="text-zinc-600">Aprende los principios y dominios clave del PMP.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const Exam = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    if (index === PRACTICE_EXAM[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < PRACTICE_EXAM.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <div className="pt-24 pb-12 px-4 max-w-3xl mx-auto text-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-zinc-900 border border-white/10 rounded-3xl p-12"
        >
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="text-emerald-500 w-10 h-10" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">¡Examen Completado!</h2>
          <p className="text-zinc-400 text-xl mb-8">Tu puntaje final es:</p>
          <div className="text-7xl font-bold text-emerald-500 mb-8">
            {Math.round((score / PRACTICE_EXAM.length) * 100)}%
          </div>
          <div className="text-zinc-500 mb-12">
            Has respondido correctamente {score} de {PRACTICE_EXAM.length} preguntas.
          </div>
          <button 
            onClick={() => {
              setCurrentQuestion(0);
              setSelectedOption(null);
              setScore(0);
              setIsFinished(false);
            }}
            className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-all"
          >
            Reintentar Examen
          </button>
        </motion.div>
      </div>
    );
  }

  const question = PRACTICE_EXAM[currentQuestion];

  return (
    <div className="pt-24 pb-12 px-4 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="text-zinc-500 font-medium">
          Pregunta {currentQuestion + 1} de {PRACTICE_EXAM.length}
        </div>
        <div className="h-2 w-48 bg-zinc-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-emerald-500 transition-all duration-500" 
            style={{ width: `${((currentQuestion + 1) / PRACTICE_EXAM.length) * 100}%` }}
          />
        </div>
      </div>

      <motion.div 
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-zinc-900 border border-white/10 rounded-3xl p-8 mb-6"
      >
        <h3 className="text-xl md:text-2xl font-bold text-white mb-8 leading-relaxed">
          {question.text}
        </h3>

        <div className="space-y-4">
          {question.options.map((option, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              disabled={selectedOption !== null}
              className={`w-full p-5 rounded-2xl border text-left transition-all flex items-center gap-4 ${
                selectedOption === null
                ? 'bg-zinc-950 border-white/5 hover:border-emerald-500/50 hover:bg-zinc-900'
                : i === question.correctAnswer
                  ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400'
                  : selectedOption === i
                    ? 'bg-red-500/10 border-red-500 text-red-400'
                    : 'bg-zinc-950 border-white/5 opacity-50'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold shrink-0 ${
                selectedOption === null
                ? 'bg-zinc-800 text-zinc-400'
                : i === question.correctAnswer
                  ? 'bg-emerald-500 text-white'
                  : selectedOption === i
                    ? 'bg-red-500 text-white'
                    : 'bg-zinc-800 text-zinc-400'
              }`}>
                {String.fromCharCode(65 + i)}
              </div>
              <span className="font-medium">{option}</span>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {selectedOption !== null && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-8 pt-8 border-t border-white/10"
            >
              <div className="bg-emerald-500/5 rounded-2xl p-6 border border-emerald-500/10">
                <h4 className="text-emerald-400 font-bold mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" /> Explicación
                </h4>
                <p className="text-zinc-400 leading-relaxed">
                  {question.explanation}
                </p>
              </div>
              <button 
                onClick={nextQuestion}
                className="w-full mt-6 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2"
              >
                {currentQuestion === PRACTICE_EXAM.length - 1 ? 'Ver Resultados' : 'Siguiente Pregunta'}
                <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const Tips = () => (
  <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-white mb-4">Estrategias de Examen</h2>
      <p className="text-zinc-400">Consejos tácticos para aprobar el PMP en tu primer intento.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {[
        { 
          title: "Mentalidad del Project Manager", 
          tips: [
            "Piensa siempre en una organización grande y global.",
            "Tú eres el facilitador, no el que hace todo el trabajo.",
            "La comunicación es la solución al 90% de los problemas."
          ]
        },
        { 
          title: "Técnicas de Respuesta", 
          tips: [
            "Elimina las opciones que sugieren 'despedir a alguien' o 'quejarse'.",
            "Busca la causa raíz antes de tomar una acción correctiva.",
            "Lee primero la última frase de la pregunta para entender qué te piden."
          ]
        },
        { 
          title: "Gestión del Tiempo", 
          tips: [
            "Tienes 230 minutos para 180 preguntas. ~75 segundos por pregunta.",
            "Usa los descansos de 10 minutos. Son vitales para refrescar la mente.",
            "No te quedes atascado. Marca para revisión y sigue adelante."
          ]
        },
        { 
          title: "Enfoque Ágil", 
          tips: [
            "En Agile, el equipo es auto-organizado.",
            "El Product Owner es el único que prioriza el backlog.",
            "Los cambios son bienvenidos, incluso tarde en el desarrollo."
          ]
        }
      ].map((section, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-zinc-900 border border-white/10 rounded-3xl p-8 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl group-hover:bg-emerald-500/10 transition-all" />
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <Zap className="text-emerald-500 w-6 h-6" />
            {section.title}
          </h3>
          <ul className="space-y-4">
            {section.tips.map((tip, j) => (
              <li key={j} className="flex items-start gap-3 text-zinc-400">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2.5 shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 selection:bg-emerald-500/30">
      {/* Background elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full" />
      </div>

      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Home onStart={setActiveTab} />
            </motion.div>
          )}
          {activeTab === 'study' && (
            <motion.div
              key="study"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Study />
            </motion.div>
          )}
          {activeTab === 'exam' && (
            <motion.div
              key="exam"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Exam />
            </motion.div>
          )}
          {activeTab === 'tips' && (
            <motion.div
              key="tips"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Tips />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-12 mt-12 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 bg-emerald-500 rounded flex items-center justify-center">
              <GraduationCap className="text-white w-4 h-4" />
            </div>
            <span className="text-white font-bold">PMP Mastery 8</span>
          </div>
          <p className="text-zinc-500 text-sm">
            © 2026 PMP Mastery. Basado en los estándares de gestión de proyectos más recientes.
          </p>
        </div>
      </footer>
    </div>
  );
}
