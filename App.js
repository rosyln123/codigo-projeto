import React, { useState, useEffect, useRef } from 'react';
import { 
    LayoutDashboard, 
    MessageSquare, 
    FileText, 
    BarChart2, 
    Settings, 
    Users, 
    Clock, 
    CheckCircle, 
    AlertCircle, 
    Send, 
    Bot, 
    RefreshCcw, 
    ChevronRight, 
    Search, 
    Bell, 
    Menu, 
    MoreHorizontal, 
    Filter, 
    Download, 
    User, 
    Database,
    Sliders,
    Shield,
    X
} from 'lucide-react';

// --- DADOS DO PROJETO ---
const CURRENT_USER = "Admin. Sistema";

// --- APP PRINCIPAL ---
export default function App() {
    const [currentView, setCurrentView] = useState('dashboard'); 
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [testMode, setTestMode] = useState('form'); 
    const [loading, setLoading] = useState(true);

    useEffect(() => { setTimeout(() => setLoading(false), 1000); }, []);

    const renderView = () => {
        switch(currentView) {
            case 'dashboard': return <DashboardPage />;
            case 'users': return <UsersPage />;
            case 'tickets': return <TicketsPage />;
            case 'channel-test': return <ExperimentPage mode={testMode} setMode={setTestMode} />;
            case 'settings': return <SettingsPage />;
            default: return <DashboardPage />;
        }
    };

    const handleMenuClick = (view) => {
        setCurrentView(view);
        setIsSidebarOpen(false);
    };

    if (loading) return <SplashScreen />;

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex overflow-hidden relative">
            {isSidebarOpen && (<div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsSidebarOpen(false)}></div>)}

            <aside className={`fixed md:static inset-y-0 left-0 z-50 w-72 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
                <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800">
                    <div className="flex items-center gap-3 font-bold text-white tracking-tight">
                        <div className="bg-indigo-600 p-1.5 rounded-lg"><DatabaseIcon /></div>
                        <span>TechSupport<span className="text-indigo-400">.Gov</span></span>
                    </div>
                    <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-slate-400"><X size={24} /></button>
                </div>

                <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto custom-scrollbar">
                    <div className="px-3 mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Gestão Operacional</div>
                    <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard Analítico" active={currentView === 'dashboard'} onClick={() => handleMenuClick('dashboard')} />
                    <NavItem icon={<Users size={20} />} label="Base de Usuários" active={currentView === 'users'} onClick={() => handleMenuClick('users')} />
                    <NavItem icon={<FileText size={20} />} label="Tickets & Chamados" active={currentView === 'tickets'} onClick={() => handleMenuClick('tickets')} />
                    <div className="px-3 mb-2 mt-8 text-xs font-bold text-slate-500 uppercase tracking-wider">Laboratório de Inovação</div>
                    <NavItem icon={<Bot size={20} />} label="Simulador A/B (IA)" active={currentView === 'channel-test'} onClick={() => handleMenuClick('channel-test')} />
                    <NavItem icon={<Settings size={20} />} label="Configurações do Modelo" active={currentView === 'settings'} onClick={() => handleMenuClick('settings')} />
                </div>

                <div className="p-4 border-t border-slate-800">
                    <div className="flex items-center gap-3 w-full p-2 rounded-md bg-slate-800/50">
                        <div className="w-8 h-8 rounded-full bg-indigo-900 flex items-center justify-center text-xs font-bold text-indigo-200">AS</div>
                        <div className="text-left"><p className="text-sm text-white font-medium">{CURRENT_USER}</p><p className="text-xs text-slate-500">Gestor de TI</p></div>
                    </div>
                </div>
            </aside>

            <div className="flex-1 flex flex-col h-screen overflow-hidden w-full">
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shadow-sm z-10 shrink-0">
                    <div className="flex items-center gap-4 text-slate-500">
                        <button onClick={() => setIsSidebarOpen(true)} className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"><Menu size={24} /></button>
                        <div className="hidden md:flex items-center gap-2 text-sm breadcrumbs">
                            <span className="hover:underline cursor-pointer" onClick={() => setCurrentView('dashboard')}>Home</span>
                            <ChevronRight size={14} />
                            <span className="font-semibold text-slate-800 uppercase tracking-wide text-xs">{currentView === 'dashboard' ? 'VISÃO GERAL' : currentView.replace('-', ' ')}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full"><Bell size={20} /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span></button>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto bg-slate-50 p-4 md:p-8 custom-scrollbar w-full">
                    {renderView()}
                </main>
            </div>
        </div>
    );
}

// --- PÁGINAS (DASHBOARD ATUALIZADO COM DADOS DO RELATÓRIO) ---
function DashboardPage() {
    return (
        <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-xl md:text-2xl font-bold text-slate-900">Dashboard de Eficiência</h1>
                    <p className="text-sm text-slate-500 mt-1">Resultados do Experimento Controlado (N=32).</p>
                </div>
                <button className="w-full md:w-auto flex items-center justify-center gap-2 bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 shadow-sm"><Download size={16} /> Exportar PDF</button>
            </div>
            
            {/* KPIs CORRIGIDOS PARA REFLETIR O RELATÓRIO */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <KpiCard 
                    title="Amostra Total" 
                    value="32" 
                    sub="Usuários Participantes"
                    positive 
                    icon={<FileText className="text-blue-600" />} 
                />
                <KpiCard 
                    title="Retenção (IA)" 
                    value="87.5%" 
                    change="+50.0% vs Form" 
                    positive 
                    icon={<Users className="text-emerald-600" />} 
                />
                <KpiCard 
                    title="Tempo Médio" 
                    value="2m 12s" 
                    change="-48% vs Form" 
                    positive 
                    icon={<Clock className="text-indigo-600" />} 
                />
                <KpiCard 
                    title="Custo / Ticket (IA)" 
                    value="R$ 0,15" 
                    change="-99% vs Humano" 
                    positive 
                    icon={<BarChart2 className="text-orange-600" />} 
                />
            </div>

            {/* Gráficos */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-4 md:p-6 rounded-xl shadow-sm border border-slate-200">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-2">
                        <h3 className="font-bold text-lg text-slate-800">Análise de Abandono (Churn Rate)</h3>
                        <div className="flex gap-4 text-sm font-medium text-slate-600">
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-slate-300"></div> Formulário (A)</div>
                            <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-indigo-600"></div> Chatbot IA (B)</div>
                        </div>
                    </div>
                    <div className="space-y-6 relative pt-2">
                        <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-100 z-0"></div>
                        <div className="relative z-10 space-y-4">
                            <div>
                                <div className="flex justify-between text-sm font-semibold text-slate-700 mb-1"><span>Formulário (6 abandonos)</span><span>37.5%</span></div>
                                <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-slate-400 rounded-full" style={{width: '37.5%'}}></div></div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm font-bold text-indigo-700 mb-1"><span>Assistente IA (2 abandonos)</span><span>12.5%</span></div>
                                <div className="h-3 w-full bg-indigo-100 rounded-full overflow-hidden"><div className="h-full bg-indigo-600 rounded-full" style={{width: '12.5%'}}></div></div>
                            </div>
                        </div>
                        <p className="text-right text-xs text-emerald-600 font-bold mt-4">▼ Redução real de 67% na fricção</p>
                    </div>
                </div>

                {/* Lista Recente - Dados do Relatório */}
                <div className="bg-white p-0 rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-96">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-lg text-slate-800">Últimos Registros</h3>
                        <Filter size={16} className="text-slate-400 cursor-pointer hover:text-slate-600" />
                    </div>
                    <div className="flex-1 overflow-auto custom-scrollbar">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-slate-500 sticky top-0">
                                <tr><th className="px-4 py-3 font-medium">ID</th><th className="px-4 py-3 font-medium">Status</th></tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                <TableRow id="#EXP-032" channel="Chatbot" status="completed" />
                                <TableRow id="#EXP-031" channel="Formulário" status="completed" />
                                <TableRow id="#EXP-030" channel="Chatbot" status="completed" />
                                <TableRow id="#EXP-029" channel="Formulário" status="abandoned" />
                                <TableRow id="#EXP-028" channel="Chatbot" status="completed" />
                                <TableRow id="#EXP-027" channel="Formulário" status="completed" />
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

function UsersPage() {
    const users = [{ name: "Ana Silva", dept: "Financ.", email: "ana@gov.br", role: "Analista" },{ name: "Carlos Souza", dept: "RH", email: "carlos@gov.br", role: "Gerente" },{ name: "Mariana Costa", dept: "TI", email: "mari@gov.br", role: "Dev" },{ name: "Pedro Santos", dept: "Oper.", email: "pedro@gov.br", role: "Coord" },{ name: "Julia Lima", dept: "Juríd.", email: "julia@gov.br", role: "Adv" }];
    return (
        <div className="max-w-6xl mx-auto animate-fade-in">
            <div className="mb-6 flex justify-between items-center"><div><h1 className="text-xl md:text-2xl font-bold text-slate-900">Base de Usuários</h1><p className="text-sm text-slate-500">Gerenciamento de acessos.</p></div><button className="bg-indigo-600 text-white px-3 py-2 rounded-lg font-bold text-xs md:text-sm hover:bg-indigo-700">+ Novo</button></div>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden"><div className="overflow-x-auto"><table className="w-full text-left text-sm min-w-[600px]"><thead className="bg-slate-50 text-slate-500 border-b border-slate-200"><tr><th className="px-6 py-4 font-semibold">Nome</th><th className="px-6 py-4 font-semibold">Depto</th><th className="px-6 py-4 font-semibold">Email</th><th className="px-6 py-4 font-semibold">Cargo</th><th className="px-6 py-4 font-semibold text-right">Ações</th></tr></thead><tbody className="divide-y divide-slate-100">{users.map((u, i) => (<tr key={i} className="hover:bg-slate-50 transition"><td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">{u.name.charAt(0)}</div>{u.name}</td><td className="px-6 py-4 text-slate-600">{u.dept}</td><td className="px-6 py-4 text-slate-500">{u.email}</td><td className="px-6 py-4"><span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-bold">{u.role}</span></td><td className="px-6 py-4 text-right"><MoreHorizontal size={16} className="text-slate-400 cursor-pointer ml-auto hover:text-slate-600" /></td></tr>))}</tbody></table></div></div>
        </div>
    );
}

function TicketsPage() { return <div className="max-w-6xl mx-auto animate-fade-in"><div className="mb-6"><h1 className="text-xl md:text-2xl font-bold text-slate-900">Tickets & Chamados</h1><p className="text-sm text-slate-500">Fila de atendimento unificada.</p></div><div className="grid grid-cols-1 gap-4">{[1,2,3,4].map(i => (<div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition flex items-center justify-between"><div className="flex items-center gap-4"><div className={`p-3 rounded-lg ${i%2===0 ? 'bg-indigo-100 text-indigo-600' : 'bg-orange-100 text-orange-600'}`}>{i%2===0 ? <Bot size={20}/> : <FileText size={20}/>}</div><div className="min-w-0"><h4 className="font-bold text-slate-800 truncate text-sm md:text-base">Erro de conexão VPN #TK-202{i}</h4><p className="text-xs text-slate-500">Aberto por Carlos Souza • Há 2 horas</p></div></div><div className="flex items-center gap-2 md:gap-6"><span className="hidden md:inline text-xs font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">Em Análise</span><button className="text-xs md:text-sm text-indigo-600 font-bold hover:underline">Detalhes</button></div></div>))}</div></div>; }
function SettingsPage() { return <div className="max-w-4xl mx-auto animate-fade-in"><div className="mb-8"><h1 className="text-xl md:text-2xl font-bold text-slate-900">Configurações</h1><p className="text-sm text-slate-500">Parâmetros do Modelo.</p></div><div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">Configurações indisponíveis no modo demo.</div></div>; }

function ExperimentPage({ mode, setMode }) {
    return (
        <div className="max-w-5xl mx-auto h-full flex flex-col animate-fade-in">
            <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div><h1 className="text-xl md:text-2xl font-bold text-slate-900">Simulador de Interface</h1><p className="text-sm text-slate-500">Teste A/B para validação de UX.</p></div>
                <div className="bg-white p-1 rounded-lg border border-slate-200 shadow-sm flex w-full md:w-auto">
                    <button onClick={() => setMode('form')} className={`flex-1 md:flex-none px-4 py-2 rounded-md text-sm font-bold transition-all flex items-center justify-center gap-2 ${mode === 'form' ? 'bg-slate-800 text-white shadow' : 'text-slate-500 hover:bg-slate-50'}`}><FileText size={16} /> Legado</button>
                    <button onClick={() => setMode('chat')} className={`flex-1 md:flex-none px-4 py-2 rounded-md text-sm font-bold transition-all flex items-center justify-center gap-2 ${mode === 'chat' ? 'bg-indigo-600 text-white shadow' : 'text-slate-500 hover:bg-slate-50'}`}><Bot size={16} /> Inovação</button>
                </div>
            </div>
            <div className="flex-1 bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden relative min-h-[500px] flex flex-col">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 z-10"></div>
                <div className="flex-1 overflow-y-auto custom-scrollbar relative">{mode === 'form' ? <StandardForm /> : <SmartChatbot />}</div>
            </div>
        </div>
    );
}

// --- CHATBOT HUMANIZADO ---
function SmartChatbot() {
    const [messages, setMessages] = useState([{ role: 'bot', text: "Opa, tudo bem? 👋 Sou a IA do suporte. Com quem eu estou falando hoje?" }]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [flowStep, setFlowStep] = useState(0); 
    const [tempData, setTempData] = useState({});
    const scrollRef = useRef(null);

    useEffect(() => scrollRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages, isTyping]);

    const handleSend = (e) => {
        e.preventDefault(); if (!input.trim()) return;
        const text = input;
        setMessages(prev => [...prev, { role: 'user', text }]);
        setInput(''); setIsTyping(true);

        setTimeout(() => {
            let reply = "", nextStep = flowStep, currentData = { ...tempData }, lowerText = text.toLowerCase();
            switch (flowStep) {
                case 0: // Nome
                    currentData.nome = text; reply = `Prazer, ${text.split(' ')[0]}! 😊 Só pra confirmar: posso te chamar assim?`; nextStep = 1; break;
                case 1: // Confirmação Nome
                    if (lowerText.match(/sim|pode|claro|ok/)) { reply = `Show! Qual é o seu e-mail corporativo?`; nextStep = 2; } else { reply = "Ah, desculpe! Como prefere ser chamado?"; nextStep = 0; } break;
                case 2: // Email
                    currentData.email = text; reply = `Anotei: ${text}. Agora me diz, de qual departamento você fala? (TI, RH, Financeiro...)`; nextStep = 3; break;
                case 3: // Departamento (NOVO)
                    currentData.depto = text; reply = `Certo, departamento ${text}. Qual é a categoria do problema? (Hardware, Software, Rede)`; nextStep = 4; break;
                case 4: // Categoria
                    currentData.categoria = text; reply = `Entendi. E qual a prioridade disso? (Normal, Alta, Crítica)`; nextStep = 5; break;
                case 5: // Prioridade (NOVO)
                    currentData.prioridade = text; reply = `Ok, prioridade ${text}. Agora, conta pra mim o que houve (pode detalhar bastante).`; nextStep = 6; break;
                case 6: // Descrição
                    currentData.problema = text; reply = `Resumo:\n\n👤 Nome: ${currentData.nome}\n📧 Email: ${currentData.email}\n🏢 Depto: ${currentData.depto}\n🔧 Categoria: ${currentData.categoria}\n🚨 Prioridade: ${currentData.prioridade}\n📄 Relato: "${text}"\n\nPosso abrir o chamado? (Sim/Não)`; nextStep = 7; break;
                case 7: // Confirmação Final
                    if (lowerText.match(/sim|pode|ok/)) { reply = `Perfeito! 🎉 Ticket #TK-2025 criado com sucesso.`; nextStep = 8; } else { reply = "Sem problemas. O que quer corrigir? (Me diga o dado certo)"; nextStep = 0; } break; // Volta pro início na correção simples
                default: reply = "Se precisar de mais nada, tenha um ótimo dia!"; break;
            }
            setTempData(currentData); setMessages(prev => [...prev, { role: 'bot', text: reply }]); setIsTyping(false); setFlowStep(nextStep);
        }, 1200);
    };

    const restartChat = () => { setMessages([{ role: 'bot', text: "Reiniciando... Oi! Com quem eu falo?" }]); setFlowStep(0); setTempData({}); };

    return (
        <div className="flex flex-col h-full bg-white absolute inset-0">
            <div className="bg-indigo-600 p-4 text-white flex justify-between items-center shadow-md shrink-0"><div className="flex items-center gap-3"><div className="bg-white/20 p-2 rounded-full"><Bot size={24} /></div><div><h3 className="font-bold">Assistente Virtual</h3><div className="flex items-center gap-1 text-xs text-indigo-100"><span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> Online</div></div></div><button onClick={restartChat} className="p-2 hover:bg-white/10 rounded-full text-blue-100" title="Reiniciar Conversa"><RefreshCcw size={18} /></button></div>
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-slate-50 custom-scrollbar">{messages.map((m, i) => (<div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[85%] md:max-w-[80%] p-4 rounded-2xl shadow-sm text-sm leading-relaxed whitespace-pre-wrap ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'}`}>{m.text}</div></div>))}{isTyping && <div className="flex justify-start"><div className="bg-white border border-gray-200 p-4 rounded-2xl rounded-bl-none shadow-sm flex gap-1"><span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span><span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75"></span><span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></span></div></div>}<div ref={scrollRef} /></div>
            <div className="p-4 bg-white border-t border-gray-200 shrink-0">{flowStep === 8 ? (<button onClick={restartChat} className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition">Abrir Novo Chamado</button>) : (<form onSubmit={handleSend} className="flex gap-3"><input autoFocus className="flex-1 p-3 bg-gray-100 border-transparent focus:bg-white focus:border-indigo-500 border-2 rounded-xl outline-none transition-all" placeholder="Digite..." value={input} onChange={e => setInput(e.target.value)} disabled={isTyping} /><button type="submit" disabled={!input.trim() || isTyping} className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition-all shadow-md disabled:opacity-50"><Send size={20} /></button></form>)}</div>
        </div>
    );
}

