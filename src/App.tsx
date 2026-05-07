import React, { useState, useEffect, useRef } from "react";
import { collection, addDoc, getDocs, onSnapshot, query, serverTimestamp } from "firebase/firestore";
import { db, auth, signInWithGoogle, OperationType, handleFirestoreError } from "./lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { VisualPrescription } from "./components/VisualPrescription";
import { useReactToPrint } from "react-to-print";
import { Plus, Printer, LogIn, Database, UserPlus, Pill, User as UserIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [user, setUser] = useState<any>({
    displayName: "Profissional Convidado",
    photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=guest",
    uid: "guest-user-123"
  });
  const [pacientes, setPacientes] = useState<any[]>([]);
  const [medicamentos, setMedicamentos] = useState<any[]>([]);
  const [prescricoes, setPrescricoes] = useState<any[]>([]);
  
  const [selectedPaciente, setSelectedPaciente] = useState<string>("");
  const [newPrescriptionItems, setNewPrescriptionItems] = useState<any[]>([
    { medicamentoId: "", dose: 1, frequenciaVisual: "manha" }
  ]);

  const componentRef = useRef<HTMLDivElement>(null);
  const handlePrint = useReactToPrint({
    contentRef: componentRef,
  });

  useEffect(() => {
    // Auth turned off as per user request
    /*
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
    */
  }, []);

  useEffect(() => {
    if (!user) return;

    const unsubP = onSnapshot(collection(db, "pacientes"), (snapshot) => {
      setPacientes(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, err => handleFirestoreError(err, OperationType.LIST, "pacientes"));

    const unsubM = onSnapshot(collection(db, "medicamentos_padrao"), (snapshot) => {
      setMedicamentos(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, err => handleFirestoreError(err, OperationType.LIST, "medicamentos_padrao"));

    const unsubR = onSnapshot(collection(db, "receitas"), (snapshot) => {
      setPrescricoes(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, err => handleFirestoreError(err, OperationType.LIST, "receitas"));

    return () => { unsubP(); unsubM(); unsubR(); };
  }, [user]);

  const seedDatabase = async () => {
    try {
      const medsRef = collection(db, "medicamentos_padrao");
      const meds = [
        { nome: "OTOCORT", apresentacao: "gota", indicacao: "PARA DOR DE OUVIDO" },
        { nome: "MILIOR 300", apresentacao: "comprimido", indicacao: "PARA DOR MUSCULAR" },
        { nome: "HIDRÓXIDO DE ALUMÍNIO", apresentacao: "líquido/xarope", indicacao: "PARA AZIA E QUEIMAÇÃO" },
        { nome: "DRAMIN B6", apresentacao: "gota", indicacao: "PARA ENJOO E ESTÔMAGO" },
        { nome: "AAS 100 MG", apresentacao: "comprimido", indicacao: "PARA EVITAR ENTUPIMENTO" },
        { nome: "AMOXICILINA 500 MG", apresentacao: "cápsula", indicacao: "PARA INFECÇÃO" },
        { nome: "DIPIRONA 500 MG", apresentacao: "líquido/xarope", indicacao: "PARA DOR E FEBRE" },
        { nome: "OMEPRAZOL 20 MG", apresentacao: "cápsula", indicacao: "PARA PROTEGER O ESTÔMAGO" },
        { nome: "LORATADINA", apresentacao: "comprimido", indicacao: "PARA ALERGIA" },
        { nome: "FENOBARBITAL", apresentacao: "gota", indicacao: "PARA O SISTEMA NERVOSO E CEREBRO" },
        { nome: "COLÍRIO", apresentacao: "gota", indicacao: "PARA OS OLHOS" },
      ];
      for (const m of meds) {
        await addDoc(medsRef, m);
      }

      const pacRef = collection(db, "pacientes");
      await addDoc(pacRef, { 
        nome: "ANTONIO BRITO (GILMAR)", 
        prontuario: "5233555", 
        nascimento: "01/01/1960",
        temAlergia: false,
        contato: "(21) 99999-9999"
      });
      await addDoc(pacRef, { 
        nome: "TESTE DE CADASTRO", 
        prontuario: "555555", 
        nascimento: "01/05/2000",
        temAlergia: true,
        alergiasDescricao: "DIPIRONA"
      });
      
      const promptMeds = "Banco de dados sincronizado! Agora os dados que você viu nas imagens foram criados neste projeto.";
      alert(promptMeds);
    } catch (error) {
      console.error(error);
    }
  };

  const addPrescriptionItem = () => {
    setNewPrescriptionItems([...newPrescriptionItems, { medicamentoId: "", dose: 1, frequenciaVisual: "manha" }]);
  };

  const savePrescription = async () => {
    if (!selectedPaciente || !user) return;
    try {
      const p = pacientes.find(p => p.id === selectedPaciente);
      const data = {
        nomePaciente: p.nome,
        pacienteId: p.id,
        medico: user.displayName,
        profissionalId: user.uid,
        nomeInstituicao: "Unidade de Saúde Central",
        dataEmissao: new Date().toISOString().split('T')[0],
        medicamentos_fixos: newPrescriptionItems.map(item => {
          const med = medicamentos.find(m => m.id === item.medicamentoId);
          return {
            nome: med?.nome || "Medicamento",
            indicacao: med?.indicacao || "Geral",
            dose: item.dose,
            apresentacao: med?.apresentacao || "comprimido",
            frequenciaVisual: item.frequenciaVisual
          };
        }),
        createdAt: serverTimestamp(),
        status: "Ativa"
      };
      await addDoc(collection(db, "receitas"), data);
      alert("Receita salva no histórico com sucesso!");
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, "receitas");
    }
  };

  const getFullPrescriptionData = () => {
    const paciente = pacientes.find(p => p.id === selectedPaciente);
    if (!paciente) return null;

    const items = newPrescriptionItems.map(item => {
      const med = medicamentos.find(m => m.id === item.medicamentoId);
      return {
        ...item,
        nome: med?.nome || "Medicamento",
        apresentacao: med?.apresentacao || "comprimido",
        indicacao: med?.indicacao || "Geral"
      };
    });

    return {
      paciente: { nome: paciente.nome, prontuario: paciente.prontuario },
      profissional: { nome: user?.displayName || "Dr. Profissional" },
      instituicao: { nome: "Unidade de Saúde Central" },
      itens: items
    };
  };

  /* 
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full text-center"
        >
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
            <Pill size={40} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Prescrição Visual</h1>
          <p className="text-gray-500 mb-8 font-light italic">Cuidado e clareza para quem não sabe ler.</p>
          <button 
            onClick={signInWithGoogle}
            className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg hover:shadow-blue-200 active:scale-95"
          >
            <LogIn size={20} />
            Entrar com Google
          </button>
        </motion.div>
      </div>
    );
  }
  */

  const prescriptionData = getFullPrescriptionData();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-20">
      <nav className="bg-white border-b-2 border-gray-100 px-6 py-4 sticky top-0 z-10 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          <Pill className="text-blue-600" />
          <h1 className="text-lg font-bold uppercase tracking-tight">Prescrição Visual</h1>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={seedDatabase} className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="Semear DB">
            <Database size={20} />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600 hidden sm:block">{user.displayName}</span>
            <img src={user.photoURL} alt="User" className="w-8 h-8 rounded-full border-2 border-blue-100" referrerPolicy="no-referrer" />
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Col: Editor */}
        <section className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border-2 border-gray-100">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><UserPlus size={20} className="text-blue-500" /> Selecionar Paciente</h2>
            {pacientes.length === 0 ? (
              <div className="text-sm text-gray-400 bg-gray-50 p-4 rounded-xl italic">Nenhum paciente encontrado. Use o botão 🗄️ acima para sincronizar.</div>
            ) : (
              <select 
                className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-blue-500 outline-none transition-all"
                value={selectedPaciente}
                onChange={(e) => setSelectedPaciente(e.target.value)}
              >
                <option value="">Escolha um paciente...</option>
                {pacientes.map(p => (
                  <option key={p.id} value={p.id}>{p.nome} {p.prontuario ? `(${p.prontuario})` : ''}</option>
                ))}
              </select>
            )}
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border-2 border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2"><Plus size={20} className="text-green-500" /> Itens da Receita</h2>
              <button 
                onClick={addPrescriptionItem}
                className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
              >
                <Plus size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              {newPrescriptionItems.map((item, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-2xl border-2 border-gray-100 space-y-4">
                  <select 
                    className="w-full p-3 bg-white border-2 border-gray-100 rounded-xl focus:border-blue-500 outline-none"
                    value={item.medicamentoId}
                    onChange={(e) => {
                      const updated = [...newPrescriptionItems];
                      updated[idx].medicamentoId = e.target.value;
                      setNewPrescriptionItems(updated);
                    }}
                  >
                    <option value="">Selecionar Medicamento...</option>
                    {medicamentos.map(m => (
                      <option key={m.id} value={m.id}>{m.nome} ({m.apresentacao})</option>
                    ))}
                  </select>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400 ml-2">Quantidade</label>
                      <input 
                        type="number" 
                        min="1" 
                        max="10"
                        className="w-full p-3 bg-white border-2 border-gray-100 rounded-xl focus:border-blue-500 outline-none"
                        value={item.dose}
                        onChange={(e) => {
                          const updated = [...newPrescriptionItems];
                          updated[idx].dose = parseInt(e.target.value) || 1;
                          setNewPrescriptionItems(updated);
                        }}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-gray-400 ml-2">Frequência</label>
                      <select 
                        className="w-full p-3 bg-white border-2 border-gray-100 rounded-xl focus:border-blue-500 outline-none"
                        value={item.frequenciaVisual}
                        onChange={(e) => {
                          const updated = [...newPrescriptionItems];
                          updated[idx].frequenciaVisual = e.target.value;
                          setNewPrescriptionItems(updated);
                        }}
                      >
                        <option value="manha">Manhã</option>
                        <option value="almoço">Almoço</option>
                        <option value="tarde">Tarde</option>
                        <option value="noite">Noite</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {prescriptionData && (
            <div className="flex gap-4">
              <button 
                onClick={savePrescription}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-5 px-8 rounded-3xl transition-all shadow-xl hover:shadow-green-200 flex items-center justify-center gap-3 active:scale-[0.98]"
              >
                <LogIn size={24} className="rotate-90" />
                SALVAR
              </button>
              <button 
                onClick={() => handlePrint()}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 px-8 rounded-3xl transition-all shadow-xl hover:shadow-blue-200 flex items-center justify-center gap-3 active:scale-[0.98]"
              >
                <Printer size={24} />
                IMPRIMIR
              </button>
            </div>
          )}
        </section>

        {/* Right Col: Preview */}
        <section className="sticky top-24 h-fit">
          <div className="bg-gray-200 p-1 rounded-[40px] shadow-inner">
             <div className="bg-white rounded-[40px] overflow-hidden">
                {prescriptionData ? (
                  <VisualPrescription 
                    ref={componentRef}
                    paciente={prescriptionData.paciente}
                    profissional={prescriptionData.profissional}
                    instituicao={prescriptionData.instituicao}
                    itens={prescriptionData.itens}
                  />
                ) : (
                  <div className="h-[600px] flex flex-col items-center justify-center p-12 text-center text-gray-400">
                    <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                       <Printer size={40} className="opacity-20" />
                    </div>
                    <p className="text-lg">Selecione um paciente para ver a prévia da prescrição visual.</p>
                  </div>
                )}
             </div>
          </div>
        </section>
      </main>
    </div>
  );
}
