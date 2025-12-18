import numpy as np
import matplotlib.pyplot as plt
import os

# Ensure output directory exists
output_dir = "documentos/img/simulacoes"
os.makedirs(output_dir, exist_ok=True)

plt.style.use('ggplot')

def plot_evolution(history, states, title, filename):
    plt.figure(figsize=(10, 6))
    for i, state in enumerate(states):
        plt.plot(history[:, i], label=state, linewidth=2)
    
    plt.title(title)
    plt.xlabel('Passos de Tempo (Iterações)')
    plt.ylabel('Probabilidade / Proporção')
    plt.legend(loc='upper right')
    plt.grid(True)
    plt.tight_layout()
    plt.savefig(os.path.join(output_dir, filename))
    plt.close()

def simulate_markov(P, initial_state, steps=50):
    history = [initial_state]
    current_state = initial_state
    for _ in range(steps):
        current_state = np.dot(current_state, P)
        history.append(current_state)
    return np.array(history)

# --- 1. Rastreabilidade (Traceability) ---

states_trace = ['Criação', 'Ingestão', 'Validação', 'Auditoria', 'Recuperação', 'OK (Rastreável)', 'Comprometido']

# AS IS Matrix (Adapted to match dimensions for comparison, mapping concepts)
# Old states: CR, AM, LOG_SP, PI, CI
# We map them roughly to the new structure or use the old structure and plot separately.
# Using the notebook's AS IS matrix structure:
states_asis_trace = ['Criação', 'Acesso Manual', 'Log SharePoint', 'Perda Parcial', 'Comprometido']
P_ASIS_TRACE = np.array([
    [0.00, 0.95, 0.04, 0.00, 0.01], 
    [0.00, 0.80, 0.05, 0.10, 0.05], 
    [0.00, 0.15, 0.70, 0.08, 0.07], 
    [0.00, 0.10, 0.10, 0.30, 0.50], 
    [0.00, 0.00, 0.00, 0.00, 1.00]
])
initial_asis_trace = np.array([1.0, 0.0, 0.0, 0.0, 0.0])

# TO BE Matrix
# CR, ING, VAL, AUDIT, REC, OK, CI
P_TOBE_TRACE = np.array([
    [0.00, 0.95, 0.03, 0.00, 0.00, 0.02, 0.00], 
    [0.00, 0.00, 0.90, 0.01, 0.08, 0.00, 0.01], 
    [0.00, 0.00, 0.00, 0.07, 0.02, 0.88, 0.03], 
    [0.00, 0.00, 0.10, 0.00, 0.40, 0.45, 0.05], 
    [0.00, 0.00, 0.10, 0.00, 0.00, 0.85, 0.05], 
    [0.00, 0.00, 0.00, 0.00, 0.00, 1.00, 0.00], 
    [0.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1.00]
])
initial_tobe_trace = np.array([1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0])

# Simulate Traceability
hist_asis_trace = simulate_markov(P_ASIS_TRACE, initial_asis_trace, steps=50)
hist_tobe_trace = simulate_markov(P_TOBE_TRACE, initial_tobe_trace, steps=50)

plot_evolution(hist_asis_trace, states_asis_trace, 'Evolução da Rastreabilidade - AS IS', 'rastreabilidade_as_is.png')
plot_evolution(hist_tobe_trace, states_trace, 'Evolução da Rastreabilidade - TO BE', 'rastreabilidade_to_be.png')


# --- 2. Segurança (Security/Anomaly Detection) ---

states_sec = ["Operação Normal", "Análise por IA", "Alerta Gerado", "Incidente Confirmado"]

# AS IS Matrix
P_ASIS_SEC = np.array([
    [0.55,  0.25,  0.15,  0.05],
    [0.35,  0.20,  0.30,  0.15],
    [0.30,  0.15,  0.20,  0.35],
    [0.40,  0.20,  0.25,  0.15],
])
# Start with some items in analysis/alert already
initial_asis_sec = np.array([0.70, 0.00, 0.10, 0.20]) 

# TO BE Matrix
P_TOBE_SEC = np.array([
    [0.75,  0.20,  0.04,  0.01],
    [0.70,  0.10,  0.18,  0.02],
    [0.60,  0.15,  0.10,  0.15],
    [0.75,  0.10,  0.10,  0.05],
])
initial_tobe_sec = np.array([0.00, 0.90, 0.08, 0.02]) # Testing batch injection

# Simulate Security
hist_asis_sec = simulate_markov(P_ASIS_SEC, initial_asis_sec, steps=40)
hist_tobe_sec = simulate_markov(P_TOBE_SEC, initial_tobe_sec, steps=40)

plot_evolution(hist_asis_sec, states_sec, 'Dinâmica de Segurança - AS IS (Reativo)', 'seguranca_as_is.png')
plot_evolution(hist_tobe_sec, states_sec, 'Dinâmica de Segurança - TO BE (Proativo)', 'seguranca_to_be.png')

print("Graphs generated successfully in", output_dir)