// --- FORMULÁRIO (COM TODOS OS CAMPOS) ---
function StandardForm() {
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);
    const handleSubmit = (e) => { e.preventDefault(); setLoading(true); setTimeout(() => { setLoading(false); setDone(true); }, 1500); };
    if (done) return <SuccessFeedback onReset={() => setDone(false)} type="form" />;
    return (
        <div className="max-w-2xl mx-auto py-8 md:py-12 px-6 h-full overflow-y-auto custom-scrollbar">
            <div className="mb-8 border-b border-slate-100 pb-4"><h3 className="text-xl font-bold text-slate-800">Abertura de Chamado Técnico</h3><p className="text-sm text-slate-500">Preencha todos os campos obrigatórios (*).</p></div>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6"><InputGroup label="Nome Completo" placeholder="Ex: João Silva" required /><InputGroup label="E-mail Institucional" placeholder="joao@orgao.gov.br" type="email" required /></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div className="space-y-2"><label className="text-xs font-bold text-slate-700 uppercase">Departamento *</label><select className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-400 outline-none"><option>Selecione...</option><option>Financeiro</option><option>RH</option><option>TI</option></select></div><div className="space-y-2"><label className="text-xs font-bold text-slate-700 uppercase">Prioridade *</label><select className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-400 outline-none"><option>Normal</option><option>Alta</option><option>Crítica</option></select></div></div>
                <div className="space-y-2"><label className="text-xs font-bold text-slate-700 uppercase">Descrição Detalhada *</label><textarea required rows="6" className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg outline-none focus:border-blue-500 transition-all" placeholder="Descreva o erro..."></textarea></div>
                <div className="pt-4 pb-8"><button disabled={loading} className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 rounded-lg shadow-lg transition-all disabled:opacity-70">{loading ? 'Processando...' : 'ENVIAR SOLICITAÇÃO'}</button></div>
            </form>
        </div>
    );
}

// --- UI UTIL ---
function NavItem({ icon, label, active, onClick, collapsed }) { return <button onClick={onClick} className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 mb-1 ${active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' : 'text-slate-400 hover:bg-slate-800 hover:text-white'} ${collapsed ? 'justify-center' : ''}`} title={label}>{icon}{!collapsed && <span className="font-medium text-sm">{label}</span>}</button>; }
function KpiCard({ title, value, change, positive, icon }) { return <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow"><div className="flex justify-between items-start mb-4"><div><p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</p><h3 className="text-3xl font-bold text-slate-900 mt-1">{value}</h3></div><div className="p-2 bg-slate-50 rounded-lg">{icon}</div></div><div className={`text-xs font-bold flex items-center gap-1 ${positive ? 'text-emerald-600' : 'text-slate-400'}`}>{positive ? '▲' : '•'} {change}</div></div>; }
function TableRow({ id, channel, status }) { const statusStyles = { completed: "bg-emerald-100 text-emerald-700", abandoned: "bg-red-100 text-red-700" }; return <tr className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors"><td className="px-4 md:px-6 py-4 font-medium text-slate-900">{id}</td><td className="px-4 md:px-6 py-4 text-slate-600">{channel}</td><td className="px-4 md:px-6 py-4"><span className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase ${statusStyles[status]}`}>{status === 'completed' ? 'Concluído' : 'Abandonado'}</span></td></tr>; }
function InputGroup({ label, ...props }) { return <div className="space-y-2"><label className="text-xs font-bold text-slate-700 uppercase">{label} <span className="text-red-500">*</span></label><input className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-400 outline-none transition-all" {...props} /></div>; }
function SuccessFeedback({ onReset, type }) { return <div className="h-full flex flex-col items-center justify-center text-center p-12 animate-fade-in"><div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-inner"><CheckCircle size={48} /></div><h2 className="text-2xl font-bold text-slate-900 mb-2">Protocolo Gerado</h2><p className="text-slate-500 max-w-md mb-8">Dados enviados via {type === 'form' ? 'API REST' : 'NLP'}.</p><button onClick={onReset} className="text-indigo-600 font-bold hover:underline">Novo teste</button></div>; }
function DatabaseIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>; }
function SplashScreen() { return <div className="h-screen w-screen bg-slate-900 flex flex-col items-center justify-center text-white"><div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-6"></div><h1 className="text-2xl font-bold tracking-tight">TechSupport<span className="text-indigo-400">.Gov</span></h1><p className="text-slate-400 text-sm mt-2 font-mono">Carregando módulos do sistema...</p></div>; }